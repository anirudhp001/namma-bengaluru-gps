const express = require('express');
const router = express.Router();
const { readDb, writeDb } = require('../data/db');

// GET /api/user/:userId/history — Fetch history for user
router.get('/:userId/history', (req, res) => {
  const { userId } = req.params;

  const db = readDb();
  // Filter user records, sort newest first
  const userHistory = db.history
    .filter(record => record.userId === userId)
    .sort((a, b) => new Date(b.searchedAt) - new Date(a.searchedAt));

  res.json({
    success: true,
    count: userHistory.length,
    history: userHistory
  });
});

// DELETE /api/user/:userId/history — Clear history for user
router.delete('/:userId/history', (req, res) => {
  const { userId } = req.params;

  const db = readDb();
  // Filter out the user's history records
  db.history = db.history.filter(record => record.userId !== userId);
  writeDb(db);

  res.json({
    success: true,
    message: 'Navigation search history cleared successfully.'
  });
});

module.exports = router;
