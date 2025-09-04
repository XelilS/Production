import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server as SocketIO } from 'socket.io';
import bodyParser from 'body-parser'; 

dotenv.config();

const app = express();
const server = createServer(app);         
const io = new SocketIO(server);         
const port = 3000;

app.use(express.static('public'));
app.use(bodyParser.json()); 

// webhook route 
app.post('/webhook', (req, res) => {
  const gitlabSecret = req.headers['x-gitlab-token'];

  if (gitlabSecret !== process.env.WEBHOOK_SECRET) {
    console.warn('⚠️ Webhook rejected: invalid secret');
    return res.status(403).send('Forbidden');
  }

  console.log('📩 Verified webhook from GitLab:', req.body);

  io.emit('issue_update', req.body);
  res.status(200).send('OK');
});

app.get('/issues', async (req, res) => {
  try {
    const response = await axios.get(`https://gitlab.lnu.se/api/v4/projects/${process.env.GITLAB_PROJECT_ID}/issues`, {
      headers: {
        Authorization: `Bearer ${process.env.GITLAB_TOKEN}`
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching issues:', error.message);
    res.status(500).json({ error: 'Failed to fetch issues' });
  }
});

// When a client connects through WebSocket
io.on('connection', (socket) => {
  console.log('🟢 A client connected');

  socket.emit('hello', 'WebSocket is working!');

  socket.on('disconnect', () => {
    console.log('🔴 A client disconnected');
  });
});

server.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
