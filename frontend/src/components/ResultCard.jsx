import { useEffect, useRef } from 'react';

/**
 * ResultCard — shows shortest route chips, total distance, and all-distances table
 */
export default function ResultCard({ status, result, error }) {
  if (status === 'idle') {
    return (
      <div className="result-card">
        <div className="rc-heading">Shortest Route</div>
        <div className="path-chips">
          <span className="muted-text">— run the algorithm above —</span>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="result-card">
        <div className="rc-heading">Shortest Route</div>
        <div className="error-text">⚠ {error}</div>
      </div>
    );
  }

  if (status === 'running' && !result) {
    return (
      <div className="result-card">
        <div className="rc-heading">Shortest Route</div>
        <div className="path-chips">
          <span className="muted-text">Computing…</span>
        </div>
      </div>
    );
  }

  if (status === 'done' && result) {
    const { path, total, allDistances, found } = result;

    if (!found || !path.length) {
      return (
        <div className="result-card">
          <div className="rc-heading">Shortest Route</div>
          <div className="error-text">No path found between selected localities.</div>
        </div>
      );
    }

    const sortedDistances = Object.entries(allDistances).sort((a, b) => a[1] - b[1]);

    return (
      <div className="result-card">
        <div className="rc-heading">Shortest Route</div>

        {/* Animated path chips */}
        <div className="path-chips">
          {path.map((loc, i) => (
            <span key={loc + i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <AnimatedChip loc={loc} delay={i * 90} />
              {i < path.length - 1 && <span className="chip-arrow">→</span>}
            </span>
          ))}
        </div>

        {/* Summary */}
        <div className="total-dist">
          Distance: <strong>{total} km</strong>&nbsp;|&nbsp;
          Stops: <strong>{path.length}</strong>
        </div>

        {/* All-distances table */}
        <div className="rc-heading" style={{ marginTop: 12 }}>All distances from source</div>
        <div className="dist-table">
          {sortedDistances.map(([loc, d]) => (
            <div key={loc} className={`dt-row${path.includes(loc) ? ' on-path' : ''}`}>
              <span className="name">{loc}</span>
              <span className="val">{d === Infinity ? '∞' : `${d} km`}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

function AnimatedChip({ loc, delay }) {
  const ref = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => ref.current?.classList.add('visible'), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return <span className="chip" ref={ref}>{loc}</span>;
}
