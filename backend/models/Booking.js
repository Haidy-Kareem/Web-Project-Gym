// backend/models/Booking.js - owner: Member 2.
// The bookings a visitor creates. docs/models.md lists the same rules.
import mongoose from 'mongoose';

export const STATUSES = ['pending', 'confirmed', 'cancelled'];

const bookingSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'email is not valid'],
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      // Local Egyptian mobile: 010, 011, 012 or 015 plus 8 digits. No +20.
      match: [/^01[0125]\d{8}$/, 'phone must be a local mobile number such as 01012345678'],
    },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
    // Copied from the class by POST /api/bookings, before validating, so the list needs no join.
    className: { type: String, required: true, trim: true },
    preferredDate: {
      type: Date,
      required: true,
      // A date input sends YYYY-MM-DD, stored as UTC midnight, so compare with
      // today's calendar date written the same way. Today itself is allowed.
      validate: {
        validator(value) {
          const now = new Date();
          return value.getTime() >= Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        },
        message: 'preferredDate cannot be before today',
      },
    },
    spots: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
      max: 6,
      validate: { validator: Number.isInteger, message: 'spots must be a whole number' },
    },
    notes: { type: String, trim: true, maxlength: 200, default: '' },
    status: { type: String, enum: STATUSES, default: 'pending' },
  },
  // createdAt is what "newest first" sorts on.
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
