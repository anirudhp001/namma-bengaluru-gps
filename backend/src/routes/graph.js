/**
 * routes/graph.js — REST API routes including compare endpoint
 */
const express = require('express');
const router = express.Router();
const { NODES, EDGES } = require('../data/graph');
const { runDijkstra, runBFS } = require('../services/dijkstra');
const { readDb, writeDb } = require('../data/db');
const { getGrokRouteGuide } = require('../services/grok');

router.get('/nodes', (req, res) => {
  res.json({ success: true, count: Object.keys(NODES).length, nodes: NODES });
});

router.get('/edges', (req, res) => {
  res.json({ success: true, count: EDGES.length, edges: EDGES.map(([from, to, dist]) => ({ from, to, dist })) });
});

router.post('/route', (req, res) => {
  const { source, destination, userId, algorithm = 'dijkstra', trafficMode = 'clear' } = req.body;

  if (!source || !destination)
    return res.status(400).json({ success: false, error: 'Both "source" and "destination" are required.' });
  if (!NODES[source])
    return res.status(400).json({ success: false, error: `Unknown source: "${source}"` });
  if (!NODES[destination])
    return res.status(400).json({ success: false, error: `Unknown destination: "${destination}"` });
  if (source === destination)
    return res.status(400).json({ success: false, error: 'Source and destination must differ.' });

  const result = algorithm === 'bfs'
    ? runBFS(source, destination)
    : runDijkstra(source, destination, trafficMode);

  if (userId && result.found) {
    try {
      const db = readDb();
      db.history.push({
        id: `rec_${Date.now().toString(36)}`,
        userId, source, destination,
        distanceKm: result.total,
        stopCount: result.path.length,
        algorithm, trafficMode,
        searchedAt: new Date().toISOString()
      });
      writeDb(db);
    } catch (err) {
      console.error('History save failed:', err.message);
    }
  }

  res.json({
    success: true, source, destination,
    found: result.found, path: result.path,
    totalDistanceKm: result.total,
    stepCount: result.steps.length,
    steps: result.steps,
    allDistances: result.allDistances,
    algorithm, trafficMode
  });
});

// POST /api/compare — run Dijkstra + BFS simultaneously and return both
router.post('/compare', (req, res) => {
  const { source, destination, trafficMode = 'clear' } = req.body;

  if (!source || !destination)
    return res.status(400).json({ success: false, error: 'Both "source" and "destination" are required.' });
  if (!NODES[source] || !NODES[destination])
    return res.status(400).json({ success: false, error: 'Invalid source or destination.' });
  if (source === destination)
    return res.status(400).json({ success: false, error: 'Source and destination must differ.' });

  const dijkstra = runDijkstra(source, destination, trafficMode);
  const bfs      = runBFS(source, destination);

  // Build per-leg breakdown for Dijkstra path
  const buildLegs = (path) => {
    const legs = [];
    for (let i = 0; i < path.length - 1; i++) {
      const edge = EDGES.find(([a, b]) =>
        (a === path[i] && b === path[i+1]) || (b === path[i] && a === path[i+1])
      );
      legs.push({ from: path[i], to: path[i+1], dist: edge ? edge[2] : 0 });
    }
    return legs;
  };

  res.json({
    success: true, source, destination, trafficMode,
    dijkstra: {
      found: dijkstra.found, path: dijkstra.path,
      totalDistanceKm: dijkstra.total,
      steps: dijkstra.steps.length,
      legs: dijkstra.found ? buildLegs(dijkstra.path) : []
    },
    bfs: {
      found: bfs.found, path: bfs.path,
      totalDistanceKm: bfs.total,
      steps: bfs.steps.length,
      legs: bfs.found ? buildLegs(bfs.path) : []
    }
  });
});

// POST /api/grok-guide
router.post('/grok-guide', async (req, res) => {
  const { source, destination, distanceKm, travelTimeMin, trafficMode = 'clear', algorithm = 'dijkstra', path } = req.body;

  if (!source || !destination || !path || !Array.isArray(path)) {
    return res.status(400).json({ success: false, error: 'Parameters "source", "destination", and "path" (array) are required.' });
  }

  // Calculate dynamic travelTimeMin if not provided
  let computedTime = travelTimeMin;
  if (!computedTime) {
    const SPEED_KMH = { clear: 35, moderate: 20, jammed: 8 };
    computedTime = Math.round((distanceKm / (SPEED_KMH[trafficMode] || 35)) * 60);
  }

  try {
    const guideMarkdown = await getGrokRouteGuide({
      source,
      destination,
      distanceKm: Number(distanceKm) || 0,
      travelTimeMin: Number(computedTime) || 0,
      trafficMode,
      algorithm,
      path
    });

    res.json({
      success: true,
      guide: guideMarkdown
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate AI guide.',
      details: err.message
    });
  }
});

module.exports = router;
