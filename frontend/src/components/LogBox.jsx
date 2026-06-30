import { useEffect, useRef } from 'react';

/**
 * LogBox — animated algorithm step log
 * logItems: [{ id, node, dist }]
 */
export default function LogBox({ logItems, status }) {
  const boxRef = useRef(null);

  // Auto-scroll to bottom on new items
  useEffect(() => {
    if (boxRef.current) {
      boxRef.current.scrollTop = boxRef.current.scrollHeight;
    }
  }, [logItems]);

  if (status === 'idle') {
    return (
      <div className="log-box" ref={boxRef}>
        <span className="muted-text" style={{ padding: '4px 0' }}>
          Run the algorithm to see step-by-step logs…
        </span>
      </div>
    );
  }

  return (
    <div className="log-box" ref={boxRef}>
      {logItems.map((item, i) => (
        <LogItem key={item.id} item={item} index={i} />
      ))}
      {status === 'done' && (
        <div className="log-item visible" style={{ borderLeftColor: 'var(--green)', marginTop: 4 }}>
          <span className="dist-val">✓ Algorithm complete</span>
        </div>
      )}
    </div>
  );
}

function LogItem({ item, index }) {
  const ref = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => ref.current?.classList.add('visible'), 30);
    return () => clearTimeout(t);
  }, []);

  const d = item.dist === Infinity || item.dist == null ? '∞' : `${item.dist} km`;

  return (
    <div className="log-item" ref={ref}>
      <span className="step-n">#{index + 1} </span>
      Visit <span className="loc">{item.node}</span>{' '}
      → <span className="dist-val">{d}</span>
    </div>
  );
}
