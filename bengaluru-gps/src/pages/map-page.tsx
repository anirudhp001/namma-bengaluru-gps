import { useState, useEffect } from 'react';
import { useDijkstra } from '../hooks/useDijkstra';
import { useAuth } from '../context/AuthContext';
import { fetchNodes } from '../api/client';
import MapCanvas from '../components/MapCanvas';
import SearchBar from '../components/SearchBar';
import NodeInfoPopup from '../components/NodeInfoPopup';
import DirectionsPanel from '../components/DirectionsPanel';
import FloatingRouteCard from '../components/FloatingRouteCard';
import RouteCompare from '../components/RouteCompare';
import GrokGuidePanel from '../components/GrokGuidePanel';
import { Play, Pause, RotateCcw, ChevronRight, ChevronLeft, Volume2, VolumeX } from 'lucide-react';
import { audioSynth } from '../api/audio';
import { toast } from '../components/ui/toaster';

export default function MapPage() {
  const {
    run, reset, pause, play, stepForward, stepBackward, seekTo,
    speed, setSpeed, algorithm, setAlgorithm, trafficMode, setTrafficMode,
    animState,
  } = useDijkstra();

  const { user } = useAuth();
  const [nodeList, setNodeList] = useState<string[]>([]);
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [theme, setTheme] = useState<'vintage' | 'cyberpunk' | 'nebula'>('cyberpunk');
  const [showDirections, setShowDirections] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [showGrokGuide, setShowGrokGuide] = useState(false);
  const [nodePopup, setNodePopup] = useState<{ name: string; pos: { x: number; y: number } } | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    fetchNodes().then((data: any) => {
      if (data.success) {
        setNodeList(Object.keys(data.nodes).sort());
      }
    }).catch(err => {
      toast({ title: 'Connection Error', description: err.message, variant: 'destructive' });
    });
  }, []);

  useEffect(() => {
    const rerun = localStorage.getItem('nb_gps_rerun');
    if (rerun) {
      try {
        const { src, dst } = JSON.parse(rerun);
        setSource(src);
        setDestination(dst);
        run(src, dst, user?.id || null);
        localStorage.removeItem('nb_gps_rerun');
      } catch (e) {
        // ignore
      }
    }
  }, [user, run]);

  const handleRun = () => {
    if (!source || !destination) {
      toast({ description: 'Please select both source and destination.', variant: 'destructive' });
      return;
    }
    if (source === destination) {
      toast({ description: 'Source and destination must differ.', variant: 'destructive' });
      return;
    }
    run(source, destination, user?.id || null);
  };

  const handleNodeClick = (name: string, screenPos: { x: number; y: number }) => {
    setNodePopup({ name, pos: screenPos });
  };

  const toggleMute = () => {
    const muted = audioSynth.toggleMute();
    setIsMuted(muted);
    toast({ description: muted ? 'Sound muted.' : 'Sound unmuted.' });
  };

  return (
    <div className="w-full h-full relative overflow-hidden">
      {/* 1. Fullscreen Map Canvas */}
      <div className="absolute inset-0 w-full h-full z-0">
        <MapCanvas
          animState={{
            visited: animState.visited,
            finalPath: animState.finalPath,
            src: animState.src,
            dst: animState.dst,
          }}
          theme={theme}
          onNodeClick={handleNodeClick}
        />
      </div>

      {/* 2. Floating Search & Controls Box */}
      <div className="absolute top-6 left-6 z-10 w-80 glass-panel p-5 rounded-xl border border-emerald-500/20 shadow-2xl flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-emerald-500/10 pb-3">
          <span className="text-sm font-bold text-white tracking-wider">NAVIGATOR CONTROLS</span>
          <div className="flex gap-2">
            <button 
              onClick={toggleMute}
              className={`p-1.5 rounded bg-emerald-500/10 hover:bg-emerald-500/25 border border-primary/20 text-primary transition-all`}
              title="Toggle Audio Feedback"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as any)}
              className="bg-black/50 text-[10px] text-primary border border-emerald-500/30 rounded px-1 py-0.5 focus:outline-none"
            >
              <option value="cyberpunk">🌌 Cyberpunk</option>
              <option value="nebula">🔮 Nebula</option>
              <option value="vintage">📜 Vintage</option>
            </select>
          </div>
        </div>

        {/* Locality Autocompletes */}
        <div className="flex flex-col gap-3">
          <SearchBar
            label="Start Locality"
            value={source}
            onChange={setSource}
            placeholder="Search starting point..."
            nodes={nodeList}
          />
          <SearchBar
            label="End Locality"
            value={destination}
            onChange={setDestination}
            placeholder="Search destination..."
            nodes={nodeList}
          />
        </div>

        {/* Algorithm Selection */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Routing Algorithm</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setAlgorithm('dijkstra')}
              className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${
                algorithm === 'dijkstra'
                  ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(0,255,136,0.15)]'
                  : 'bg-black/45 border-emerald-500/10 text-muted-foreground hover:text-white'
              }`}
            >
              🏁 DIJKSTRA
            </button>
            <button
              onClick={() => setAlgorithm('bfs')}
              className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${
                algorithm === 'bfs'
                  ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(0,255,136,0.15)]'
                  : 'bg-black/45 border-emerald-500/10 text-muted-foreground hover:text-white'
              }`}
            >
              🔍 BFS
            </button>
          </div>
        </div>

        {/* Traffic Selection */}
        {algorithm === 'dijkstra' && (
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Live Traffic Conditions</label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['clear', 'moderate', 'jammed'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTrafficMode(mode)}
                  className={`py-1 rounded text-[10px] uppercase font-bold border transition-all ${
                    trafficMode === mode
                      ? mode === 'clear'
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                        : mode === 'moderate'
                        ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300'
                        : 'bg-red-500/20 border-red-400 text-red-300'
                      : 'bg-black/45 border-emerald-500/10 text-muted-foreground hover:text-white'
                  }`}
                >
                  {mode === 'clear' ? '🟢 Clear' : mode === 'moderate' ? '🟡 Moderate' : '🔴 Jammed'}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Action Buttons */}
        <div className="flex gap-2 border-t border-emerald-500/10 pt-4">
          <button
            onClick={handleRun}
            disabled={animState.status === 'running'}
            className="flex-1 py-3 rounded-lg bg-primary text-primary-foreground font-bold text-sm tracking-wider hover:opacity-95 transition-opacity disabled:opacity-50 shadow-[0_0_15px_rgba(0,255,136,0.25)]"
          >
            START NAVIGATION
          </button>
          <button
            onClick={() => {
              reset();
              setSource('');
              setDestination('');
              setShowDirections(false);
              setShowCompare(false);
              setShowGrokGuide(false);
              setNodePopup(null);
            }}
            className="p-3 rounded-lg bg-secondary border border-emerald-500/15 text-white hover:bg-white/10 transition-colors"
            title="Reset Route"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Visualizer Step Progress (Only when animation runs/paused/done) */}
        {animState.status !== 'idle' && (
          <div className="flex flex-col gap-2 border-t border-emerald-500/10 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Calculation Steps</span>
              <span className="text-[10px] text-primary font-mono font-bold">
                {animState.currentStep + 1} / {animState.totalSteps}
              </span>
            </div>

            {/* Slider bar */}
            <input
              type="range"
              min={0}
              max={animState.totalSteps - 1}
              value={animState.currentStep}
              onChange={(e) => seekTo(parseInt(e.target.value))}
              className="w-full accent-primary h-1 bg-black/60 rounded-lg cursor-pointer"
            />

            {/* Playback Controls */}
            <div className="flex justify-between items-center gap-1">
              <button onClick={stepBackward} className="p-1 rounded hover:bg-white/10 text-white" title="Step Back"><ChevronLeft className="w-4 h-4" /></button>
              {animState.status === 'running' ? (
                <button onClick={pause} className="p-2 rounded-full bg-primary/20 text-primary border border-primary/20 hover:bg-primary/30" title="Pause"><Pause className="w-4 h-4" /></button>
              ) : (
                <button onClick={play} disabled={animState.status === 'done'} className="p-2 rounded-full bg-primary/20 text-primary border border-primary/20 hover:bg-primary/30 disabled:opacity-50" title="Play"><Play className="w-4 h-4" /></button>
              )}
              <button onClick={stepForward} className="p-1 rounded hover:bg-white/10 text-white" title="Step Forward"><ChevronRight className="w-4 h-4" /></button>
              
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] text-muted-foreground">Speed:</span>
                <select 
                  value={speed} 
                  onChange={(e) => setSpeed(parseInt(e.target.value))}
                  className="bg-black/50 text-[10px] text-primary border border-emerald-500/20 rounded px-0.5 focus:outline-none"
                >
                  <option value="1">1x</option>
                  <option value="2">2x</option>
                  <option value="3">3x</option>
                  <option value="5">5x</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Floating Overlay Badges */}
      <div className="absolute top-6 right-6 z-10 flex gap-2">
        <span className="px-3 py-1.5 rounded-full bg-black/80 backdrop-blur border border-emerald-500/20 text-[11px] font-bold text-primary tracking-wide shadow-lg uppercase">
          {algorithm === 'bfs' ? '🔍 BFS Mode' : '🏎 Dijkstra Mode'}
        </span>
        <span className={`px-3 py-1.5 rounded-full bg-black/80 backdrop-blur border border-emerald-500/20 text-[11px] font-bold tracking-wide shadow-lg uppercase ${
          trafficMode === 'clear' ? 'text-emerald-400' : trafficMode === 'moderate' ? 'text-yellow-400' : 'text-red-400'
        }`}>
          🚦 {trafficMode} traffic
        </span>
      </div>

      {/* 4. Compass Watermark */}
      <div className="absolute bottom-6 left-6 z-10 pointer-events-none">
        <svg className="w-12 h-12 opacity-40 animate-[spin_10s_linear_infinite]" viewBox="0 0 54 54" fill="none">
          <circle cx="27" cy="27" r="25" stroke="#00ff88" strokeWidth="1"/>
          <polygon points="27,4 30,24 27,27 24,24" fill="#ff2060"/>
          <polygon points="27,50 30,30 27,27 24,30" fill="#00ff88"/>
        </svg>
      </div>

      {/* 5. Floating Route Bottom Card */}
      {animState.status !== 'idle' && (
        <FloatingRouteCard
          result={animState.result}
          algorithm={algorithm}
          trafficMode={trafficMode}
          status={animState.status}
          onShowDirections={() => { setShowDirections(d => !d); setShowGrokGuide(false); }}
          onCompare={() => setShowCompare(c => !c)}
          onShowGrokGuide={() => { setShowGrokGuide(g => !g); setShowDirections(false); }}
          onReset={() => {
            reset();
            setSource('');
            setDestination('');
            setShowDirections(false);
            setShowCompare(false);
            setShowGrokGuide(false);
            setNodePopup(null);
          }}
        />
      )}

      {/* 6. Turn-by-Turn Panel overlay */}
      {showDirections && animState.result && (
        <div className="absolute top-6 left-[350px] z-10 w-80 max-h-[80vh] overflow-hidden">
          <DirectionsPanel
            result={animState.result}
            algorithm={algorithm}
            trafficMode={trafficMode}
            onClose={() => setShowDirections(false)}
          />
        </div>
      )}

      {/* 6.1 Grok AI Travel Guide overlay */}
      {showGrokGuide && animState.result && animState.src && animState.dst && (
        <div className="absolute top-6 left-[350px] z-10 w-80 max-h-[80vh] overflow-hidden">
          <GrokGuidePanel
            source={animState.src}
            destination={animState.dst}
            distanceKm={animState.result.total}
            travelTimeMin={animState.result.totalTime}
            trafficMode={trafficMode}
            algorithm={algorithm}
            path={animState.result.path}
            onClose={() => setShowGrokGuide(false)}
          />
        </div>
      )}

      {/* 7. Side-by-Side Route Comparison Modal */}
      {showCompare && animState.src && animState.dst && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <RouteCompare
            source={animState.src}
            destination={animState.dst}
            trafficMode={trafficMode}
            onClose={() => setShowCompare(false)}
            onRunRoute={(algo) => {
              setAlgorithm(algo);
              run(animState.src!, animState.dst!, user?.id || null);
              setShowCompare(false);
            }}
          />
        </div>
      )}

      {/* 8. Click Popup place details */}
      {nodePopup && (
        <NodeInfoPopup
          node={nodePopup.name}
          pos={nodePopup.pos}
          onPath={animState.finalPath.includes(nodePopup.name)}
          onClose={() => setNodePopup(null)}
          theme={theme}
        />
      )}
    </div>
  );
}
