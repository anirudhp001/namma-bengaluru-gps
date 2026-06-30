/**
 * index.js — Express Application Entry Point
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const graphRouter = require('./routes/graph');
const authRouter = require('./routes/auth');
const userRouter = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 3001;

// ── Security & Utility Middleware ──
app.use(helmet());
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(morgan('dev'));
app.use(express.json());

// ── Health Check ──
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Namma Bengaluru GPS API', version: '1.0.0', timestamp: new Date().toISOString() });
});

// ── Routes ──
app.use('/api', graphRouter);
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

// ── 404 Handler ──
app.use((req, res) => {
  res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.path}` });
});

// ── Global Error Handler ──
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({ success: false, error: 'Internal server error.', details: process.env.NODE_ENV === 'development' ? err.message : undefined });
});

// ── Start ──
app.listen(PORT, () => {
  console.log(`\n🗺  Namma Bengaluru GPS API`);
  console.log(`   ➜ Running on http://localhost:${PORT}`);
  console.log(`   ➜ Health: http://localhost:${PORT}/api/health`);
  console.log(`   ➜ Nodes:  http://localhost:${PORT}/api/nodes`);
  console.log(`   ➜ Auth:   http://localhost:${PORT}/api/auth/login`);
  console.log(`   ➜ History: http://localhost:${PORT}/api/user/:userId/history`);
  console.log(`   ➜ Route:  POST http://localhost:${PORT}/api/route\n`);
});

module.exports = app;
