import { useState } from 'react';

export default function DijkstraGuide() {
  const [activeStep, setActiveStep] = useState(0);

  const stepsExplanation = [
    {
      title: '1. Initialization',
      math: 'dist[s] = 0, \\quad dist[v] = \\infty \\; \\forall \\; v \\neq s',
      desc: 'Set the distance to the source node (FROM locality) to 0, and the distance to all other 19 Bangalore localities to Infinity. Populate a priority queue containing the source node with key 0.',
      color: '#c0392b' // Source Red
    },
    {
      title: '2. Extract Minimum Node',
      math: 'u = \\text{extractMin}(PQ)',
      desc: 'Retrieve the unvisited node u with the smallest tentative distance value. In the navigator UI, this is where the node lights up Purple as we mark u as "Visited" and examine its surrounding paths.',
      color: '#7d3c98' // Visited Purple
    },
    {
      title: '3. Neighborhood Relaxation',
      math: '\\text{if } dist[u] + w(u, v) < dist[v] \\implies dist[v] = dist[u] + w(u, v)',
      desc: 'For each neighbor v connected directly to u by a road: calculate the alternative distance through u. If this path is shorter than the previously recorded distance, update (relax) dist[v] and save u as the predecessor of v.',
      color: '#e67e22' // Target/Neighbor Orange
    },
    {
      title: '4. Destination Reached & Backtrack',
      math: '\\text{path} = [s, \\dots, prev[prev[d]], prev[d], d]',
      desc: 'When the destination node (TO locality) is extracted, we terminate the loops. We trace backward from the destination using stored predecessors, drawing the final highlight-green route with accurate total distance calculations!',
      color: '#1e8449' // Shortest Path Green
    }
  ];

  return (
    <div className="guide-container">
      {/* Hero section */}
      <div className="guide-hero">
        <h2>📚 How Dijkstra's Algorithm Works</h2>
        <p>
          Dijkstra's Algorithm is the computational foundation of modern GPS navigation systems (like Google Maps). It computes the single-source shortest path on a weighted, non-negative graph. Below is an interactive map explanation showing exactly how Namma Bengaluru GPS processes your navigation queries.
        </p>
      </div>

      {/* Math / Mechanics breakdown grid */}
      <div className="guide-grid">
        <div className="guide-card conceptual">
          <h4>🗺 Graph Formulation of Bangalore</h4>
          <p>
            The navigator represents Bangalore localities as a <strong>graph</strong>:
          </p>
          <div className="concept-list">
            <div className="concept-item">
              <span className="concept-bullet">⚫</span>
              <div>
                <strong>Vertices/Nodes (Localities)</strong>: 20 key junctions (e.g. <em>Majestic</em>, <em>Koramangala</em>, <em>Whitefield</em>) plotted with relative coordinate scalars.
              </div>
            </div>
            <div className="concept-item">
              <span className="concept-bullet">➖</span>
              <div>
                <strong>Edges (Road networks)</strong>: 34 direct streets/highways connecting localities.
              </div>
            </div>
            <div className="concept-item">
              <span className="concept-bullet">🏷</span>
              <div>
                <strong>Weights (Distances)</strong>: Path weights correspond to actual physical kilometers (e.g., Majestic to Jayanagar is <strong>6 km</strong>).
              </div>
            </div>
          </div>
        </div>

        <div className="guide-card code-view">
          <h4>💻 Algorithm Core Pseudocode</h4>
          <pre className="pseudocode">
{`function Dijkstra(Graph, Source):
    // 1. Initialize distances
    for each vertex v in Graph:
        dist[v] = Infinity
        prev[v] = Null
    dist[Source] = 0
    
    // Add source to Priority Queue
    PQ.insert(Source, 0)
    
    while PQ is not empty:
        // 2. Visit closest node u
        u = PQ.extractMin()
        visited.add(u)
        
        // 3. Relax roads to neighbors
        for each neighbor v of u:
            alt = dist[u] + roadWeight(u, v)
            if alt < dist[v]:
                dist[v] = alt
                prev[v] = u
                PQ.decreaseKey(v, alt)
                
    // 4. Return shortest path & distance
    return dist, prev`}
          </pre>
        </div>
      </div>

      {/* Interactive Step Visualizer */}
      <div className="guide-card interactive-steps">
        <h4>⚡ Interactive Algorithm Phases</h4>
        <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '15px' }}>
          Click through the tabs below to see how these mathematical functions mirror the map visualization:
        </p>
        
        <div className="steps-tab-headers">
          {stepsExplanation.map((step, idx) => (
            <button
              key={idx}
              className={`step-tab-btn ${activeStep === idx ? 'active' : ''}`}
              onClick={() => setActiveStep(idx)}
              style={{ borderBottomColor: activeStep === idx ? step.color : 'transparent' }}
            >
              Step {idx + 1}
            </button>
          ))}
        </div>

        <div className="step-tab-content">
          <div className="content-badge" style={{ backgroundColor: stepsExplanation[activeStep].color }}>
            {stepsExplanation[activeStep].title}
          </div>
          <div className="math-block">
            <code>{stepsExplanation[activeStep].math}</code>
          </div>
          <p className="step-description">{stepsExplanation[activeStep].desc}</p>
        </div>
      </div>
      
      {/* UI Visual Indicators Legend */}
      <div className="guide-card ui-mapping">
        <h4>🎨 Map State Representation (UI/UX Mechanics)</h4>
        <div className="ui-mapping-grid">
          <div className="mapping-item">
            <span className="mapping-circle" style={{ backgroundColor: '#c0392b' }}></span>
            <div>
              <strong>Red Circle (Source)</strong>: Node where <code>dist[s] = 0</code>.
            </div>
          </div>
          <div className="mapping-item">
            <span className="mapping-circle" style={{ backgroundColor: '#e67e22' }}></span>
            <div>
              <strong>Orange Circle (Destination)</strong>: Target vertex we are routing to.
            </div>
          </div>
          <div className="mapping-item">
            <span className="mapping-circle" style={{ backgroundColor: '#7d3c98' }}></span>
            <div>
              <strong>Purple Circle (Visited)</strong>: Pulled out of Priority Queue; currently locked in.
            </div>
          </div>
          <div className="mapping-item">
            <span className="mapping-circle" style={{ backgroundColor: '#1e8449' }}></span>
            <div>
              <strong>Green Path (Optimal Route)</strong>: Backtracked road segments matching the minimum cost.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
