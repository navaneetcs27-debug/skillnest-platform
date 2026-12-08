import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const enrollInCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const existingEnrollment = await Enrollment.findOne({
    user: req.user._id,
    course: courseId,
  });
  if (existingEnrollment) {
    throw new AppError('You are already enrolled in this course.', 409);
  }

  const course = await Course.findOneAndUpdate(
    { _id: courseId, $expr: { $lt: ['$enrolledCount', '$seats'] } },
    { $inc: { enrolledCount: 1 } },
    { new: true }
  );

  if (!course) {
    const courseExists = await Course.exists({ _id: courseId });
    if (!courseExists) {
      throw new AppError('Course or workshop not found.', 404);
    }
    throw new AppError('All seats for this course are currently filled.', 400);
  }

  let enrollment;
  try {
    enrollment = await Enrollment.create({
      user: req.user._id,
      course: course._id,
      status: 'enrolled',
      progress: 0,
    });
  } catch (err) {
    await Course.updateOne(
      { _id: course._id, enrolledCount: { $gt: 0 } },
      { $inc: { enrolledCount: -1 } }
    );
    throw err;
  }

  const populated = await Enrollment.findById(enrollment._id).populate('course').lean();

  res.status(201).json({
    success: true,
    enrollment: populated,
  });
});

export const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ user: req.user._id })
    .populate('course')
    .sort({ enrolledAt: -1 })
    .lean();

  const validEnrollments = enrollments.filter((item) => item.course !== null);

  res.json({
    success: true,
    count: validEnrollments.length,
    enrollments: validEnrollments,
  });
});

export const updateEnrollmentProgress = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { progress, status } = req.body;

  const enrollment = await Enrollment.findOne({
    user: req.user._id,
    course: courseId,
  });

  if (!enrollment) {
    throw new AppError('Enrollment not found for this course.', 404);
  }

  if (progress !== undefined) {
    const parsed = Number(progress);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 100) {
      throw new AppError('Progress must be between 0 and 100.', 400);
    }
    enrollment.progress = parsed;
    enrollment.status = parsed === 100 ? 'completed' : 'enrolled';
  }

  if (status && ['enrolled', 'completed'].includes(status)) {
    enrollment.status = status;
    if (status === 'completed' && enrollment.progress < 100) {
      enrollment.progress = 100;
    }
  }

  await enrollment.save();
  const populated = await Enrollment.findById(enrollment._id).populate('course').lean();

  res.json({
    success: true,
    enrollment: populated,
  });
});

export const unenrollFromCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const deleted = await Enrollment.findOneAndDelete({
    user: req.user._id,
    course: courseId,
  });

  if (!deleted) {
    throw new AppError('You are not enrolled in this course.', 404);
  }

  await Course.updateOne(
    { _id: courseId, enrolledCount: { $gt: 0 } },
    { $inc: { enrolledCount: -1 } }
  );

  res.json({
    success: true,
    message: 'Unenrolled successfully.',
  });
});

export const getAdminStats = asyncHandler(async (_req, res) => {
  const [totalCourses, totalWorkshops, totalEnrollments, totalStudents] = await Promise.all([
    Course.countDocuments({ type: 'course' }),
    Course.countDocuments({ type: 'workshop' }),
    Enrollment.countDocuments(),
    User.countDocuments({ role: 'student' }),
  ]);

  res.json({
    success: true,
    stats: {
      totalCourses,
      totalWorkshops,
      totalOfferings: totalCourses + totalWorkshops,
      totalEnrollments,
      totalStudents,
    },
  });
});
