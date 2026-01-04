import mongoose, { Document, Model, Schema } from 'mongoose';

// Strongly typed Event document interface
export interface EventDocument extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string; // ISO date string (YYYY-MM-DD)
  time: string; // 24h time string (HH:mm)
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface EventModel extends Model<EventDocument> {}

// Generate a URL-safe slug from a title
const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // remove non-alphanumeric characters
    .replace(/\s+/g, '-') // replace spaces with dashes
    .replace(/-+/g, '-') // collapse multiple dashes
    .replace(/^-|-$/g, ''); // trim leading/trailing dashes
};

// Normalize date to an ISO date string (YYYY-MM-DD)
const normalizeDate = (dateInput: string): string => {
  const date = new Date(dateInput);

  if (Number.isNaN(date.getTime())) {
    throw new Error('Invalid event date');
  }

  return date.toISOString().split('T')[0];
};

// Normalize time to 24h HH:mm format, accepting 24h or 12h with AM/PM
const normalizeTime = (timeInput: string): string => {
  const value = timeInput.trim();

  // Match "HH:mm" or "H:mm" with optional AM/PM suffix
  const match = value.match(/^(\d{1,2}):(\d{2})\s*([aApP][mM])?$/);
  if (!match) {
    throw new Error('Invalid event time; expected formats like "18:30" or "6:30 PM"');
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3]?.toLowerCase();

  if (Number.isNaN(hours) || Number.isNaN(minutes) || minutes < 0 || minutes > 59) {
    throw new Error('Invalid event time');
  }

  // Convert 12h clock to 24h if AM/PM provided
  if (period) {
    if (hours < 1 || hours > 12) {
      throw new Error('Invalid 12-hour time');
    }

    if (period === 'pm' && hours !== 12) {
      hours += 12;
    }

    if (period === 'am' && hours === 12) {
      hours = 0;
    }
  } else if (hours < 0 || hours > 23) {
    // 24h clock, no suffix
    throw new Error('Invalid 24-hour time');
  }

  const hh = hours.toString().padStart(2, '0');
  const mm = minutes.toString().padStart(2, '0');

  return `${hh}:${mm}`;
};

// Helper type for required string field keys used in pre-save validation
type EventStringField =
  | 'title'
  | 'description'
  | 'overview'
  | 'image'
  | 'venue'
  | 'location'
  | 'date'
  | 'time'
  | 'mode'
  | 'audience'
  | 'organizer';

const EventSchema = new Schema<EventDocument, EventModel>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    mode: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    agenda: {
      type: [String],
      required: true,
      validate: {
        validator: (value: unknown): boolean => {
          if (!Array.isArray(value) || value.length === 0) return false;
          return value.every((item) => typeof item === 'string' && item.trim().length > 0);
        },
        message: 'Agenda must contain at least one non-empty item.',
      },
    },
    organizer: { type: String, required: true, trim: true },
    tags: {
      type: [String],
      required: true,
      validate: {
        validator: (value: unknown): boolean => {
          if (!Array.isArray(value) || value.length === 0) return false;
          return value.every((item) => typeof item === 'string' && item.trim().length > 0);
        },
        message: 'Tags must contain at least one non-empty tag.',
      },
    },
  },
  {
    timestamps: true,
  }
);

// Unique index for fast lookup by slug
EventSchema.index({ slug: 1 }, { unique: true });

// Pre-save hook: validate required strings, generate slug, and normalize date/time
EventSchema.pre<EventDocument>('save', function (next) {
  const requiredStringFields: EventStringField[] = [
    'title',
    'description',
    'overview',
    'image',
    'venue',
    'location',
    'date',
    'time',
    'mode',
    'audience',
    'organizer',
  ];

  for (const field of requiredStringFields) {
    const value = this[field] as unknown as string;
    if (typeof value !== 'string' || value.trim().length === 0) {
      return next(new Error(`Field "${field}" is required and cannot be empty.`));
    }
  }

  // Only regenerate slug when title changes or on initial creation
  if (this.isNew || this.isModified('title')) {
    this.slug = generateSlug(this.title);
  }

  try {
    // Normalize and validate date/time representations
    this.date = normalizeDate(this.date);
    this.time = normalizeTime(this.time);
  } catch (error) {
    return next(error as Error);
  }

  return next();
});

// Use existing compiled model in dev (Next.js hot-reload) or create a new one
export const Event: EventModel =
  (mongoose.models.Event as EventModel | undefined) ||
  mongoose.model<EventDocument, EventModel>('Event', EventSchema);

export default Event;
