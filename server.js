require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = require('socket.io')(server, { cors: { origin: '*' } });

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// serve static frontend
app.use('/', express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/users', require('./src/routes/users'));
app.use('/api/projects', require('./src/routes/projects'));
app.use('/api/tasks', require('./src/routes/tasks'));
app.use('/api/comments', require('./src/routes/comments'));

// simple socket.io for real-time updates and notifications
io.on('connection', socket => {
  console.log('socket connected', socket.id);
  socket.on('joinProject', projectId => socket.join('project:' + projectId));
  socket.on('leaveProject', projectId => socket.leave('project:' + projectId));
  socket.on('taskUpdated', data => {
    // broadcast to project room
    io.to('project:' + data.projectId).emit('taskUpdated', data);
  });
});

app.post('/api/notify', (req, res) => {
  // simple endpoint to broadcast notifications (for demo)
  const { projectId, message } = req.body;
  io.to('project:' + projectId).emit('notification', { message });
  res.json({ ok: true });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
