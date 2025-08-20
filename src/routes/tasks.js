const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, (req, res) => {
  const { projectId, title, description, assigneeId, position } = req.body;
  if (!projectId || !title) return res.status(400).json({ error: 'Missing fields' });
  const info = db.prepare('INSERT INTO tasks (project_id, title, description, assignee_id, position) VALUES (?, ?, ?, ?, ?)')
    .run(projectId, title, description || '', assigneeId || null, position || 0);
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(info.lastInsertRowid);
  res.json(task);
});

router.put('/:id', auth, (req, res) => {
  const id = req.params.id;
  const { title, description, status, assignee_id, position } = req.body;
  db.prepare('UPDATE tasks SET title = COALESCE(?, title), description = COALESCE(?, description), status = COALESCE(?, status), assignee_id = COALESCE(?, assignee_id), position = COALESCE(?, position) WHERE id = ?')
    .run(title, description, status, assignee_id, position, id);
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  res.json(task);
});

router.delete('/:id', auth, (req, res) => {
  const id = req.params.id;
  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  res.json({ ok: true });
});

module.exports = router;
