import { useState } from 'react';

const SPEED_KMH = { clear: 35, moderate: 20, jammed: 8 };

function formatETA(distKm, trafficMode) {
  const speed = SPEED_KMH[trafficMode] || 35;
  const mins  = Math.round((distKm / speed) * 60);
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

const STEP_ICONS = { start: '🟢', via: '📍', end: '🔴' };

interface DirectionsPanelProps {
  result: any;
  algorithm: string;
  trafficMode: string;
  onClose: () => void;
}

export default function DirectionsPanel({ result, algorithm, trafficMode, onClose }: DirectionsPanelProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (!result || !result.found || !result.path || result.path.length < 2) return null;

  const { path, total } = result;
  const eta = formatETA(total, trafficMode);

  // Build legs: path[i] → path[i+1]
  const EDGE_WEIGHTS = {
    'Majestic|Shivajinagar':3,'Majestic|Rajajinagar':4,'Majestic|Malleswaram':3,
    'Majestic|Jayanagar':6,'Majestic|Banashankari':10,'Shivajinagar|MG Road':3,
    'Shivajinagar|Hebbal':8,'MG Road|Indiranagar':5,'MG Road|Koramangala':6,
    'Indiranagar|Whitefield':15,'Indiranagar|Marathahalli':8,'Indiranagar|Koramangala':7,
    'Whitefield|Marathahalli':7,'Marathahalli|HSR Layout':9,'Marathahalli|Koramangala':10,
    'Koramangala|HSR Layout':5,'Koramangala|BTM Layout':4,'HSR Layout|BTM Layout':3,
    'HSR Layout|Silk Board':4,'BTM Layout|Silk Board':3,'BTM Layout|Electronic City':12,
    'Silk Board|Electronic City':9,'Electronic City|Bannerghatta Rd':10,
    'Bannerghatta Rd|Jayanagar':5,'Bannerghatta Rd|JP Nagar':7,'Jayanagar|JP Nagar':4,
    'Jayanagar|BTM Layout':5,'JP Nagar|Banashankari':4,'Banashankari|Rajajinagar':12,
    'Rajajinagar|Malleswaram':3,'Malleswaram|Yeshwanthpur':3,'Yeshwanthpur|Hebbal':10,
    'Hebbal|Yelahanka':10,
  };

  const getEdgeDist = (a, b) => EDGE_WEIGHTS[`${a}|${b}`] || EDGE_WEIGHTS[`${b}|${a}`] || 0;

  return (
    <div className="directions-panel">
      {/* Header */}
      <div className="dp-header">
        <div className="dp-title-row">
          <span className="dp-icon">🗺</span>
          <div>
            <div className="dp-title">Turn-by-Turn Directions</div>
            <div className="dp-meta">
              <span className={`dp-algo-chip ${algorithm}`}>{algorithm === 'bfs' ? 'BFS' : 'Dijkstra'}</span>
              <span className={`dp-traffic-chip ${trafficMode}`}>{trafficMode}</span>
            </div>
          </div>
        </div>
        <div className="dp-summary">
          <div className="dp-stat"><span className="dp-stat-val">{total} km</span><span className="dp-stat-lbl">Distance</span></div>
          <div className="dp-stat-divider"/>
          <div className="dp-stat"><span className="dp-stat-val">{eta}</span><span className="dp-stat-lbl">ETA</span></div>
          <div className="dp-stat-divider"/>
          <div className="dp-stat"><span className="dp-stat-val">{path.length - 1}</span><span className="dp-stat-lbl">Turns</span></div>
        </div>
        <div className="dp-header-actions">
          <button className="dp-collapse-btn" onClick={() => setCollapsed(c => !c)}>
            {collapsed ? '▼ Show Steps' : '▲ Hide Steps'}
          </button>
          <button className="dp-close-btn" onClick={onClose}>×</button>
        </div>
      </div>

      {/* Step list */}
      {!collapsed && (
        <div className="dp-steps">
          {path.map((loc, i) => {
            const isStart = i === 0;
            const isEnd   = i === path.length - 1;
            const icon    = isStart ? STEP_ICONS.start : isEnd ? STEP_ICONS.end : STEP_ICONS.via;
            const legDist = !isEnd ? getEdgeDist(loc, path[i + 1]) : null;

            return (
              <div key={i} className={`dp-step ${isStart ? 'step-start' : isEnd ? 'step-end' : ''}`}>
                <div className="dp-step-left">
                  <div className="dp-step-icon">{icon}</div>
                  {!isEnd && <div className="dp-step-line" />}
                </div>
                <div className="dp-step-body">
                  <div className="dp-step-name">{loc}</div>
                  {!isEnd && (
                    <div className="dp-step-leg">
                      → Continue to <strong>{path[i + 1]}</strong>
                      <span className="dp-leg-dist"> · {legDist} km</span>
                    </div>
                  )}
                  {isEnd && <div className="dp-step-leg arrive">🏁 Arrive at destination</div>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
