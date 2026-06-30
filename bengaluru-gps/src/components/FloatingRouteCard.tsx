import { useRef } from 'react';

const SPEED_KMH = { clear: 35, moderate: 20, jammed: 8 };
function formatETA(d, t) {
  const m = Math.round((d / (SPEED_KMH[t] || 35)) * 60);
  return m < 60 ? `~${m} min` : `~${Math.floor(m/60)}h ${m%60}min`;
}

interface FloatingRouteCardProps {
  result: any;
  algorithm: string;
  trafficMode: string;
  status: 'idle' | 'running' | 'paused' | 'done' | 'error';
  onShowDirections: () => void;
  onCompare: () => void;
  onShowGrokGuide: () => void;
  onReset: () => void;
}

export default function FloatingRouteCard({ result, algorithm, trafficMode, status, onShowDirections, onCompare, onShowGrokGuide, onReset }: FloatingRouteCardProps) {
  const cardRef = useRef(null);
  const visible = status === 'done' && result?.found;

  if (!visible) return null;
  const { path, total } = result;
  const eta = formatETA(total, trafficMode);

  return (
    <div className="floating-route-card" ref={cardRef}>
      {/* Route summary line */}
      <div className="frc-route-line">
        <span className="frc-endpoint src-dot">●</span>
        <div className="frc-dots">{'· · · · · · · · ·'}</div>
        <span className="frc-endpoint dst-dot">●</span>
      </div>

      {/* Stats row */}
      <div className="frc-stats">
        <div className="frc-stat">
          <div className="frc-stat-val">{total} km</div>
          <div className="frc-stat-lbl">Distance</div>
        </div>
        <div className="frc-divider"/>
        <div className="frc-stat">
          <div className="frc-stat-val">{eta}</div>
          <div className="frc-stat-lbl">{trafficMode === 'jammed' ? '🔴 Jammed' : trafficMode === 'moderate' ? '🟡 Moderate' : '🟢 Clear'}</div>
        </div>
        <div className="frc-divider"/>
        <div className="frc-stat">
          <div className="frc-stat-val">{path.length}</div>
          <div className="frc-stat-lbl">Stops</div>
        </div>
        <div className="frc-divider"/>
        <div className="frc-stat">
          <div className={`frc-algo-badge ${algorithm}`}>{algorithm === 'bfs' ? '🔍 BFS' : '🏎 Dijkstra'}</div>
          <div className="frc-stat-lbl">Algorithm</div>
        </div>
      </div>

      {/* Path chips */}
      <div className="frc-path">
        {path.map((loc, i) => (
          <span key={i} className="frc-path-item">
            <span className="frc-chip">{loc}</span>
            {i < path.length - 1 && <span className="frc-arrow">→</span>}
          </span>
        ))}
      </div>

      {/* Action buttons */}
      <div className="frc-actions">
        <button className="frc-btn frc-btn-directions" onClick={onShowDirections}>
          🗺 Directions
        </button>
        <button className="frc-btn frc-btn-compare border-emerald-500/20 text-[#00ff88] hover:border-emerald-500 hover:bg-emerald-500/10 flex items-center justify-center gap-1.5" onClick={onShowGrokGuide}>
          🧠 Ask Grok Guide
        </button>
        <button className="frc-btn frc-btn-compare" onClick={onCompare}>
          ⚡ Compare Routes
        </button>
        <button className="frc-btn frc-btn-reset" onClick={onReset}>
          ↺ Reset
        </button>
      </div>
    </div>
  );
}
