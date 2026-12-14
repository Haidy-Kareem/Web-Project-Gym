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
import Class, { CATEGORIES, LEVELS, DAYS } from './models/Class.js'; // Member 3
import Booking from './models/Booking.js'; // Member 4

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

// ===== CLASS ROUTES (Member 3) =====

// Only these body fields are copied into a class; anything else is ignored.
const CLASS_FIELDS = [
  'name', 'category', 'level', 'coach', 'day', 'startTime', 'durationMinutes',
  'price', 'capacity', 'room', 'description', 'image', 'isActive',
];

const fail = (res, status, error, field) =>
  res.status(status).json({ error, field });

const pickClass = (body = {}) =>
  Object.fromEntries(
    CLASS_FIELDS
      .filter((key) => body[key] !== undefined)
      .map((key) => [key, body[key]])
  );

// Returns the first failure as { error, field }, or null.
function validateClass(body) {
  const failure = new Class(body).validateSync();
  if (!failure) return null;

  const field = CLASS_FIELDS.find((key) => failure.errors[key]);

  return {
    error: failure.errors[field].message,
    field,
  };
}

// A rejected promise becomes a JSON 500 instead of a crash.
const asyncRoute = (handler) => async (req, res) => {
  try {
    await handler(req, res);
  } catch (error) {
    if (error.code === 11000) {
      return fail(res, 400, 'A class with this name already exists', 'name');
    }

    console.error(error);
    return fail(res, 500, 'Unexpected server error', null);
  }
};

// A malformed id is rejected before it reaches MongoDB.
function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return fail(res, 400, 'Invalid class id', 'id');
  }

  next();
}

const escapeRegex = (text) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const byDayThenTime = (a, b) =>
  DAYS.indexOf(a.day) - DAYS.indexOf(b.day) ||
  a.startTime.localeCompare(b.startTime) ||
  a.name.localeCompare(b.name);

// ?sort=price: cheapest first, and equal prices stay in week order.
const byPrice = (a, b) =>
  a.price - b.price || byDayThenTime(a, b);

app.get('/api/classes', asyncRoute(async (req, res) => {
  const filter = {};
  const allowed = {
    category: CATEGORIES,
    level: LEVELS,
    day: DAYS,
  };

  for (const [key, values] of Object.entries(allowed)) {
    const value = req.query[key];

    if (value === undefined || value === '') continue;

    if (!values.includes(value)) {
      return fail(
        res,
        400,
        `${key} must be one of: ${values.join(', ')}`,
        key
      );
    }

    filter[key] = value;
  }

  const { sort } = req.query;

  if (sort !== undefined && sort !== '' && sort !== 'price') {
    return fail(res, 400, 'sort must be: price', 'sort');
  }

  const { q } = req.query;

  if (q !== undefined && q !== '') {
    if (typeof q !== 'string') {
      return fail(res, 400, 'q must be a single text value', 'q');
    }

    const pattern = new RegExp(escapeRegex(q.trim()), 'i');

    filter.$or = [
      { name: pattern },
      { coach: pattern },
    ];
  }

  const classes = await Class.find(filter).lean();

  res.json(
    classes.sort(sort === 'price' ? byPrice : byDayThenTime)
  );
}));

app.get('/api/classes/:id', checkId, asyncRoute(async (req, res) => {
  const found = await Class.findById(req.params.id).lean();

  if (!found) {
    return fail(res, 404, 'Class not found', 'id');
  }

  res.json(found);
}));

app.post('/api/classes', asyncRoute(async (req, res) => {
  const data = pickClass(req.body);
  const problem = validateClass(data);

  if (problem) {
    return fail(res, 400, problem.error, problem.field);
  }

  const created = await Class.create(data);

  res.status(201).json(created);
}));

// PUT takes any subset of the fields.
app.put('/api/classes/:id', checkId, asyncRoute(async (req, res) => {
  const current = await Class.findById(req.params.id).lean();

  if (!current) {
    return fail(res, 404, 'Class not found', 'id');
  }

  const changes = pickClass(req.body);

  const problem = validateClass({
    ...pickClass(current),
    ...changes,
  });

  if (problem) {
    return fail(res, 400, problem.error, problem.field);
  }

  const updated = await Class.findByIdAndUpdate(
    req.params.id,
    changes,
    { new: true, runValidators: true }
  );

  if (!updated) {
    return fail(res, 404, 'Class not found', 'id');
  }

  res.json(updated);
}));

app.delete('/api/classes/:id', checkId, asyncRoute(async (req, res) => {
  const removed = await Class.findByIdAndDelete(req.params.id);

  if (!removed) {
    return fail(res, 404, 'Class not found', 'id');
  }

  res.json({
    message: 'Class deleted',
    id: req.params.id,
  });
}));

// ---------------------------------------------------------------------------
// Member 4: Booking validation
// ---------------------------------------------------------------------------

function validateBooking(body = {}) {
  const requiredFields = [
    'fullName',
    'email',
    'phone',
    'classId',
    'preferredDate',
    'spots',
  ];

  for (const field of requiredFields) {
    if (
      body[field] === undefined ||
      body[field] === null ||
      body[field] === ''
    ) {
      return {
        error: `${field} is required`,
        field,
      };
    }
  }

  if (
    typeof body.fullName !== 'string' ||
    body.fullName.trim().length < 2 ||
    body.fullName.trim().length > 60
  ) {
    return {
      error: 'fullName must be between 2 and 60 characters',
      field: 'fullName',
    };
  }

  if (
    typeof body.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  ) {
    return {
      error: 'email is not valid',
      field: 'email',
    };
  }

  if (
    typeof body.phone !== 'string' ||
    !/^01[0125]\d{8}$/.test(body.phone.trim())
  ) {
    return {
      error: 'phone must be a valid Egyptian mobile number',
      field: 'phone',
    };
  }

  if (
    !Number.isInteger(body.spots) ||
    body.spots < 1 ||
    body.spots > 6
  ) {
    return {
      error: 'spots must be a whole number from 1 to 6',
      field: 'spots',
    };
  }

  if (
    typeof body.preferredDate !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(body.preferredDate) ||
    Number.isNaN(Date.parse(body.preferredDate)) ||
    new Date(body.preferredDate).toISOString().slice(0, 10) !== body.preferredDate
  ) {
    return {
      error: 'preferredDate must be a valid date',
      field: 'preferredDate',
    };
  }

  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  if (body.preferredDate < todayString) {
    return {
      error: 'preferredDate cannot be in the past',
      field: 'preferredDate',
    };
  }

  if (
    body.notes !== undefined &&
    (typeof body.notes !== 'string' || body.notes.length > 200)
  ) {
    return {
      error: 'notes must be a text value up to 200 characters',
      field: 'notes',
    };
  }

  return null;
}

// ---------------------------------------------------------------------------
// Member 4: the two booking routes
//   GET  /api/bookings
//   POST /api/bookings
// ---------------------------------------------------------------------------

// Get all bookings, newest first.
app.get('/api/bookings', asyncRoute(async (req, res) => {
  const bookings = await Booking.find()
    .sort({ createdAt: -1 })
    .lean();

  res.json(bookings);
}));

// Create a new booking.
app.post('/api/bookings', asyncRoute(async (req, res) => {
  const problem = validateBooking(req.body);

  if (problem) {
    return fail(res, 400, problem.error, problem.field);
  }

  if (!mongoose.isValidObjectId(req.body.classId)) {
    return fail(res, 400, 'Invalid class id', 'classId');
  }

  const gymClass = await Class.findById(req.body.classId);

  if (!gymClass) {
    return fail(res, 404, 'Class not found', 'classId');
  }

  const booking = await Booking.create({
    fullName: req.body.fullName.trim(),
    email: req.body.email.trim().toLowerCase(),
    phone: req.body.phone.trim(),
    classId: gymClass._id,
    className: gymClass.name,
    preferredDate: req.body.preferredDate,
    spots: req.body.spots,
    notes: req.body.notes?.trim(),
  });

  res.status(201).json(booking);
}));

// ---------------------------------------------------------------------------
// Any other /api path answers JSON, never an HTML page.
app.use('/api', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
  });
});

// One error handler, last.
app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || 500;

  res.status(status).json({
    error: err.message || 'Server error',
  });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/forge_gym';

// Connect to Mongo before listening.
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
