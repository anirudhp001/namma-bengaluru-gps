import { NODES, EDGES, buildAdjacencyList, GraphNode } from '../data/graph';
import { dijkstra } from './dijkstra';

export interface VisStep {
  stepIndex: number;
  node: string;
  distFromSrc: number;
  distSnapshot: Record<string, number>;
}

export interface RouteResult {
  found: boolean;
  path: string[];
  totalDistanceKm: number;
  totalTimeMin: number;
  steps: VisStep[];
  legs: Array<{
    from: string;
    to: string;
    roadName: string;
    distance: number;
    travelTime: number;
  }>;
  allDistances: Record<string, number>;
}

export function solveDijkstra(src: string, dst: string, trafficMode: string = 'clear'): RouteResult {
  const adjacency = buildAdjacencyList(trafficMode);
  
  const result = dijkstra(adjacency, src, dst);
  if (!result) {
    return {
      found: false,
      path: [],
      totalDistanceKm: 0,
      totalTimeMin: 0,
      steps: [],
      legs: [],
      allDistances: {}
    };
  }

  const dist = new Map<string, number>();
  const visited = new Set<string>();
  const pq: Array<{ d: number; node: string }> = [{ d: 0, node: src }];
  const steps: VisStep[] = [];

  for (const node of adjacency.keys()) {
    dist.set(node, Infinity);
  }
  dist.set(src, 0);

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const curr = pq.shift()!;
    const u = curr.node;
    if (visited.has(u)) continue;
    visited.add(u);

    const distObj: Record<string, number> = {};
    dist.forEach((v, k) => {
      distObj[k] = v;
    });

    steps.push({
      stepIndex: steps.length + 1,
      node: u,
      distFromSrc: curr.d,
      distSnapshot: distObj
    });

    if (u === dst) break;

    const neighbors = adjacency.get(u) ?? [];
    for (const neighbor of neighbors) {
      if (visited.has(neighbor.to)) continue;
      const newDist = dist.get(u)! + neighbor.distance;
      if (newDist < (dist.get(neighbor.to) ?? Infinity)) {
        dist.set(neighbor.to, newDist);
        pq.push({ d: newDist, node: neighbor.to });
      }
    }
  }

  const finalDistances: Record<string, number> = {};
  dist.forEach((v, k) => {
    finalDistances[k] = v;
  });

  return {
    found: true,
    path: result.path,
    totalDistanceKm: result.totalDistance,
    totalTimeMin: result.totalTime,
    steps,
    legs: result.steps,
    allDistances: finalDistances
  };
}

export function solveBFS(src: string, dst: string): RouteResult {
  const adjacency = buildAdjacencyList('clear');
  const visited = new Set<string>([src]);
  const prev: Record<string, string | null> = {};
  const steps: VisStep[] = [];
  const queue: string[] = [src];

  for (const node of adjacency.keys()) {
    prev[node] = null;
  }

  let stepIdx = 0;
  while (queue.length > 0) {
    const u = queue.shift()!;
    stepIdx++;
    steps.push({
      stepIndex: stepIdx,
      node: u,
      distFromSrc: stepIdx,
      distSnapshot: {}
    });

    if (u === dst) break;

    const neighbors = adjacency.get(u) ?? [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor.to)) {
        visited.add(neighbor.to);
        prev[neighbor.to] = u;
        queue.push(neighbor.to);
      }
    }
  }

  const path: string[] = [];
  let cur: string | null = dst;
  while (cur !== null) {
    path.unshift(cur);
    cur = prev[cur];
  }
  const found = path[0] === src;

  if (!found) {
    return {
      found: false,
      path: [],
      totalDistanceKm: 0,
      totalTimeMin: 0,
      steps: [],
      legs: [],
      allDistances: {}
    };
  }

  const legs = [];
  let totalDistance = 0;
  let totalTime = 0;

  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i];
    const to = path[i + 1];
    const neighbors = adjacency.get(from) ?? [];
    const edge = neighbors.find(n => n.to === to);
    if (edge) {
      legs.push({
        from,
        to,
        roadName: edge.roadName,
        distance: edge.distance,
        travelTime: edge.travelTime
      });
      totalDistance += edge.distance;
      totalTime += edge.travelTime;
    }
  }

  return {
    found: true,
    path,
    totalDistanceKm: Math.round(totalDistance * 10) / 10,
    totalTimeMin: Math.round(totalTime),
    steps,
    legs,
    allDistances: {}
  };
}
