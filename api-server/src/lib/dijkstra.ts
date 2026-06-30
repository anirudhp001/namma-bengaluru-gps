interface GraphNode {
  to: string;
  distance: number;
  travelTime: number;
  roadName: string;
}

export interface DijkstraResult {
  path: string[];
  totalDistance: number;
  totalTime: number;
  steps: Array<{
    from: string;
    to: string;
    roadName: string;
    distance: number;
    travelTime: number;
  }>;
}

class MinHeap {
  private heap: Array<{ node: string; cost: number }> = [];

  push(node: string, cost: number): void {
    this.heap.push({ node, cost });
    this.bubbleUp(this.heap.length - 1);
  }

  pop(): { node: string; cost: number } | undefined {
    if (this.heap.length === 0) return undefined;
    const min = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.sinkDown(0);
    }
    return min;
  }

  get size(): number {
    return this.heap.length;
  }

  private bubbleUp(idx: number): void {
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (this.heap[parent].cost <= this.heap[idx].cost) break;
      [this.heap[parent], this.heap[idx]] = [this.heap[idx], this.heap[parent]];
      idx = parent;
    }
  }

  private sinkDown(idx: number): void {
    const n = this.heap.length;
    while (true) {
      let smallest = idx;
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;
      if (left < n && this.heap[left].cost < this.heap[smallest].cost) smallest = left;
      if (right < n && this.heap[right].cost < this.heap[smallest].cost) smallest = right;
      if (smallest === idx) break;
      [this.heap[smallest], this.heap[idx]] = [this.heap[idx], this.heap[smallest]];
      idx = smallest;
    }
  }
}

export function dijkstra(
  adjacency: Map<string, GraphNode[]>,
  source: string,
  target: string
): DijkstraResult | null {
  const dist = new Map<string, number>();
  const prev = new Map<string, string | null>();
  const prevEdge = new Map<string, { roadName: string; distance: number; travelTime: number }>();
  const visited = new Set<string>();

  for (const node of adjacency.keys()) {
    dist.set(node, Infinity);
    prev.set(node, null);
  }
  dist.set(source, 0);

  const heap = new MinHeap();
  heap.push(source, 0);

  while (heap.size > 0) {
    const current = heap.pop()!;
    if (visited.has(current.node)) continue;
    visited.add(current.node);

    if (current.node === target) break;

    const neighbors = adjacency.get(current.node) ?? [];
    for (const neighbor of neighbors) {
      if (visited.has(neighbor.to)) continue;
      const newDist = dist.get(current.node)! + neighbor.distance;
      if (newDist < (dist.get(neighbor.to) ?? Infinity)) {
        dist.set(neighbor.to, newDist);
        prev.set(neighbor.to, current.node);
        prevEdge.set(neighbor.to, {
          roadName: neighbor.roadName,
          distance: neighbor.distance,
          travelTime: neighbor.travelTime,
        });
        heap.push(neighbor.to, newDist);
      }
    }
  }

  if (dist.get(target) === Infinity) return null;

  const path: string[] = [];
  let current: string | null = target;
  while (current !== null) {
    path.unshift(current);
    current = prev.get(current) ?? null;
  }

  if (path[0] !== source) return null;

  const steps = [];
  let totalDistance = 0;
  let totalTime = 0;

  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i];
    const to = path[i + 1];
    const edge = prevEdge.get(to)!;
    steps.push({
      from,
      to,
      roadName: edge.roadName,
      distance: edge.distance,
      travelTime: edge.travelTime,
    });
    totalDistance += edge.distance;
    totalTime += edge.travelTime;
  }

  return {
    path,
    totalDistance: Math.round(totalDistance * 10) / 10,
    totalTime: Math.round(totalTime),
    steps,
  };
}
