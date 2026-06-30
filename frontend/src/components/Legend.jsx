export default function Legend({ theme = 'vintage' }) {
  const isDark = theme === 'cyberpunk' || theme === 'nebula';
  const pathColor  = theme === 'cyberpunk' ? '#00ff88' : theme === 'nebula' ? '#a78bfa' : '#1e8449';
  const visitColor = theme === 'cyberpunk' ? '#cc44ff' : theme === 'nebula' ? '#c084fc' : '#7d3c98';
  const visitFill  = theme === 'cyberpunk' ? '#1a0a33' : theme === 'nebula' ? '#2d1b69' : '#d2b4de';

  return (
    <div className={`legend ${isDark ? 'legend-dark' : ''}`}>
      <div className="leg-row"><div className="leg-dot" style={{ background: theme === 'cyberpunk' ? '#ff2060' : theme === 'nebula' ? '#f43f5e' : '#c0392b' }} />Source</div>
      <div className="leg-row"><div className="leg-dot" style={{ background: theme === 'cyberpunk' ? '#ff8c00' : theme === 'nebula' ? '#fb923c' : '#e67e22' }} />Destination</div>
      <div className="leg-row"><div className="leg-dot" style={{ background: visitFill, border: `1.5px solid ${visitColor}` }} />Visited</div>
      <div className="leg-row"><div className="leg-dot" style={{ background: pathColor }} />Shortest path</div>
      <div className="leg-row"><div className="leg-line" style={{ background: pathColor }} />Path road</div>
      <div className="leg-row"><div className="leg-line" style={{ background: 'rgba(160,130,80,0.4)' }} />Normal road</div>
    </div>
  );
}
