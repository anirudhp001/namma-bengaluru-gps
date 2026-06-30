import { useState, useEffect } from 'react';
import { compareRoutes } from '../api/client';

const SPEED_KMH: Record<string, number> = { clear: 35, moderate: 20, jammed: 8 };

function formatETA(d: number, t: string) {
  const m = Math.round((d / (SPEED_KMH[t] || 35)) * 60);
  return m < 60 ? `${m} min` : `${Math.floor(m/60)}h ${m%60}min`;
}

interface RouteCompareProps {
  source: string;
  destination: string;
  trafficMode: string;
  onClose: () => void;
  onRunRoute: (algo: string) => void;
}

export default function RouteCompare({ source, destination, trafficMode, onClose, onRunRoute }: RouteCompareProps) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const runCompare = async () => {
    setLoading(true); 
    setErr(null); 
    setData(null);
    try {
      const res = await compareRoutes(source, destination, trafficMode);
      setData(res);
    } catch (e: any) { 
      setErr(e.message); 
    } finally { 
      setLoading(false); 
    }
  };

  // Trigger route comparison on mount
  useEffect(() => {
    if (source && destination) {
      runCompare();
    }
  }, [source, destination, trafficMode]);

  return (
    <div className="compare-panel max-w-2xl w-full bg-black/90 rounded-xl border border-emerald-500/20 p-6 shadow-2xl relative">
      <div className="cmp-header flex justify-between items-start border-b border-emerald-500/10 pb-4 mb-4">
        <div>
          <div className="cmp-title text-md font-bold text-white tracking-wider uppercase">⚡ Route Comparison</div>
          <div className="cmp-subtitle text-xs text-muted-foreground mt-0.5">{source} → {destination} · {trafficMode} traffic</div>
        </div>
        <button className="cmp-close text-lg text-muted-foreground hover:text-white" onClick={onClose}>×</button>
      </div>

      {loading && (
        <div className="cmp-loading flex items-center justify-center gap-2 text-xs text-primary font-bold uppercase py-12">
          <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          Analyzing routes…
        </div>
      )}
      
      {err && (
        <div className="p-4 rounded-lg bg-red-950/40 border border-red-500/20 text-red-400 text-xs mb-4">
          ⚠ {err}
        </div>
      )}

      {data && (
        <div className="cmp-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dijkstra */}
          <div className="cmp-card dijkstra-card bg-black/40 border border-emerald-500/10 rounded-lg p-5 flex flex-col gap-4">
            <div className="cmp-card-header flex justify-between items-center">
              <span className="cmp-algo-badge dijkstra px-2 py-0.5 rounded text-[10px] bg-primary/10 text-primary border border-primary/20 font-bold uppercase">🏎 Dijkstra</span>
              {data.dijkstra.totalDistanceKm <= data.bfs.totalDistanceKm && (
                <span className="cmp-winner-badge text-[9px] text-primary font-bold">🏆 Shortest Distance</span>
              )}
            </div>
            <div className="cmp-stats grid grid-cols-3 gap-2 text-center bg-black/30 p-3 rounded">
              <div className="cmp-stat"><div className="cmp-val text-sm font-bold text-white">{data.dijkstra.totalDistanceKm} km</div><div className="cmp-lbl text-[9px] text-muted-foreground">Distance</div></div>
              <div className="cmp-stat"><div className="cmp-val text-sm font-bold text-white">{formatETA(data.dijkstra.totalDistanceKm, trafficMode)}</div><div className="cmp-lbl text-[9px] text-muted-foreground">ETA</div></div>
              <div className="cmp-stat"><div className="cmp-val text-sm font-bold text-white">{data.dijkstra.path.length}</div><div className="cmp-lbl text-[9px] text-muted-foreground">Stops</div></div>
            </div>
            <div className="cmp-path flex flex-wrap gap-1 items-center max-h-24 overflow-y-auto p-1 text-[10px]">
              {data.dijkstra.path.map((loc: string, i: number) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="px-1.5 py-0.5 bg-primary/10 border border-primary/10 text-primary rounded">{loc}</span>
                  {i < data.dijkstra.path.length - 1 && <span className="text-muted-foreground">➔</span>}
                </span>
              ))}
            </div>
            {data.dijkstra.legs.length > 0 && (
              <div className="cmp-legs max-h-32 overflow-y-auto text-[10px] border-t border-emerald-500/5 pt-2 flex flex-col gap-1">
                {data.dijkstra.legs.map((leg: any, i: number) => (
                  <div key={i} className="cmp-leg flex justify-between text-muted-foreground">
                    <span>{leg.from} → {leg.to}</span>
                    <span className="font-bold text-white">{leg.dist} km</span>
                  </div>
                ))}
              </div>
            )}
            <button 
              className="cmp-run-btn d-run mt-auto py-2 rounded bg-primary text-primary-foreground font-bold text-xs uppercase tracking-wide hover:opacity-90 transition-opacity" 
              onClick={() => { onRunRoute('dijkstra'); onClose(); }}
            >
              ▶ Animate This Route
            </button>
          </div>

          {/* BFS */}
          <div className="cmp-card bfs-card bg-black/40 border border-emerald-500/10 rounded-lg p-5 flex flex-col gap-4">
            <div className="cmp-card-header flex justify-between items-center">
              <span className="cmp-algo-badge bfs px-2 py-0.5 rounded text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold uppercase">🔍 BFS</span>
              {data.bfs.path.length <= data.dijkstra.path.length && (
                <span className="cmp-winner-badge text-[9px] text-sky-400 font-bold">🏆 Fewest Stops</span>
              )}
            </div>
            <div className="cmp-stats grid grid-cols-3 gap-2 text-center bg-black/30 p-3 rounded">
              <div className="cmp-stat"><div className="cmp-val text-sm font-bold text-white">{data.bfs.totalDistanceKm} km</div><div className="cmp-lbl text-[9px] text-muted-foreground">Distance</div></div>
              <div className="cmp-stat"><div className="cmp-val text-sm font-bold text-white">{formatETA(data.bfs.totalDistanceKm, trafficMode)}</div><div className="cmp-lbl text-[9px] text-muted-foreground">ETA</div></div>
              <div className="cmp-stat"><div className="cmp-val text-sm font-bold text-white">{data.bfs.path.length}</div><div className="cmp-lbl text-[9px] text-muted-foreground">Stops</div></div>
            </div>
            <div className="cmp-path flex flex-wrap gap-1 items-center max-h-24 overflow-y-auto p-1 text-[10px]">
              {data.bfs.path.map((loc: string, i: number) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="px-1.5 py-0.5 bg-sky-500/10 border border-sky-500/10 text-sky-400 rounded">{loc}</span>
                  {i < data.bfs.path.length - 1 && <span className="text-muted-foreground">➔</span>}
                </span>
              ))}
            </div>
            {data.bfs.legs.length > 0 && (
              <div className="cmp-legs max-h-32 overflow-y-auto text-[10px] border-t border-emerald-500/5 pt-2 flex flex-col gap-1">
                {data.bfs.legs.map((leg: any, i: number) => (
                  <div key={i} className="cmp-leg flex justify-between text-muted-foreground">
                    <span>{leg.from} → {leg.to}</span>
                    <span className="font-bold text-white">{leg.dist} km</span>
                  </div>
                ))}
              </div>
            )}
            <button 
              className="cmp-run-btn b-run mt-auto py-2 rounded bg-sky-500 text-white font-bold text-xs uppercase tracking-wide hover:opacity-90 transition-opacity" 
              onClick={() => { onRunRoute('bfs'); onClose(); }}
            >
              ▶ Animate This Route
            </button>
          </div>
        </div>
      )}

      {data && (
        <div className="cmp-insight bg-primary/5 border border-primary/15 p-4 rounded-lg mt-5 text-[11px] text-muted-foreground leading-relaxed">
          <div className="cmp-insight-title font-bold text-white uppercase tracking-wider mb-1">💡 Key Insight</div>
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
