// backend/seed.js - owner: Member 2.
// Empties the classes collection and inserts data.js, so running it twice still leaves 12.
// Bookings are not touched.
import 'dotenv/config';
import mongoose from 'mongoose';
import Class from './models/Class.js';
import classes from './data.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/forge_gym';

try {
  await mongoose.connect(MONGO_URI);
  await Class.deleteMany({});
  const inserted = await Class.insertMany(classes);
  console.log(`${inserted.length} classes inserted`);
} catch (error) {
  console.error('Seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
