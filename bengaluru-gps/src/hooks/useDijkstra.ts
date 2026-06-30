import { useState, useRef, useCallback } from 'react';
import { fetchRoute } from '../api/client';
import { audioSynth } from '../api/audio';

export interface VisStep {
  stepIndex: number;
  node: string;
  distFromSrc: number;
  distSnapshot: Record<string, number>;
}

export interface RouteLeg {
  from: string;
  to: string;
  roadName: string;
  distance: number;
  travelTime: number;
}

export interface RouteData {
  found: boolean;
  path: string[];
  totalDistanceKm: number;
  totalTimeMin: number;
  steps: VisStep[];
  legs: RouteLeg[];
  allDistances: Record<string, number>;
}

export interface AnimState {
  status: 'idle' | 'running' | 'paused' | 'done' | 'error';
  currentStep: number;
  totalSteps: number;
  visited: Set<string>;
  finalPath: string[];
  src: string | null;
  dst: string | null;
  result: {
    path: string[];
    total: number;
    totalTime: number;
    legs: RouteLeg[];
    allDistances: Record<string, number>;
    found: boolean;
  } | null;
  error: string | null;
  logItems: Array<{ id: number; node: string; dist: number }>;
  algorithm: string;
  trafficMode: string;
}

export function useDijkstra() {
  const [speed, setSpeed] = useState(3);
  const [algorithm, setAlgorithm] = useState('dijkstra');
  const [trafficMode, setTrafficMode] = useState('clear');

  const [animState, setAnimState] = useState<AnimState>({
    status: 'idle',
    currentStep: 0,
    totalSteps: 0,
    visited: new Set(),
    finalPath: [],
    src: null,
    dst: null,
    result: null,
    error: null,
    logItems: [],
    algorithm: 'dijkstra',
    trafficMode: 'clear',
  });

  const allStepsRef = useRef<VisStep[]>([]);
  const allDataRef = useRef<RouteData | null>(null);
  const timerRef = useRef<any>(null);
  const isPlayingRef = useRef(false);

  const getDelay = useCallback((spd: number) => Math.round(1100 / spd), []);

  const buildSnapshot = useCallback((stepIdx: number) => {
    const steps = allStepsRef.current;
    const visited = new Set<string>();
    const logItems = [];
    for (let i = 0; i <= stepIdx && i < steps.length; i++) {
      visited.add(steps[i].node);
      logItems.push({ id: i, node: steps[i].node, dist: steps[i].distFromSrc });
    }
    return { visited, logItems };
  }, []);

  const reset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    allStepsRef.current = [];
    allDataRef.current = null;
    setAnimState({
      status: 'idle',
      currentStep: 0,
      totalSteps: 0,
      visited: new Set(),
      finalPath: [],
      src: null,
      dst: null,
      result: null,
      error: null,
      logItems: [],
      algorithm: 'dijkstra',
      trafficMode: 'clear',
    });
  }, []);

  const pause = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    setAnimState(prev => ({ ...prev, status: 'paused' }));
  }, []);

  const tick = useCallback((fromIdx: number): void => {
    const steps = allStepsRef.current;
    const data = allDataRef.current;
    if (!data || !isPlayingRef.current) return;

    if (fromIdx >= steps.length) {
      isPlayingRef.current = false;
      audioSynth.playSuccessChime();
      const { path, totalDistanceKm, totalTimeMin, legs, allDistances, found } = data;
      setAnimState(prev => ({
        ...prev,
        status: 'done',
        currentStep: steps.length - 1,
        finalPath: path,
        result: {
          path,
          total: totalDistanceKm,
          totalTime: totalTimeMin,
          legs,
          allDistances,
          found,
        },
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

  const play = useCallback(() => {
    if (!allDataRef.current) return;
    isPlayingRef.current = true;
    const next = animState.currentStep + (animState.status === 'paused' ? 1 : 0);
    setAnimState(prev => ({ ...prev, status: 'running' }));
    tick(next);
  }, [animState.currentStep, animState.status, tick]);

  const stepForward = useCallback(() => {
    if (!allDataRef.current) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    const steps = allStepsRef.current;
    const data = allDataRef.current;
    const next = Math.min(animState.currentStep + 1, steps.length - 1);
    const { visited, logItems } = buildSnapshot(next);
    audioSynth.playNodeTick(550 + next * 8);

    const isDone = next === steps.length - 1;
    setAnimState(prev => ({
      ...prev,
      status: isDone ? 'done' : 'paused',
      currentStep: next,
      visited,
      logItems,
      ...(isDone
        ? {
            finalPath: data.path,
            result: {
              path: data.path,
              total: data.totalDistanceKm,
              totalTime: data.totalTimeMin,
              legs: data.legs,
              allDistances: data.allDistances,
              found: data.found,
            },
          }
        : {}),
    }));
    if (isDone) audioSynth.playSuccessChime();
  }, [animState.currentStep, buildSnapshot]);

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
      visited,
      logItems,
    }));
  }, [animState.currentStep, buildSnapshot]);

  const seekTo = useCallback((idx: number) => {
    if (!allDataRef.current) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;
    const steps = allStepsRef.current;
    const data = allDataRef.current;
    const clampedIdx = Math.max(0, Math.min(idx, steps.length - 1));
    const { visited, logItems } = buildSnapshot(clampedIdx);
    const isDone = clampedIdx === steps.length - 1;
    setAnimState(prev => ({
      ...prev,
      status: isDone ? 'done' : 'paused',
      currentStep: clampedIdx,
      visited,
      logItems,
      finalPath: isDone ? data.path : [],
      result: isDone
        ? {
            path: data.path,
            total: data.totalDistanceKm,
            totalTime: data.totalTimeMin,
            legs: data.legs,
            allDistances: data.allDistances,
            found: data.found,
          }
        : null,
    }));
  }, [buildSnapshot]);

  const run = useCallback(async (src: string, dst: string, userId: string | null = null) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    isPlayingRef.current = false;

    setAnimState({
      status: 'running',
      currentStep: 0,
      totalSteps: 0,
      visited: new Set(),
      finalPath: [],
      src,
      dst,
      result: null,
      error: null,
      logItems: [],
      algorithm,
      trafficMode,
    });

    let data: any;
    try {
      data = await fetchRoute(src, dst, userId, algorithm, trafficMode);
    } catch (err: any) {
      setAnimState(prev => ({ ...prev, status: 'error', error: err.message }));
      return;
    }

    allStepsRef.current = data.steps;
    allDataRef.current = data;

    setAnimState(prev => ({
      ...prev,
      totalSteps: data.steps.length,
      status: 'running',
    }));

    isPlayingRef.current = true;
    timerRef.current = setTimeout(() => tick(0), 120);
  }, [algorithm, trafficMode, tick]);

  return {
    run,
    reset,
    pause,
    play,
    stepForward,
    stepBackward,
    seekTo,
    speed,
    setSpeed,
    algorithm,
    setAlgorithm,
    trafficMode,
    setTrafficMode,
    animState,
  };
}
