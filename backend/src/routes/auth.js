const express = require('express');
const router = express.Router();
const { readDb, writeDb } = require('../data/db');

// Simple helper to generate mock tokens
function generateToken(userId) {
  return `mock-jwt-token-for-user-${userId}-${Date.now().toString(36)}`;
}

// POST /api/auth/signup — Register user
router.post('/signup', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: 'All fields (name, email, password) are required.' });
  }

  const db = readDb();
  const emailLower = email.toLowerCase().trim();

  // Check email collision
  const existingUser = db.users.find(u => u.email.toLowerCase() === emailLower);
  if (existingUser) {
    return res.status(400).json({ success: false, error: 'An account with this email already exists.' });
  }

  // Create user
  const newUser = {
    id: `usr_${Date.now().toString(36)}`,
    name: name.trim(),
    email: emailLower,
    password: password, // For mock DB we store plain text or simple encoding (fine for academic project demo)
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  writeDb(db);

  const token = generateToken(newUser.id);

  // Return user without password
  res.status(201).json({
    success: true,
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
    token
  });
});

// POST /api/auth/login — Authenticate user
router.post('/login', (req, res) => {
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

// GET /api/auth/me — Check current user session from Authorization header
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Unauthorized. No session token provided.' });
  }

  const token = authHeader.split(' ')[1];
  // extract user ID from mock token "mock-jwt-token-for-user-usr_xyz-timestamp"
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

module.exports = router;
