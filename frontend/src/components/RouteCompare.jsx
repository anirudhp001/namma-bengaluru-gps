import { useState } from 'react';
import { compareRoutes } from '../api/client';

const SPEED_KMH = { clear: 35, moderate: 20, jammed: 8 };
function formatETA(d, t) {
  const m = Math.round((d / (SPEED_KMH[t] || 35)) * 60);
  return m < 60 ? `${m} min` : `${Math.floor(m/60)}h ${m%60}min`;
}

export default function RouteCompare({ source, destination, trafficMode, onClose, onRunRoute }) {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr]       = useState(null);

  const runCompare = async () => {
    setLoading(true); setErr(null); setData(null);
    try {
      const res = await compareRoutes(source, destination, trafficMode);
      setData(res);
    } catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  };

  // Auto-run on mount
  useState(() => { if (source && destination) runCompare(); }, []);
  
  // Actually trigger on mount using useEffect pattern via init
  if (!data && !loading && !err && source && destination) {
    runCompare();
  }

  return (
    <div className="compare-panel">
      <div className="cmp-header">
        <div className="cmp-title">⚡ Route Comparison</div>
        <div className="cmp-subtitle">{source} → {destination} · {trafficMode} traffic</div>
        <button className="cmp-close" onClick={onClose}>×</button>
      </div>

      {loading && (
        <div className="cmp-loading"><span className="spinner big-spinner" style={{borderTopColor:'var(--accent)'}} /> Analyzing routes…</div>
      )}
      {err && <div className="error-banner">{err}</div>}

      {data && (
        <div className="cmp-grid">
          {/* Dijkstra */}
          <div className="cmp-card dijkstra-card">
            <div className="cmp-card-header">
              <span className="cmp-algo-badge dijkstra">🏎 Dijkstra</span>
              <span className="cmp-winner-badge">{data.dijkstra.totalDistanceKm <= data.bfs.totalDistanceKm ? '🏆 Shortest Distance' : ''}</span>
            </div>
            <div className="cmp-stats">
              <div className="cmp-stat"><div className="cmp-val">{data.dijkstra.totalDistanceKm} km</div><div className="cmp-lbl">Distance</div></div>
              <div className="cmp-stat"><div className="cmp-val">{formatETA(data.dijkstra.totalDistanceKm, trafficMode)}</div><div className="cmp-lbl">ETA</div></div>
              <div className="cmp-stat"><div className="cmp-val">{data.dijkstra.path.length}</div><div className="cmp-lbl">Stops</div></div>
            </div>
            <div className="cmp-path">
              {data.dijkstra.path.map((loc, i) => (
                <span key={i}><span className="cmp-chip d-chip">{loc}</span>{i < data.dijkstra.path.length-1 && <span className="cmp-arr">→</span>}</span>
              ))}
            </div>
            {data.dijkstra.legs.length > 0 && (
              <div className="cmp-legs">
                {data.dijkstra.legs.map((leg, i) => (
                  <div key={i} className="cmp-leg">{leg.from} → {leg.to} <span>{leg.dist} km</span></div>
                ))}
              </div>
            )}
            <button className="cmp-run-btn d-run" onClick={() => { onRunRoute('dijkstra'); onClose(); }}>
              ▶ Animate This Route
            </button>
          </div>

          {/* BFS */}
          <div className="cmp-card bfs-card">
            <div className="cmp-card-header">
              <span className="cmp-algo-badge bfs">🔍 BFS</span>
              <span className="cmp-winner-badge">{data.bfs.path.length <= data.dijkstra.path.length ? '🏆 Fewest Stops' : ''}</span>
            </div>
            <div className="cmp-stats">
              <div className="cmp-stat"><div className="cmp-val">{data.bfs.totalDistanceKm} km</div><div className="cmp-lbl">Distance</div></div>
              <div className="cmp-stat"><div className="cmp-val">{formatETA(data.bfs.totalDistanceKm, trafficMode)}</div><div className="cmp-lbl">ETA</div></div>
              <div className="cmp-stat"><div className="cmp-val">{data.bfs.path.length}</div><div className="cmp-lbl">Stops</div></div>
            </div>
            <div className="cmp-path">
              {data.bfs.path.map((loc, i) => (
                <span key={i}><span className="cmp-chip b-chip">{loc}</span>{i < data.bfs.path.length-1 && <span className="cmp-arr">→</span>}</span>
              ))}
            </div>
            {data.bfs.legs.length > 0 && (
              <div className="cmp-legs">
                {data.bfs.legs.map((leg, i) => (
                  <div key={i} className="cmp-leg">{leg.from} → {leg.to} <span>{leg.dist} km</span></div>
                ))}
              </div>
            )}
            <button className="cmp-run-btn b-run" onClick={() => { onRunRoute('bfs'); onClose(); }}>
              ▶ Animate This Route
            </button>
          </div>
        </div>
      )}

      {data && (
        <div className="cmp-insight">
          <div className="cmp-insight-title">💡 Key Insight</div>
          <p>
            {data.dijkstra.totalDistanceKm === data.bfs.totalDistanceKm
              ? 'Both algorithms found the same optimal route for this pair!'
              : data.dijkstra.totalDistanceKm < data.bfs.totalDistanceKm
                ? `Dijkstra is ${(data.bfs.totalDistanceKm - data.dijkstra.totalDistanceKm).toFixed(1)} km shorter by exploiting road weights. BFS only counts hops, ignoring road lengths.`
                : `BFS found a shorter physical distance route this time — Dijkstra's weighted relaxation was more conservative.`}
          </p>
        </div>
      )}
    </div>
  );
}
