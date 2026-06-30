import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { NODES, buildAdjacencyList } from './data/graph';
import { solveDijkstra, solveBFS } from './lib/solver';
import { readDb, writeDb, User, HistoryRecord } from './data/db';
import { getGrokRouteGuide } from './lib/grok';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(express.json());

// Helper to generate mock tokens
function generateToken(userId: string): string {
  return `mock-jwt-token-for-user-${userId}-${Date.now().toString(36)}`;
}

// ── Health Check ──
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'Namma Bengaluru GPS API (TypeScript)',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
});

// ── Nodes Endpoint ──
app.get('/api/nodes', (req: Request, res: Response) => {
  res.json({
    success: true,
    count: Object.keys(NODES).length,
    nodes: NODES
  });
});

// ── Route Search Endpoint ──
app.post('/api/route', (req: Request, res: Response) => {
  const { source, destination, userId, algorithm = 'dijkstra', trafficMode = 'clear' } = req.body;

  if (!source || !destination) {
    return res.status(400).json({ success: false, error: 'Both "source" and "destination" are required.' });
  }
  if (!NODES[source as keyof typeof NODES]) {
    return res.status(400).json({ success: false, error: `Unknown source: "${source}"` });
  }
  if (!NODES[destination as keyof typeof NODES]) {
    return res.status(400).json({ success: false, error: `Unknown destination: "${destination}"` });
  }
  if (source === destination) {
    return res.status(400).json({ success: false, error: 'Source and destination must differ.' });
  }

  const result = algorithm === 'bfs'
    ? solveBFS(source, destination)
    : solveDijkstra(source, destination, trafficMode);

  if (userId && result.found) {
    try {
      const db = readDb();
      db.history.push({
        id: `rec_${Date.now().toString(36)}`,
        userId,
        source,
        destination,
        distanceKm: result.totalDistanceKm,
        stopCount: result.path.length,
        algorithm,
        trafficMode,
        searchedAt: new Date().toISOString()
      });
      writeDb(db);
    } catch (err: any) {
      console.error('History save failed:', err.message);
    }
  }

  res.json({
    success: true,
    source,
    destination,
    found: result.found,
    path: result.path,
    totalDistanceKm: result.totalDistanceKm,
    totalTimeMin: result.totalTimeMin,
    stepCount: result.steps.length,
    steps: result.steps,
    legs: result.legs,
    allDistances: result.allDistances,
    algorithm,
    trafficMode
  });
});

// ── Route Comparison Endpoint ──
app.post('/api/compare', (req: Request, res: Response) => {
  const { source, destination, trafficMode = 'clear' } = req.body;

  if (!source || !destination) {
    return res.status(400).json({ success: false, error: 'Both "source" and "destination" are required.' });
  }
  if (!NODES[source as keyof typeof NODES] || !NODES[destination as keyof typeof NODES]) {
    return res.status(400).json({ success: false, error: 'Invalid source or destination.' });
  }
  if (source === destination) {
    return res.status(400).json({ success: false, error: 'Source and destination must differ.' });
  }

  const dijkstraResult = solveDijkstra(source, destination, trafficMode);
  const bfsResult = solveBFS(source, destination);

  res.json({
    success: true,
    source,
    destination,
    trafficMode,
    dijkstra: {
      found: dijkstraResult.found,
      path: dijkstraResult.path,
      totalDistanceKm: dijkstraResult.totalDistanceKm,
      totalTimeMin: dijkstraResult.totalTimeMin,
      steps: dijkstraResult.steps.length,
      legs: dijkstraResult.legs
    },
    bfs: {
      found: bfsResult.found,
      path: bfsResult.path,
      totalDistanceKm: bfsResult.totalDistanceKm,
      totalTimeMin: bfsResult.totalTimeMin,
      steps: bfsResult.steps.length,
      legs: bfsResult.legs
    }
  });
});

// ── Grok AI Guide Endpoint ──
app.post('/api/grok-guide', async (req: Request, res: Response) => {
  const { source, destination, distanceKm, travelTimeMin, trafficMode = 'clear', algorithm = 'dijkstra', path } = req.body;

  if (!source || !destination || !path || !Array.isArray(path)) {
    return res.status(400).json({ success: false, error: 'Parameters "source", "destination", and "path" (array) are required.' });
  }

  try {
    const guideMarkdown = await getGrokRouteGuide({
      source,
      destination,
      distanceKm: Number(distanceKm) || 0,
      travelTimeMin: Number(travelTimeMin) || 0,
      trafficMode,
      algorithm,
      path
    });

    res.json({
      success: true,
      guide: guideMarkdown
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate AI guide.',
      details: err.message
    });
  }
});

// ── Auth: Signup ──
app.post('/api/auth/signup', (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: 'All fields (name, email, password) are required.' });
  }

  const db = readDb();
  const emailLower = email.toLowerCase().trim();

  const existingUser = db.users.find(u => u.email.toLowerCase() === emailLower);
  if (existingUser) {
    return res.status(400).json({ success: false, error: 'An account with this email already exists.' });
  }

  const newUser: User = {
    id: `usr_${Date.now().toString(36)}`,
    name: name.trim(),
    email: emailLower,
    password: password,
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  writeDb(db);

  const token = generateToken(newUser.id);

  res.status(201).json({
    success: true,
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
    token
  });
});

// ── Auth: Login ──
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }

  const db = readDb();
  const emailLower = email.toLowerCase().trim();

  const user = db.users.find(u => u.email.toLowerCase() === emailLower && u.password === password);
  if (!user) {
    return res.status(401).json({ success: false, error: 'Invalid email or password.' });
  }

  const token = generateToken(user.id);

  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email },
    token
  });
});

// ── Auth: Get current session (me) ──
app.get('/api/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Unauthorized. No session token provided.' });
  }

  const token = authHeader.split(' ')[1];
  const match = token.match(/mock-jwt-token-for-user-(usr_[a-z0-9]+)-/);
  if (!match) {
    return res.status(401).json({ success: false, error: 'Invalid authentication token.' });
  }

  const userId = match[1];
  const db = readDb();
  const user = db.users.find(u => u.id === userId);

  if (!user) {
    return res.status(401).json({ success: false, error: 'User session expired or not found.' });
  }

  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// ── User History: Fetch ──
app.get('/api/user/:userId/history', (req: Request, res: Response) => {
  const { userId } = req.params;

  const db = readDb();
  const userHistory = db.history
    .filter(record => record.userId === userId)
    .sort((a, b) => new Date(b.searchedAt).getTime() - new Date(a.searchedAt).getTime());

  res.json({
    success: true,
    count: userHistory.length,
    history: userHistory
  });
});

// ── User History: Clear ──
app.delete('/api/user/:userId/history', (req: Request, res: Response) => {
  const { userId } = req.params;

  const db = readDb();
  db.history = db.history.filter(record => record.userId !== userId);
  writeDb(db);

  res.json({
    success: true,
    message: 'Navigation search history cleared successfully.'
  });
});

// ── 404 Route Fallback ──
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.path}` });
});

// ── Global Error Handler ──
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({
    success: false,
    error: 'Internal server error.',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n🗺  Namma Bengaluru GPS API (TypeScript Rebuild)`);
  console.log(`   ➜ Running on http://localhost:${PORT}`);
  console.log(`   ➜ Health: http://localhost:${PORT}/api/health`);
  console.log(`   ➜ Nodes:  http://localhost:${PORT}/api/nodes`);
});
