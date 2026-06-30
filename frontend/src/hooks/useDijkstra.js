import { useState, useRef, useCallback } from 'react';
import { fetchRoute } from '../api/client';
import { audioSynth } from '../api/audio';

/**
 * useDijkstra — Full playback state machine with:
 *   - Play / Pause / Step Forward / Step Backward / Seek
 *   - BFS + Dijkstra algorithm selection
 *   - Traffic congestion multipliers
 *   - Web Audio API sensory feedback
 */
export function useDijkstra() {
  const [speed, setSpeed] = useState(3);
  const [algorithm, setAlgorithm] = useState('dijkstra');
  const [trafficMode, setTrafficMode] = useState('clear');

  const [animState, setAnimState] = useState({
    status: 'idle',       // 'idle' | 'running' | 'paused' | 'done' | 'error'
    currentStep: 0,       // Index into allSteps[]
    totalSteps: 0,
    visited: new Set(),
    finalPath: [],
    src: null, dst: null,
    result: null,
    error: null,
    logItems: [],
    algorithm: 'dijkstra',
    trafficMode: 'clear',
  });

  // Stores full step array from the API for seek/rewind
  const allStepsRef = useRef([]);
  const allDataRef  = useRef(null);
  const timerRef    = useRef(null);
  const isPlayingRef = useRef(false);

  // ms delay per step based on speed 1–5
  const getDelay = useCallback((spd) => Math.round(1100 / spd), []);

  // ── Build snapshot up to stepIdx (inclusive) from allSteps ──
  const buildSnapshot = useCallback((stepIdx) => {
    const steps = allStepsRef.current;
    const visited = new Set();
    const logItems = [];
    for (let i = 0; i <= stepIdx && i < steps.length; i++) {
      visited.add(steps[i].node);
      logItems.push({ id: i, node: steps[i].node, dist: steps[i].distFromSrc });
    }
    return { visited, logItems };
  }, []);

  // ── Reset all state ──
  const reset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    allStepsRef.current = [];
    allDataRef.current = null;
    setAnimState({
      status: 'idle', currentStep: 0, totalSteps: 0,
      visited: new Set(), finalPath: [], src: null, dst: null,
      result: null, error: null, logItems: [], algorithm: 'dijkstra', trafficMode: 'clear'
    });
  }, []);

  // ── Pause ──
  const pause = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    setAnimState(prev => ({ ...prev, status: 'paused' }));
  }, []);

  // ── Internal tick function (auto-advances by 1 step) ──
  const tick = useCallback((fromIdx) => {
    const steps = allStepsRef.current;
    const data  = allDataRef.current;
    if (!data || !isPlayingRef.current) return;

    if (fromIdx >= steps.length) {
      // Done
      isPlayingRef.current = false;
      audioSynth.playSuccessChime();
      const { path, totalDistanceKm, allDistances, found } = data;
      setAnimState(prev => ({
        ...prev,
        status: 'done',
        currentStep: steps.length - 1,
        finalPath: path,
        result: { path, total: totalDistanceKm, allDistances, found }
      }));
      return;
    }

    const { visited, logItems } = buildSnapshot(fromIdx);
    audioSynth.playNodeTick(550 + fromIdx * 8);

    setAnimState(prev => ({
      ...prev,
      status: 'running',
      currentStep: fromIdx,
      visited,
      logItems,
    }));

    timerRef.current = setTimeout(() => tick(fromIdx + 1), getDelay(speed));
  }, [speed, getDelay, buildSnapshot]);

  // ── Resume / Play from current step ──
  const play = useCallback(() => {
    if (!allDataRef.current) return;
    isPlayingRef.current = true;
    const next = animState.currentStep + (animState.status === 'paused' ? 1 : 0);
    setAnimState(prev => ({ ...prev, status: 'running' }));
    tick(next);
  }, [animState.currentStep, animState.status, tick]);

  // ── Step Forward ──
  const stepForward = useCallback(() => {
    if (!allDataRef.current) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    const steps = allStepsRef.current;
    const data  = allDataRef.current;
    const next = Math.min(animState.currentStep + 1, steps.length - 1);
    const { visited, logItems } = buildSnapshot(next);
    audioSynth.playNodeTick(550 + next * 8);

    const isDone = next === steps.length - 1;
    setAnimState(prev => ({
      ...prev,
      status: isDone ? 'done' : 'paused',
      currentStep: next,
      visited, logItems,
      ...(isDone ? {
        finalPath: data.path,
        result: { path: data.path, total: data.totalDistanceKm, allDistances: data.allDistances, found: data.found }
      } : {})
    }));
    if (isDone) audioSynth.playSuccessChime();
  }, [animState.currentStep, buildSnapshot]);

  // ── Step Backward ──
  const stepBackward = useCallback(() => {
    if (!allDataRef.current) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    const prev_ = Math.max(animState.currentStep - 1, 0);
    const { visited, logItems } = buildSnapshot(prev_);
    audioSynth.playRelaxClick();
    setAnimState(prev => ({
      ...prev,
      status: 'paused',
      currentStep: prev_,
      finalPath: [],
      result: null,
      visited, logItems
    }));
  }, [animState.currentStep, buildSnapshot]);

  // ── Seek to arbitrary step ──
  const seekTo = useCallback((idx) => {
    if (!allDataRef.current) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    const steps = allStepsRef.current;
    const data  = allDataRef.current;
    const clampedIdx = Math.max(0, Math.min(idx, steps.length - 1));
    const { visited, logItems } = buildSnapshot(clampedIdx);
    const isDone = clampedIdx === steps.length - 1;
    setAnimState(prev => ({
      ...prev,
      status: isDone ? 'done' : 'paused',
      currentStep: clampedIdx,
      visited, logItems,
      finalPath: isDone ? data.path : [],
      result: isDone ? { path: data.path, total: data.totalDistanceKm, allDistances: data.allDistances, found: data.found } : null
    }));
  }, [buildSnapshot]);

  // ── Run (initial fetch + start animation) ──
  const run = useCallback(async (src, dst, userId = null) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;

    setAnimState({
      status: 'running', currentStep: 0, totalSteps: 0,
      visited: new Set(), finalPath: [], src, dst,
      result: null, error: null, logItems: [],
      algorithm, trafficMode
    });

    let data;
    try {
      data = await fetchRoute(src, dst, userId, algorithm, trafficMode);
    } catch (err) {
      setAnimState(prev => ({ ...prev, status: 'error', error: err.message }));
      return;
    }

    allStepsRef.current = data.steps;
    allDataRef.current  = data;

    setAnimState(prev => ({
      ...prev,
      totalSteps: data.steps.length,
      status: 'running'
    }));

    isPlayingRef.current = true;
    timerRef.current = setTimeout(() => tick(0), 120);
  }, [algorithm, trafficMode, tick]);

  return {
    run, reset, pause, play, stepForward, stepBackward, seekTo,
    speed, setSpeed,
    algorithm, setAlgorithm,
    trafficMode, setTrafficMode,
    animState,
  };
}
