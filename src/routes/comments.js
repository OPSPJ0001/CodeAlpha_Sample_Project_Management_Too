const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, (req, res) => {
  const { taskId, content } = req.body;
  if (!taskId || !content) return res.status(400).json({ error: 'Missing fields' });
  const info = db.prepare('INSERT INTO comments (task_id, user_id, content) VALUES (?, ?, ?)').run(taskId, req.user.id, content);
  const comment = db.prepare('SELECT c.*, u.name FROM comments c JOIN users u ON c.user_id = u.id WHERE c.id = ?').get(info.lastInsertRowid);
  res.json(comment);
});

router.get('/task/:taskId', (req, res) => {
  const comments = db.prepare('SELECT c.*, u.name FROM comments c JOIN users u ON c.user_id = u.id WHERE c.task_id = ? ORDER BY c.id ASC').all(req.params.taskId);
  res.json(comments);
});

module.exports = router;
