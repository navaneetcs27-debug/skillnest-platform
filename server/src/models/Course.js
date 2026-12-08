import mongoose from 'mongoose';

const syllabusItemSchema = new mongoose.Schema(
  {
    moduleLabel: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      maxlength: [120, 'Title must be under 120 characters'],
    },
    subtitle: {
      type: String,
      trim: true,
      maxlength: [200, 'Subtitle must be under 200 characters'],
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['course', 'workshop'],
      default: 'course',
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
    },
    schedule: {
      type: String,
      trim: true,
      default: 'Self-paced',
    },
    instructor: {
      type: String,
      required: [true, 'Instructor name is required'],
      trim: true,
    },
    instructorRole: {
      type: String,
      trim: true,
      default: 'Industry Mentor',
    },
    price: {
      type: Number,
      default: 0,
      min: [0, 'Price cannot be negative'],
    },
    seats: {
      type: Number,
      default: 50,
      min: [1, 'Seats must be at least 1'],
    },
    enrolledCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    thumbnail: {
      type: String,
      trim: true,
      default: '',
    },
    highlights: {
      type: [String],
      default: [],
    },
    syllabus: {
      type: [syllabusItemSchema],
      default: [],
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

courseSchema.index({ title: 'text', subtitle: 'text', description: 'text', category: 'text' });

export const Course = mongoose.model('Course', courseSchema);
