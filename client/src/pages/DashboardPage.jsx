import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Compass, Trash2 } from 'lucide-react';
import { enrollmentsApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatters';

export function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const loadEnrollments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await enrollmentsApi.mine();
      setEnrollments(data.enrollments || []);
    } catch (err) {
      setError(err.message || 'Unable to load your enrolled courses.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEnrollments();
  }, [loadEnrollments]);

  const handleAdvanceProgress = async (enrollment) => {
    const courseId = enrollment.course._id;
    const nextProgress = Math.min(100, (enrollment.progress || 0) + 25);
    setBusyId(courseId);
    setError('');

    try {
      const data = await enrollmentsApi.updateProgress(courseId, { progress: nextProgress });
      setEnrollments((prev) =>
        prev.map((item) => (item._id === enrollment._id ? data.enrollment : item))
      );
    } catch (err) {
      setError(err.message || 'Could not update progress.');
    } finally {
      setBusyId('');
    }
  };

  const handleUnenroll = async (courseId) => {
    setBusyId(courseId);
    setError('');
    try {
      await enrollmentsApi.unenroll(courseId);
      setEnrollments((prev) => prev.filter((item) => item.course._id !== courseId));
    } catch (err) {
      setError(err.message || 'Could not unenroll from course.');
    } finally {
      setBusyId('');
    }
  };

  const completedCount = enrollments.filter((e) => e.status === 'completed').length;
  const activeCount = enrollments.length - completedCount;

  return (
    <div className="container section">
      <div className="section-header">
        <div>
          <h1 className="section-title">Welcome, {user?.name}</h1>
          <p className="section-subtitle">
            {user?.bio || 'Track your enrolled short courses, upcoming workshops, and completion progress.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          {isAdmin && (
            <Link to="/admin" className="btn btn-secondary">
              Open Admin Studio
            </Link>
          )}
          <Link to="/courses" className="btn btn-primary">
            <Compass size={16} />
            Discover More Courses
          </Link>
        </div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        <div className="stat-card">
          <div className="stat-label">Enrolled Offerings</div>
          <div className="stat-value" style={{ marginTop: 4 }}>{enrollments.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">In Progress</div>
          <div className="stat-value" style={{ marginTop: 4, color: 'var(--brand)' }}>{activeCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Completed</div>
          <div className="stat-value" style={{ marginTop: 4, color: 'var(--teal)' }}>{completedCount}</div>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="panel">Loading your enrolled courses...</div>
      ) : enrollments.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={36} style={{ color: 'var(--brand)', marginBottom: '0.75rem' }} />
          <h3>You haven&apos;t enrolled in any courses yet</h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '1.15rem' }}>
            Browse our short courses and weekend workshops to start building new skills.
          </p>
          <Link to="/courses" className="btn btn-primary">
            Explore Courses & Workshops
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {enrollments.map((enrollment) => {
            const { course } = enrollment;
            const isBusy = busyId === course._id;
            const isCompleted = enrollment.status === 'completed';

            return (
              <article
                key={enrollment._id}
                className="panel enrollment-row"
              >
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
                    <span className={`badge ${course.type === 'workshop' ? 'badge-teal' : 'badge-brand'}`}>
                      {course.type === 'workshop' ? 'Live Workshop' : 'Short Course'}
                    </span>
                    <span className="badge badge-neutral">{course.category}</span>
                    <span className={`badge ${isCompleted ? 'badge-success' : 'badge-neutral'}`}>
                      {isCompleted ? 'Completed' : 'Enrolled'}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>
                    <Link to={`/courses/${course._id}`}>{course.title}</Link>
                  </h2>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.86rem', color: 'var(--ink-muted)', marginBottom: '0.85rem' }}>
                    <span className="meta-item">
                      <Clock size={14} /> {course.duration}
                    </span>
                    <span>Mentor: {course.instructor}</span>
                    <span>Schedule: {course.schedule || 'Flexible'}</span>
                    <span>{formatPrice(course.price)}</span>
                  </div>

                  <div style={{ maxWidth: 420 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
                      <span style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>Progress</span>
                      <span style={{ fontWeight: 700 }}>{enrollment.progress || 0}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${enrollment.progress || 0}%` }} />
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', justifyContent: 'flex-end' }}>
                  {!isCompleted && (
                    <button
                      type="button"
                      className="btn btn-teal btn-sm"
                      onClick={() => handleAdvanceProgress(enrollment)}
                      disabled={isBusy}
                    >
                      <CheckCircle2 size={15} />
                      {isBusy ? 'Saving...' : '+25% Progress'}
                    </button>
                  )}
                  <Link to={`/courses/${course._id}`} className="btn btn-secondary btn-sm">
                    Details
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => handleUnenroll(course._id)}
                    disabled={isBusy}
                    aria-label={`Unenroll from ${course.title}`}
                  >
                    <Trash2 size={14} />
                    Leave
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
