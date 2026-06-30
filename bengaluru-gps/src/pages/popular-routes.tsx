import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchUserHistory, clearUserHistory } from '../api/client';
import { useLocation } from 'wouter';
import { Activity, BarChart2, Star, Trash2, Zap, User } from 'lucide-react';
import { toast } from '../components/ui/toaster';

export default function PopularRoutes() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState({
    totalRuns: 0,
    totalDistance: 0,
    mostCommonSrc: '—',
  });

  const loadHistory = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data: any = await fetchUserHistory(user.id);
      if (data.success) {
        setHistory(data.history);
        calculateStats(data.history);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [user]);

  const calculateStats = (records: any[]) => {
    if (!records.length) {
      setStats({ totalRuns: 0, totalDistance: 0, mostCommonSrc: '—' });
      return;
    }
    const totalRuns = records.length;
    const totalDistance = records.reduce((acc, curr) => acc + (curr.distanceKm || 0), 0);

    const counts: Record<string, number> = {};
    records.forEach((r) => {
      counts[r.source] = (counts[r.source] || 0) + 1;
    });
    const mostCommonSrc = Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b), '—');

    setStats({
      totalRuns,
      totalDistance: Math.round(totalDistance * 10) / 10,
      mostCommonSrc,
    });
  };

  const handleClearHistory = async () => {
    if (!user) return;
    if (!window.confirm('Are you sure you want to clear your route search history?')) return;
    try {
      const data: any = await clearUserHistory(user.id);
      if (data.success) {
        setHistory([]);
        setStats({ totalRuns: 0, totalDistance: 0, mostCommonSrc: '—' });
        toast({ description: 'Navigation history cleared.' });
      }
    } catch (err: any) {
      toast({ description: 'Could not clear history: ' + err.message, variant: 'destructive' });
    }
  };

  const handleReRun = (source: string, destination: string) => {
    localStorage.setItem('nb_gps_rerun', JSON.stringify({ src: source, dst: destination }));
    setLocation('/');
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 select-none">
        <div className="p-4 rounded-full bg-emerald-500/10 border border-primary/20 text-primary mb-6">
          <User className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2 tracking-wider">USER SESSION REQUIRED</h2>
        <p className="text-muted-foreground text-sm max-w-sm mb-4">
          Please register or sign in on the GPS Navigator page to access your route statistics, personal history log, and fast reruns.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 bg-transparent select-none">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-primary font-bold uppercase tracking-widest">Loading statistics...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-8 overflow-y-auto bg-transparent relative z-10 select-none">
      {/* Welcome Banner */}
      <div className="max-w-4xl mx-auto glass-panel p-6 rounded-xl border border-emerald-500/10 flex items-center gap-6 mb-8">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-primary/20 flex items-center justify-center text-primary text-xl font-bold">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide uppercase">Namaskara, {user.name}!</h2>
          <p className="text-xs text-muted-foreground leading-normal mt-0.5">
            Welcome to your personal Namma Bengaluru GPS Dashboard. Manage your saved calculations and analyze route logs.
          </p>
        </div>
      </div>

      {error && (
        <div className="max-w-4xl mx-auto p-4 rounded-lg bg-red-950/40 border border-red-500/20 text-red-400 text-xs mb-6">
          ⚠ {error}
        </div>
      )}

      {/* Stats Widgets */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-xl border border-emerald-500/10 flex flex-col gap-1.5 relative overflow-hidden">
          <div className="absolute top-4 right-4 text-primary/10">
            <Activity className="w-12 h-12" />
          </div>
          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Routes Calculated</span>
          <span className="text-3xl font-extrabold text-white">{stats.totalRuns}</span>
          <span className="text-[10px] text-primary/80 font-medium">Completed Dijkstra & BFS runs</span>
        </div>

        <div className="glass-panel p-6 rounded-xl border border-emerald-500/10 flex flex-col gap-1.5 relative overflow-hidden">
          <div className="absolute top-4 right-4 text-primary/10">
            <BarChart2 className="w-12 h-12" />
          </div>
          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Total Distance</span>
          <span className="text-3xl font-extrabold text-white">{stats.totalDistance} km</span>
          <span className="text-[10px] text-primary/80 font-medium">Virtual kilometers traversed</span>
        </div>

        <div className="glass-panel p-6 rounded-xl border border-emerald-500/10 flex flex-col gap-1.5 relative overflow-hidden">
          <div className="absolute top-4 right-4 text-primary/10">
            <Star className="w-12 h-12" />
          </div>
          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Favorite Hub</span>
          <span className="text-3xl font-extrabold text-white truncate max-w-full">{stats.mostCommonSrc}</span>
          <span className="text-[10px] text-primary/80 font-medium">Most frequent search source</span>
        </div>
      </div>

      {/* History table */}
      <div className="max-w-4xl mx-auto glass-panel p-6 rounded-xl border border-emerald-500/10">
        <div className="flex justify-between items-center border-b border-emerald-500/10 pb-4 mb-4">
          <h3 className="text-md font-bold text-white tracking-wider flex items-center gap-2">
            <Star className="w-4 h-4 text-primary" />
            RECENT CALCULATIONS
          </h3>
          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-red-950/20 border border-red-500/20 text-[10px] text-red-400 hover:bg-red-950/40 transition-colors uppercase font-bold tracking-wider"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear Logs
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-12 flex flex-col gap-1 text-muted-foreground select-none bg-black/10 rounded-lg border border-emerald-500/5">
            <p className="text-xs">No routing queries found in your history log.</p>
            <p className="text-[10px] opacity-70">Execute navigation search calculations on the GPS Map to populate this log.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-emerald-500/10 text-muted-foreground text-[10px] uppercase tracking-wider font-bold">
                  <th className="py-3 px-2">From (Source)</th>
                  <th className="py-3 px-2">To (Destination)</th>
                  <th className="py-3 px-2">Distance</th>
                  <th className="py-3 px-2">Stops</th>
                  <th className="py-3 px-2">Method</th>
                  <th className="py-3 px-2">Date</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {history.map((record) => (
                  <tr 
                    key={record.id} 
                    className="border-b border-emerald-500/5 hover:bg-emerald-500/[0.02] transition-colors"
                  >
                    <td className="py-3 px-2 font-semibold text-white">{record.source}</td>
                    <td className="py-3 px-2 font-semibold text-white">{record.destination}</td>
                    <td className="py-3 px-2 font-mono text-primary font-bold">{record.distanceKm} km</td>
                    <td className="py-3 px-2 text-muted-foreground">{record.stopCount} stops</td>
                    <td className="py-3 px-2 uppercase font-mono text-[10px] text-muted-foreground">
                      {record.algorithm} ({record.trafficMode})
                    </td>
                    <td className="py-3 px-2 text-muted-foreground text-[10px]">
                      {new Date(record.searchedAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-right">
                      <button
                        onClick={() => handleReRun(record.source, record.destination)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-primary/10 border border-primary/20 text-[10px] text-primary hover:bg-primary/25 transition-colors font-bold uppercase tracking-wider"
                      >
                        <Zap className="w-3 h-3" />
                        Re-run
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
