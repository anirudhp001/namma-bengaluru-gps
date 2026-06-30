import { useEffect, useState } from 'react';
import { fetchNodes } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { audioSynth } from '../api/audio';
import SearchBar from './SearchBar';
import ResultCard from './ResultCard';
import LogBox from './LogBox';

const SPEED_KMH = { clear: 35, moderate: 20, jammed: 8 };
function formatETA(d, t) {
  if (!d) return null;
  const m = Math.round((d / (SPEED_KMH[t] || 35)) * 60);
  return m < 60 ? `~${m} min` : `~${Math.floor(m/60)}h ${m%60}min`;
}

export default function Sidebar({
  animState, onRun, onReset, onPause, onPlay, onStepForward, onStepBackward, onSeek,
  speed, setSpeed, algorithm, setAlgorithm, trafficMode, setTrafficMode
}) {
  const { user } = useAuth();
  const [localities, setLocalities] = useState([]);
  const [src, setSrc] = useState('Majestic');
  const [dst, setDst] = useState('Whitefield');
  const [loadErr, setLoadErr] = useState(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    fetchNodes()
      .then(data => setLocalities(Object.keys(data.nodes).sort()))
      .catch(err => setLoadErr(err.message));
  }, []);

  const handleRun = () => {
    if (!src || !dst) { alert('Select both source and destination.'); return; }
    if (src === dst) { alert('Pick different source and destination.'); return; }
    onRun(src, dst, user?.id);
  };

  const toggleAudio = () => {
    const nowMuted = audioSynth.toggleMute();
    setMuted(nowMuted);
  };

  const { status, currentStep, totalSteps, result } = animState;
  const isRunning = status === 'running';
  const isPaused  = status === 'paused';
  const isDone    = status === 'done';
  const hasData   = isRunning || isPaused || isDone;
  const progress  = totalSteps > 0 ? Math.round((currentStep / Math.max(totalSteps - 1, 1)) * 100) : 0;
  const eta       = isDone && result?.found ? formatETA(result.total, trafficMode) : null;

  return (
    <div className="sidebar">
      <div className="sidebar-scroll">

        {/* ── Route Planner ── */}
        <div className="s-section">
          <div className="s-label">📍 Route Planner</div>
          {loadErr && <div className="error-banner">⚠ {loadErr}</div>}

          <SearchBar
            id="source-select"
            label="FROM"
            value={src}
            onChange={setSrc}
            localities={localities}
            disabled={isRunning}
            icon="🟢"
          />
          <SearchBar
            id="dest-select"
            label="TO"
            value={dst}
            onChange={setDst}
            localities={localities}
            disabled={isRunning}
            icon="🔴"
          />

          {/* Algorithm + Traffic row */}
          <div className="dual-select-row">
            <div className="field" style={{ flex: 1 }}>
              <label className="field-label">Algorithm</label>
              <div className="sel-wrap">
                <select value={algorithm} onChange={e => setAlgorithm(e.target.value)} disabled={isRunning}>
                  <option value="dijkstra">🏎 Dijkstra</option>
                  <option value="bfs">🔍 BFS</option>
                </select>
              </div>
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label className="field-label">Traffic</label>
              <div className="sel-wrap">
                <select value={trafficMode} onChange={e => setTrafficMode(e.target.value)} disabled={isRunning || algorithm === 'bfs'}>
                  <option value="clear">🟢 Clear</option>
                  <option value="moderate">🟡 Moderate</option>
                  <option value="jammed">🔴 Jammed</option>
                </select>
              </div>
            </div>
          </div>

          <button id="btn-find" className="btn-go" onClick={handleRun} disabled={isRunning || localities.length === 0}>
            {isRunning
              ? <><span className="spinner" /> Computing…</>
              : <><span>▶</span> Find Shortest Path</>}
          </button>
          <button id="btn-reset" className="btn-reset" onClick={onReset} disabled={isRunning}>↺ Reset Map</button>
        </div>

        {/* ── Playback Console ── */}
        <div className="s-section">
          <div className="s-label">🎮 Playback Console</div>
          <div className="playback-console">
            <div className="playback-btns">
              <button className="pb-btn" title="Step Back"    onClick={onStepBackward} disabled={!hasData || currentStep === 0}>⏮</button>
              {isRunning
                ? <button className="pb-btn pb-pause" onClick={onPause}>⏸</button>
                : <button className="pb-btn pb-play"  onClick={onPlay}  disabled={!hasData}>▶</button>
              }
              <button className="pb-btn" title="Step Forward" onClick={onStepForward}  disabled={!hasData || isDone}>⏭</button>
              <button className={`pb-btn pb-audio ${muted ? 'muted' : 'active'}`} onClick={toggleAudio}>{muted ? '🔇' : '🔊'}</button>
            </div>

            <div className="timeline-wrap">
              <input type="range" min="0" max={Math.max(totalSteps - 1, 0)} step="1"
                value={currentStep} onChange={e => onSeek(Number(e.target.value))}
                disabled={!hasData} className="timeline-slider" />
              <div className="timeline-labels">
                <span>Step {hasData ? currentStep + 1 : 0}</span>
                <span>{progress}%</span>
                <span>of {totalSteps}</span>
              </div>
            </div>

            <div className="speed-row">
              <span className="speed-label">Speed:</span>
              <input type="range" min="1" max="5" step="1" value={speed} onChange={e => setSpeed(Number(e.target.value))} />
              <span className="speed-val">{speed}×</span>
            </div>
          </div>
        </div>

        {/* ── ETA Card ── */}
        {eta && (
          <div className="s-section">
            <div className="eta-card">
              <div className="eta-icon">🕐</div>
              <div>
                <div className="eta-val">{eta}</div>
                <div className="eta-sub">Estimated travel time · {trafficMode} traffic</div>
              </div>
            </div>
          </div>
        )}

        {/* ── Result ── */}
        <div className="s-section">
          <div className="s-label">📊 Result</div>
          <ResultCard status={status} result={animState.result} error={animState.error} algorithm={algorithm} trafficMode={trafficMode} />
        </div>

        {/* ── Algorithm Log ── */}
        <div className="log-section">
          <div className="s-label">🔬 Algorithm Log</div>
          <LogBox logItems={animState.logItems} status={status} />
        </div>
      </div>
    </div>
  );
}
