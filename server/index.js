const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { readDb, writeDb } = require('./db');
const { z } = require('zod');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Categories
app.get('/api/categories', (req, res) => {
  const db = readDb();
  res.json(db.categories);
});

// Services
app.get('/api/services', (req, res) => {
  const db = readDb();
  const { category } = req.query;
  let result = db.services;
  if (category) {
    result = result.filter((s) => s.category === category);
  }
  res.json(result);
});

// Tasks CRUD (limited)
app.get('/api/tasks', (req, res) => {
  const db = readDb();
  res.json(db.tasks);
});

app.get('/api/tasks/:id', (req, res) => {
  const db = readDb();
  const task = db.tasks.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

app.post('/api/tasks', (req, res) => {
  const result = TaskCreateSchema.safeParse(req.body || {});
  if (!result.success) return res.status(400).json({ error: result.error.errors[0]?.message || 'Invalid payload' });
  const db = readDb();
  const { title, location, budget, details } = result.data;
  const task = { id: uuidv4(), title, location, budget, details, status: 'open', createdAt: new Date().toISOString() };
  db.tasks.push(task);
  writeDb(db);
  res.status(201).json(task);
});

app.put('/api/tasks/:id', (req, res) => {
  const db = readDb();
  const idx = db.tasks.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  const result = TaskUpdateSchema.safeParse(req.body || {});
  if (!result.success) return res.status(400).json({ error: result.error.errors[0]?.message || 'Invalid payload' });
  db.tasks[idx] = { ...db.tasks[idx], ...result.data, id: db.tasks[idx].id };
  writeDb(db);
  res.json(db.tasks[idx]);
});

app.listen(PORT, () => {
  console.log(`Help Lagbe backend running on http://localhost:${PORT}`);
});
// Schemas
const TaskCreateSchema = z.object({
  title: z.string().min(3, 'title must be at least 3 characters'),
  location: z.string().optional().default(''),
  budget: z.string().optional().default(''),
  details: z.string().optional().default(''),
});

const TaskUpdateSchema = z.object({
  title: z.string().min(3).optional(),
  location: z.string().optional(),
  budget: z.string().optional(),
  details: z.string().optional(),
  status: z.enum(['open', 'closed']).optional(),
});
