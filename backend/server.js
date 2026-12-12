// backend/server.js - the Express server for the Forge Gym project
// Owner: Member 1: the app, the parsers, cors, the static front end, GET /api/health,
// the JSON 404 for unknown /api paths, the single error handler, and connecting to Mongo
// before the server listens. Member 3 adds the five class routes in the banner below.
// Member 4 adds the two booking routes in the second banner.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// The pages are served by Express, so the site opens at http://localhost:3000
// instead of being opened as files.
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Health check: 200 when Mongo is connected, 500 when it is not.
app.get('/api/health', (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(500).json({ ok: false, db: 'disconnected' });
  }
  res.json({ ok: true, db: 'connected' });
});

// ---------------------------------------------------------------------------
// Member 3: the five class routes go in this block.
//   GET    /api/classes        ?category= &level= &day= &q= &sort=
//   GET    /api/classes/:id
//   POST   /api/classes
//   PUT    /api/classes/:id
//   DELETE /api/classes/:id
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Member 4: the two booking routes go in this block.
//   GET  /api/bookings
//   POST /api/bookings
// ---------------------------------------------------------------------------

// Any other /api path answers JSON, never an HTML page.
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.originalUrl });
});

// One error handler, last. A rejected promise reaches it and answers JSON 500
// instead of crashing the server.
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/forge_gym';

// Connect to Mongo before listening, so the first request never meets a dead database.
try {
  await mongoose.connect(MONGO_URI);
  console.log('MongoDB connected:', MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('Could not start the server:', error.message);
  process.exit(1);
}
