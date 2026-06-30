import { useState } from 'react';
import { BookOpen, MapPin, Milestone, Layers, Code, CheckCircle } from 'lucide-react';

export default function About() {
  const [activeStep, setActiveStep] = useState(0);

  const stepsExplanation = [
    {
      title: '1. Initialization',
      math: 'dist[s] = 0,   dist[v] = Infinity (for all v !== s)',
      desc: 'Set the distance to the starting point (source node) to 0, and the distance to all other 120 localities to Infinity. Place the source node inside a priority queue with key 0.',
      color: '#ff2060', // Red/Pink
    },
    {
      title: '2. Extract Minimum Node',
      math: 'u = extractMin(PriorityQueue)',
      desc: 'Retrieve the unvisited node u with the smallest tentative distance value from the queue. On the navigator map, this node turns Purple as it is marked as "Visited" and its surrounding links are inspected.',
      color: '#a78bfa', // Purple
    },
    {
      title: '3. Neighborhood Relaxation',
      math: 'if (dist[u] + weight(u, v) < dist[v]) => dist[v] = dist[u] + weight(u, v)',
      desc: 'For each neighbor v connected directly to u: calculate the alternative road cost through u. If this path is shorter than the previously recorded distance, update (relax) dist[v] and store u as the predecessor of v.',
      color: '#fb923c', // Orange/Yellow
    },
    {
      title: '4. Destination Reached & Backtrack',
      math: 'path = [s, ..., prev[prev[d]], prev[d], d]',
      desc: 'When the target destination node is extracted, the search terminates. The algorithm traces backward using saved predecessors, highlighting the shortest route in glowing Neon Green and showing road names and times.',
      color: '#00ff88', // Emerald Green
    }
  ];

  return (
    <div className="w-full h-full p-8 overflow-y-auto bg-transparent relative z-10 select-none">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto flex flex-col gap-4 mb-8">
        <div className="flex items-center gap-3 text-primary">
          <BookOpen className="w-6 h-6" />
          <span className="text-xs uppercase font-extrabold tracking-widest">Core Algorithm Guide</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-wider">HOW BENGALURU GPS COMPUTES ROUTES</h2>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">
          Namma Bengaluru GPS is powered by **Dijkstra\'s Algorithm** and **Breadth-First Search (BFS)**. 
          By modeling the city\'s complex road corridors as a weighted mathematical graph, we find the absolute fastest path through live traffic.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Conceptual Model */}
        <div className="glass-panel p-6 rounded-xl border border-emerald-500/10 flex flex-col gap-4">
          <h3 className="text-md font-bold text-white tracking-wider flex items-center gap-2">
            <Milestone className="w-4 h-4 text-primary" />
            GRAPH REPRESENTATION
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The database translates Bangalore into nodes and connections:
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Localities (Nodes)</span>
                <span className="text-[11px] text-muted-foreground">121 distinct locations mapped using real GPS coordinates (Latitude & Longitude).</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Layers className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Corridors (Edges)</span>
                <span className="text-[11px] text-muted-foreground">240+ physical road linkages representing highways, arterial streets, and interior lanes.</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Road Weight (Cost)</span>
                <span className="text-[11px] text-muted-foreground">Represents road distance in kilometers. Live travel time is dynamically adjusted by traffic speed scales.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Code view */}
        <div className="glass-panel p-6 rounded-xl border border-emerald-500/10 flex flex-col gap-4">
          <h3 className="text-md font-bold text-white tracking-wider flex items-center gap-2">
            <Code className="w-4 h-4 text-primary" />
            DIJKSTRA PSEUDOCODE
          </h3>
          <pre className="text-[11px] text-emerald-300 font-mono bg-black/40 p-4 rounded-lg overflow-x-auto border border-emerald-500/5 leading-normal">
{`function Dijkstra(Graph, Source, Target):
  dist[v] = Infinity for all v
  prev[v] = Null
  dist[Source] = 0

  PQ.insert(Source, 0)
  while PQ is not empty:
    u = PQ.extractMin()
    visited.add(u)
    if u === Target: break

    for each neighbor v of u:
      alt = dist[u] + weight(u, v)
      if alt < dist[v]:
        dist[v] = alt
        prev[v] = u
        PQ.decreaseKey(v, alt)

  return pathRec(prev, Target)`}
          </pre>
        </div>
      </div>

      {/* Interactive Step Visualizer */}
      <div className="max-w-4xl mx-auto glass-panel p-6 rounded-xl border border-emerald-500/10 flex flex-col gap-5 mb-8">
        <div>
          <h3 className="text-md font-bold text-white tracking-wider">CORE DIJKSTRA PHASES</h3>
          <p className="text-[11px] text-muted-foreground">Click the tabs below to trace the mathematical properties used in the visual map animation:</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-emerald-500/10">
          {stepsExplanation.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`flex-1 py-3 text-xs font-bold transition-all border-b-2 text-center uppercase tracking-wider ${
                activeStep === idx 
                  ? 'text-primary border-primary bg-primary/5' 
                  : 'text-muted-foreground border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              Phase {idx + 1}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="bg-black/30 p-5 rounded-lg border border-emerald-500/5 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: stepsExplanation[activeStep].color }} />
            <h4 className="text-sm font-bold text-white uppercase tracking-wide">{stepsExplanation[activeStep].title}</h4>
          </div>
          <div className="p-3 bg-black/50 rounded font-mono text-xs text-primary border border-emerald-500/10">
            {stepsExplanation[activeStep].math}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {stepsExplanation[activeStep].desc}
          </p>
        </div>
      </div>

      {/* Legend Mapping */}
      <div className="max-w-4xl mx-auto glass-panel p-6 rounded-xl border border-emerald-500/10 flex flex-col gap-4">
        <h3 className="text-md font-bold text-white tracking-wider">MAP COLOR CODE REPRESENTATION</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-3 bg-black/20 rounded-lg border border-emerald-500/5">
            <span className="w-3 h-3 rounded-full shrink-0 bg-[#ff2060]" />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-white uppercase">Start Point</span>
              <span className="text-[9px] text-muted-foreground">Source node location</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-black/20 rounded-lg border border-emerald-500/5">
            <span className="w-3 h-3 rounded-full shrink-0 bg-[#fb923c]" />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-white uppercase">Destination</span>
              <span className="text-[9px] text-muted-foreground">Target location</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-black/20 rounded-lg border border-emerald-500/5">
            <span className="w-3 h-3 rounded-full shrink-0 bg-[#a78bfa]" />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-white uppercase">Visited Node</span>
              <span className="text-[9px] text-muted-foreground">Extracted from priority queue</span>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-black/20 rounded-lg border border-emerald-500/5">
            <span className="w-3 h-3 rounded-full shrink-0 bg-[#00ff88]" />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-white uppercase">Shortest Path</span>
              <span className="text-[9px] text-muted-foreground">Relaxed minimum cost route</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
