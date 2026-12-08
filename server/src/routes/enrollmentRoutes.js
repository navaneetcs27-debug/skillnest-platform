import { Router } from 'express';
import {
  enrollInCourse,
  getAdminStats,
  getMyEnrollments,
  unenrollFromCourse,
  updateEnrollmentProgress,
} from '../controllers/enrollmentController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/me', protect, getMyEnrollments);
router.get('/stats', protect, requireAdmin, getAdminStats);
router.post('/:courseId', protect, enrollInCourse);
router.patch('/:courseId', protect, updateEnrollmentProgress);
router.delete('/:courseId', protect, unenrollFromCourse);

export default router;
