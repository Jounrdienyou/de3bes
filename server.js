const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const users = { student: '1234' };
const rooms = [
  { id: 'srv-1', name: 'Grade 8 - Bio & Chem Room', subject: 'Science' },
  { id: 'srv-2', name: 'Math Final Room B', subject: 'Math' },
  { id: 'srv-3', name: 'Arabic & Social Squad', subject: 'Arabic Social' }
];
const messagesByRoom = {
  'srv-1': [{ id: 1, sender: 'System', text: 'Entered Grade 8 - Bio & Chem Room', sys: true }],
  'srv-2': [{ id: 1, sender: 'System', text: 'Entered Math Final Room B', sys: true }],
  'srv-3': [{ id: 1, sender: 'System', text: 'Entered Arabic & Social Squad', sys: true }]
};
let nextMsgId = 100;

app.post('/api/signup', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Missing fields' });
  if (users[username]) return res.status(409).json({ error: 'User exists' });
  users[username] = String(password);
  res.json({ ok: true, username });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (users[username] && users[username] === String(password)) {
    return res.json({ ok: true, username });
  }
  res.status(401).json({ error: 'Invalid login' });
});

app.get('/api/rooms', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const list = q
    ? rooms.filter(r => r.name.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q))
    : rooms;
  res.json({ rooms: list });
});

app.post('/api/rooms', (req, res) => {
  const name = String(req.body.name || '').trim();
  const subject = String(req.body.subject || 'Science').trim();
  if (!name) return res.status(400).json({ error: 'Room name required' });
  const room = { id: 'srv-' + Date.now(), name, subject };
  rooms.unshift(room);
  messagesByRoom[room.id] = [
    { id: nextMsgId++, sender: 'System', text: `Entered ${name}`, sys: true }
  ];
  res.json({ room });
});

app.get('/api/messages', (req, res) => {
  const roomId = String(req.query.roomId || '');
  const after = Number(req.query.after || 0);
  const list = messagesByRoom[roomId] || [];
  const filtered = after ? list.filter(m => m.id > after) : list;
  res.json({ messages: filtered, allCount: list.length });
});

app.post('/api/messages', (req, res) => {
  const { roomId, sender, text } = req.body || {};
  const clean = String(text || '').trim();
  if (!roomId || !clean) return res.status(400).json({ error: 'Missing roomId or text' });
  if (!messagesByRoom[roomId]) messagesByRoom[roomId] = [];
  const msg = {
    id: nextMsgId++,
    sender: String(sender || 'Student'),
    text: clean
  };
  messagesByRoom[roomId].push(msg);
  res.json({ message: msg });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => console.log(`HTTP server running on :${PORT}`));
