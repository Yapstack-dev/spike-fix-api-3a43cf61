const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const people = [];
let nextId = 1;

app.get('/', (req, res) => {
  res.json({
    service: 'spike-fix-api',
    description: 'In-memory API for people',
    endpoints: [
      { method: 'GET', path: '/' },
      { method: 'GET', path: '/health' },
      { method: 'POST', path: '/people' },
      { method: 'GET', path: '/people' }
    ]
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true });
});

app.post('/people', (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Body must be a JSON object' });
  }
  const { name, age } = body;
  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'name must be a non-empty string' });
  }
  if (typeof age !== 'number' || !Number.isFinite(age) || age < 0) {
    return res.status(400).json({ error: 'age must be a non-negative number' });
  }
  const person = { id: nextId++, name: name.trim(), age };
  people.push(person);
  res.status(201).json(person);
});

app.get('/people', (req, res) => {
  res.json({ count: people.length, people });
});

app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  res.status(500).json({ error: 'Internal server error' });
});

const port = parseInt(process.env.PORT, 10) || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log('spike-fix-api listening on ' + port);
});
