import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const SORT_MAP = {
  newest: { createdAt: -1 },
  popular: { enrolledCount: -1, createdAt: -1 },
  price_asc: { price: 1, createdAt: -1 },
  price_desc: { price: -1, createdAt: -1 },
};

function sanitizeCourseBody(body) {
  const allowed = [
    'title',
    'subtitle',
    'description',
    'category',
    'type',
    'level',
    'duration',
    'schedule',
    'instructor',
    'instructorRole',
    'price',
    'seats',
    'thumbnail',
    'highlights',
    'syllabus',
    'isFeatured',
  ];

  const payload = {};
  for (const field of allowed) {
    if (body[field] !== undefined) {
      payload[field] = body[field];
    }
  }

  if (payload.price !== undefined) {
    payload.price = Number(payload.price);
  }
  if (payload.seats !== undefined) {
    payload.seats = Number(payload.seats);
  }
  if (Array.isArray(payload.highlights)) {
    payload.highlights = payload.highlights
      .map((item) => String(item).trim())
      .filter(Boolean);
  }
  if (Array.isArray(payload.syllabus)) {
    payload.syllabus = payload.syllabus
      .filter((item) => item && item.moduleLabel && item.title)
      .map((item) => ({
        moduleLabel: String(item.moduleLabel).trim(),
        title: String(item.title).trim(),
        summary: item.summary ? String(item.summary).trim() : '',
      }));
  }

  return payload;
}

export const getCourses = asyncHandler(async (req, res) => {
  const { search, category, type, level, featured, sort = 'newest' } = req.query;

  const filter = {};
  if (category && category !== 'All') {
    filter.category = category;
  }
  if (type && ['course', 'workshop'].includes(type)) {
    filter.type = type;
  }
  if (level && ['Beginner', 'Intermediate', 'Advanced'].includes(level)) {
    filter.level = level;
  }
  if (featured === 'true') {
    filter.isFeatured = true;
  }
  if (search && String(search).trim()) {
    const regex = new RegExp(String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { title: regex },
      { subtitle: regex },
      { description: regex },
      { category: regex },
      { instructor: regex },
    ];
  }

  const sortOrder = SORT_MAP[sort] || SORT_MAP.newest;
  const courses = await Course.find(filter).sort(sortOrder).lean();

  res.json({
    success: true,
    count: courses.length,
    courses,
  });
});

export const getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).lean();
  if (!course) {
    throw new AppError('Course or workshop not found.', 404);
  }

  res.json({
    success: true,
    course,
  });
});

export const createCourse = asyncHandler(async (req, res) => {
  const payload = sanitizeCourseBody(req.body);
  const course = await Course.create({
    ...payload,
    createdBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    course,
  });
});

export const updateCourse = asyncHandler(async (req, res) => {
  const payload = sanitizeCourseBody(req.body);
  const existing = await Course.findById(req.params.id);
  if (!existing) {
    throw new AppError('Course or workshop not found.', 404);
  }

  if (payload.seats !== undefined && payload.seats < existing.enrolledCount) {
    throw new AppError(
      `Seats cannot be less than currently enrolled students (${existing.enrolledCount}).`,
      400
    );
  }

  const course = await Course.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  res.json({
    success: true,
    course,
  });
});

export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) {
    throw new AppError('Course or workshop not found.', 404);
  }

  await Enrollment.deleteMany({ course: course._id });

  res.json({
    success: true,
    message: 'Course deleted successfully.',
  });
});
