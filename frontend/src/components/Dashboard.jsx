import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchUserHistory, clearUserHistory } from '../api/client';

export default function Dashboard({ onReRunRoute }) {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Statistics aggregates
  const [stats, setStats] = useState({
    totalRuns: 0,
    totalDistance: 0,
    mostCommonSrc: '—',
  });

  const loadHistory = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUserHistory(user.id);
      if (data.success) {
        setHistory(data.history);
        calculateStats(data.history);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [user]);

  const calculateStats = (records) => {
    if (!records.length) {
      setStats({ totalRuns: 0, totalDistance: 0, mostCommonSrc: '—' });
      return;
    }
    const totalRuns = records.length;
    const totalDistance = records.reduce((acc, curr) => acc + (curr.distanceKm || 0), 0);

    // Compute most frequent source locality
    const counts = {};
    records.forEach((r) => {
      counts[r.source] = (counts[r.source] || 0) + 1;
    });
    const mostCommonSrc = Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b), '—');

    setStats({
      totalRuns,
      totalDistance,
      mostCommonSrc,
    });
  };

  const handleClearHistory = async () => {
    if (!window.confirm('Are you sure you want to clear your route search history?')) return;
    try {
      const data = await clearUserHistory(user.id);
      if (data.success) {
        setHistory([]);
        setStats({ totalRuns: 0, totalDistance: 0, mostCommonSrc: '—' });
      }
    } catch (err) {
      setError('Could not clear history: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="dash-container loading-state">
        <span className="spinner big-spinner" />
        <p>Loading your personal dashboard stats…</p>
      </div>
    );
  }

  return (
    <div className="dash-container">
      {/* Welcome banner */}
      <div className="dash-hero">
        <div className="dash-avatar">👤</div>
        <div>
          <h2>Namaskara, {user?.name}!</h2>
          <p>Welcome to your personal Bengaluru GPS Dashboard. Track your spatial search logs and route computations.</p>
        </div>
      </div>

      {error && <div className="error-banner">⚠ {error}</div>}

      {/* Stats Widgets */}
      <div className="dash-widgets">
        <div className="dash-widget-card">
          <div className="widget-label">Total Routes Computed</div>
          <div className="widget-value">{stats.totalRuns}</div>
          <div className="widget-sub">Dijkstra relaxation runs</div>
        </div>
        <div className="dash-widget-card">
          <div className="widget-label">Total Distance Mapped</div>
          <div className="widget-value">{stats.totalDistance} km</div>
          <div className="widget-sub">Sum of optimal paths</div>
        </div>
        <div className="dash-widget-card">
          <div className="widget-label">Frequent Start Locality</div>
          <div className="widget-value">{stats.mostCommonSrc}</div>
          <div className="widget-sub">Favorite routing hub</div>
        </div>
      </div>

      {/* Route Search History list */}
      <div className="dash-history-card">
        <div className="history-header">
          <h4>🗺 Recent Navigation Queries</h4>
          {history.length > 0 && (
            <button className="clear-history-btn" onClick={handleClearHistory}>
              🗑 Clear Logs
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="empty-history-state">
            <p>No recent routing queries found in your history log.</p>
            <p className="subtext">Perform route navigations on the GPS Map to populate this log list!</p>
          </div>
        ) : (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>From (Source)</th>
                  <th>To (Destination)</th>
                  <th>Distance (km)</th>
                  <th>Total Stops</th>
                  <th>Searched At</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {history.map((record) => (
                  <tr key={record.id}>
                    <td className="strong">{record.source}</td>
                    <td className="strong">{record.destination}</td>
                    <td className="green">{record.distanceKm} km</td>
                    <td>{record.stopCount} stops</td>
                    <td className="date">{new Date(record.searchedAt).toLocaleString()}</td>
                    <td>
                      <button
                        className="rerun-btn"
                        onClick={() => onReRunRoute(record.source, record.destination)}
                      >
                        ⚡ Re-run Map
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
