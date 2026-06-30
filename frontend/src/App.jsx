import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MapCanvas from './components/MapCanvas';
import Legend from './components/Legend';
import DijkstraGuide from './components/DijkstraGuide';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import DirectionsPanel from './components/DirectionsPanel';
import FloatingRouteCard from './components/FloatingRouteCard';
import RouteCompare from './components/RouteCompare';
import NodeInfoPopup from './components/NodeInfoPopup';
import GrokGuidePanel from './components/GrokGuidePanel';
import { useDijkstra } from './hooks/useDijkstra';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppContent() {
  const {
    run, reset, pause, play, stepForward, stepBackward, seekTo,
    speed, setSpeed, algorithm, setAlgorithm, trafficMode, setTrafficMode,
    animState,
  } = useDijkstra();

  const { user } = useAuth();
  const [currentView, setCurrentView]       = useState('navigator');
  const [showAuthModal, setShowAuthModal]   = useState(false);
  const [theme, setTheme]                   = useState('vintage');
  const [showDirections, setShowDirections] = useState(false);
  const [showCompare, setShowCompare]       = useState(false);
  const [showGrokGuide, setShowGrokGuide]   = useState(false);
  const [nodePopup, setNodePopup]           = useState(null); // { name, pos }

  const handleReRunRoute = (source, destination) => {
    setCurrentView('navigator');
    run(source, destination, user?.id);
  };

  const handleRunAlgo = (algo) => {
    setAlgorithm(algo);
    run(animState.src, animState.dst, user?.id);
  };

  const handleNodeClick = (name, screenPos) => {
    setNodePopup({ name, pos: screenPos });
  };

  return (
    <div className={`app-root theme-${theme}`}>
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onOpenAuth={() => setShowAuthModal(true)}
        theme={theme}
        setTheme={setTheme}
      />

      {currentView === 'navigator' && (
        <div className="main-grid">
          <Sidebar
            animState={animState}
            onRun={run}
            onReset={() => { reset(); setShowDirections(false); setShowCompare(false); setShowGrokGuide(false); setNodePopup(null); }}
            onPause={pause}
            onPlay={play}
            onStepForward={stepForward}
            onStepBackward={stepBackward}
            onSeek={seekTo}
            speed={speed}
            setSpeed={setSpeed}
            algorithm={algorithm}
            setAlgorithm={setAlgorithm}
            trafficMode={trafficMode}
            setTrafficMode={setTrafficMode}
          />

          <div className="canvas-wrap">
            <MapCanvas animState={animState} theme={theme} onNodeClick={handleNodeClick} />
            <Legend theme={theme} />

            {/* Compass */}
            <svg className="compass" viewBox="0 0 54 54" fill="none">
              <circle cx="27" cy="27" r="25" stroke="rgba(160,130,80,0.4)" strokeWidth="1"/>
              <polygon points="27,4 30,24 27,27 24,24" fill="#c0392b"/>
              <polygon points="27,50 30,30 27,27 24,30" fill="rgba(160,130,80,0.5)"/>
              <polygon points="4,27 24,24 27,27 24,30" fill="rgba(160,130,80,0.5)"/>
              <polygon points="50,27 30,24 27,27 30,30" fill="rgba(160,130,80,0.5)"/>
              <text x="27" y="11" textAnchor="middle" fontSize="7" fill="rgba(160,130,80,0.8)" fontFamily="Rajdhani,sans-serif" fontWeight="700">N</text>
            </svg>

            {/* Algorithm + Traffic badges */}
            <div className="algo-badge-overlay">
              <span className={`algo-chip ${algorithm}`}>{algorithm === 'bfs' ? '🔍 BFS' : '🏎 Dijkstra'}</span>
              <span className={`traffic-chip ${trafficMode}`}>
                {trafficMode === 'clear' ? '🟢 Clear' : trafficMode === 'moderate' ? '🟡 Moderate' : '🔴 Jammed'}
              </span>
            </div>

            {animState.status === 'error' && (
              <div className="canvas-error-overlay">⚠ {animState.error}</div>
            )}

            {/* Node Info Popup */}
            {nodePopup && (
              <NodeInfoPopup
                node={nodePopup.name}
                pos={nodePopup.pos}
                onPath={animState.finalPath.includes(nodePopup.name)}
                onClose={() => setNodePopup(null)}
                theme={theme}
              />
            )}

            {/* Directions Panel (slides in from bottom-left) */}
            {showDirections && (
              <DirectionsPanel
                result={animState.result}
                algorithm={algorithm}
                trafficMode={trafficMode}
                onClose={() => setShowDirections(false)}
              />
            )}

            {/* Grok AI Guide Panel */}
            {showGrokGuide && animState.src && animState.dst && (
              <GrokGuidePanel
                source={animState.src}
                destination={animState.dst}
                distanceKm={animState.result.total}
                travelTimeMin={animState.result.total}
                trafficMode={trafficMode}
                algorithm={algorithm}
                path={animState.result.path}
                onClose={() => setShowGrokGuide(false)}
              />
            )}

            {/* Route Compare Modal */}
            {showCompare && animState.src && animState.dst && (
              <div className="compare-modal-wrap">
                <RouteCompare
                  source={animState.src}
                  destination={animState.dst}
                  trafficMode={trafficMode}
                  onClose={() => setShowCompare(false)}
                  onRunRoute={handleRunAlgo}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Route Card — lives outside canvas-wrap so it spans full width */}
      {currentView === 'navigator' && (
        <FloatingRouteCard
          result={animState.result}
          algorithm={algorithm}
          trafficMode={trafficMode}
          status={animState.status}
          onShowDirections={() => { setShowDirections(d => !d); setShowGrokGuide(false); }}
          onCompare={() => setShowCompare(c => !c)}
          onShowGrokGuide={() => { setShowGrokGuide(g => !g); setShowDirections(false); }}
          onReset={() => { reset(); setShowDirections(false); setShowCompare(false); setShowGrokGuide(false); }}
        />
      )}

      {currentView === 'guide'     && <DijkstraGuide />}
      {currentView === 'dashboard' && <Dashboard onReRunRoute={handleReRunRoute} />}

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
