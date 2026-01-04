import mongoose, { Document, Model, Schema, Types } from 'mongoose';
import { Event } from './event.model';

// Strongly typed Booking document interface
export interface BookingDocument extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingModel extends Model<BookingDocument> {}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BookingSchema = new Schema<BookingDocument, BookingModel>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string): boolean => EMAIL_REGEX.test(value),
        message: 'Invalid email address.',
      },
    },
  },
  {
    timestamps: true,
  }
);

// Index eventId for efficient lookups by event
BookingSchema.index({ eventId: 1 });

// Pre-save hook: ensure referenced event exists and email is non-empty & valid
BookingSchema.pre<BookingDocument>('save', async function (next) {
  try {
    if (!this.email || this.email.trim().length === 0) {
      return next(new Error('Email is required and cannot be empty.'));
    }

    const eventExists = await Event.exists({ _id: this.eventId });
    if (!eventExists) {
      return next(new Error('Referenced event does not exist.'));
    }

    return next();
  } catch (error) {
    return next(error as Error);
  }
});

// Use existing compiled model in dev (Next.js hot-reload) or create a new one
export const Booking: BookingModel =
  (mongoose.models.Booking as BookingModel | undefined) ||
  mongoose.model<BookingDocument, BookingModel>('Booking', BookingSchema);

export default Booking;
