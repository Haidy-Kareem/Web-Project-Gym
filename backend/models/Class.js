// backend/models/Class.js - owner: Member 2.
// The classes the site shows. 13 fields; docs/models.md lists the same rules.
import mongoose from 'mongoose';

// Exported so the routes, the filters and any sorting use one list.
export const CATEGORIES = ['Yoga', 'Strength', 'Cardio', 'Cycling', 'Boxing', 'Pilates', 'CrossFit', 'Dance'];
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'All levels'];
// Week order (not alphabetical): use DAYS.indexOf(day) to sort.
export const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true, minlength: 3, maxlength: 80 },
    category: { type: String, required: true, trim: true, enum: CATEGORIES },
    level: { type: String, required: true, trim: true, enum: LEVELS },
    coach: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    day: { type: String, required: true, trim: true, enum: DAYS },
    startTime: {
      type: String,
      required: true,
      trim: true,
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'startTime must be HH:MM in 24 hour time'],
    },
    durationMinutes: { type: Number, required: true, min: 15, max: 180 },
    price: { type: Number, required: true, min: 0 },
    capacity: { type: Number, required: true, min: 1, max: 40 },
    room: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true, minlength: 20, maxlength: 400 },
    image: { type: String, trim: true, default: '/assets/img/classes/class-placeholder.webp' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Class', classSchema);
