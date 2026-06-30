/**
 * dijkstra.js — Dijkstra + BFS pathfinding services with traffic support
 */

const { NODES, EDGES } = require('../data/graph');

const TRAFFIC_MULTIPLIERS = { clear: 1.0, moderate: 1.5, jammed: 3.0 };

function buildAdjacencyList(trafficMode = 'clear') {
  const mult = TRAFFIC_MULTIPLIERS[trafficMode] ?? 1.0;
  const graph = {};
  for (const key in NODES) graph[key] = [];
  for (const [a, b, w] of EDGES) {
    const ew = parseFloat((w * mult).toFixed(2));
    graph[a].push({ to: b, weight: ew, base: w });
    graph[b].push({ to: a, weight: ew, base: w });
  }
  return graph;
}

function runDijkstra(src, dst, trafficMode = 'clear') {
  const graph = buildAdjacencyList(trafficMode);
  const nodeNames = Object.keys(NODES);

  const dist = {};
  const prev = {};
  for (const n of nodeNames) { dist[n] = Infinity; prev[n] = null; }
  dist[src] = 0;

  const visited = new Set();
  const pq = [{ d: 0, node: src }];
  const steps = [];

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const { d, node: u } = pq.shift();
    if (visited.has(u)) continue;
    visited.add(u);

    steps.push({ stepIndex: steps.length + 1, node: u, distFromSrc: d, distSnapshot: { ...dist } });

    if (u === dst) break;

    for (const { to, weight } of graph[u]) {
      if (visited.has(to)) continue;
      const newDist = dist[u] + weight;
      if (newDist < dist[to]) {
        dist[to] = newDist;
        prev[to] = u;
        pq.push({ d: newDist, node: to });
      }
    }
  }

  const path = [];
  let cur = dst;
  while (cur !== null) { path.unshift(cur); cur = prev[cur]; }
  const found = path[0] === src && dist[dst] !== Infinity;

  return { found, path: found ? path : [], total: found ? parseFloat(dist[dst].toFixed(2)) : null, steps, allDistances: dist };
}

function runBFS(src, dst) {
  const graph = buildAdjacencyList('clear'); // BFS ignores weights
  const nodeNames = Object.keys(NODES);

  const visited = new Set([src]);
  const prev = {};
  for (const n of nodeNames) prev[n] = null;

  const queue = [src];
  const steps = [];
  let stepIdx = 0;

  while (queue.length > 0) {
    const u = queue.shift();
    stepIdx++;
    steps.push({ stepIndex: stepIdx, node: u, distFromSrc: stepIdx, distSnapshot: {} });

    if (u === dst) break;

    for (const { to } of graph[u]) {
      if (!visited.has(to)) {
        visited.add(to);
        prev[to] = u;
        queue.push(to);
      }
    }
  }

  const path = [];
  let cur = dst;
  while (cur !== null) { path.unshift(cur); cur = prev[cur]; }
  const found = path[0] === src;

  // Calculate actual distance along BFS path
  let totalDist = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const edge = EDGES.find(([a, b]) => (a === path[i] && b === path[i+1]) || (b === path[i] && a === path[i+1]));
    if (edge) totalDist += edge[2];
  }

  return { found, path: found ? path : [], total: found ? totalDist : null, steps, allDistances: {} };
}

module.exports = { runDijkstra, runBFS, buildAdjacencyList };
