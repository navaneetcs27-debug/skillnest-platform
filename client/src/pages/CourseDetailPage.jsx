import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
  UserCheck,
  Users,
} from 'lucide-react';
import { coursesApi, enrollmentsApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { formatPrice, getCoverStyle } from '../utils/formatters';

export function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    const loadData = async () => {
      try {
        const courseData = await coursesApi.getById(id);
        if (!active) return;
        setCourse(courseData.course);

        if (isAuthenticated) {
          const enrollData = await enrollmentsApi.mine();
          if (!active) return;
          const found = (enrollData.enrollments || []).some(
            (item) => item.course?._id === id
          );
          setIsEnrolled(found);
        } else {
          setIsEnrolled(false);
        }
      } catch (err) {
        if (active) setError(err.message || 'Unable to load course details.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, [id, isAuthenticated]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/courses/${id}` } });
      return;
    }

    setActionLoading(true);
    setError('');
    setFeedback('');

    try {
      await enrollmentsApi.enroll(id);
      setIsEnrolled(true);
      setCourse((prev) =>
        prev ? { ...prev, enrolledCount: (prev.enrolledCount || 0) + 1 } : prev
      );
      setFeedback('You are enrolled! This offering is now visible in your dashboard.');
    } catch (err) {
      setError(err.message || 'Could not complete enrollment.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnenroll = async () => {
    setActionLoading(true);
    setError('');
    setFeedback('');

    try {
      await enrollmentsApi.unenroll(id);
      setIsEnrolled(false);
      setCourse((prev) =>
        prev
          ? { ...prev, enrolledCount: Math.max(0, (prev.enrolledCount || 1) - 1) }
          : prev
      );
      setFeedback('You have unenrolled from this course.');
    } catch (err) {
      setError(err.message || 'Could not unenroll.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container section">
        <div className="panel">Loading course details...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h2>Course Not Found</h2>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
            {error || 'This offering may have been removed.'}
          </p>
          <Link to="/courses" className="btn btn-primary">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const seatsRemaining = Math.max(0, (course.seats || 0) - (course.enrolledCount || 0));

  return (
    <div className="container section">
      <div style={{ marginBottom: '1.25rem' }}>
        <Link to="/courses" className="btn btn-secondary btn-sm">
          <ArrowLeft size={15} />
          Back to Courses
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {feedback && <div className="alert alert-success">{feedback}</div>}

      <div className="detail-layout">
        <div>
          <div
            className="course-cover"
            style={{
              ...getCoverStyle(course),
              height: '220px',
              borderRadius: 'var(--radius-lg)',
              marginBottom: '1.35rem',
              padding: '1.5rem',
            }}
          >
            <div className="course-cover-top">
              <span className="badge badge-glass">
                {course.type === 'workshop' ? 'Live Workshop' : 'Short Course'}
              </span>
              <span className="badge badge-light">{course.level}</span>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', opacity: 0.9, marginBottom: '0.3rem' }}>
                {course.category}
              </div>
              <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', color: '#fff' }}>
                {course.title}
              </h1>
            </div>
          </div>

          <div className="panel">
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>About this offering</h2>
            {course.subtitle && (
              <p style={{ fontWeight: 600, color: 'var(--ink-primary)', marginTop: 0 }}>
                {course.subtitle}
              </p>
            )}
            <p style={{ color: 'var(--ink-secondary)', marginBottom: 0 }}>{course.description}</p>
          </div>

          {course.highlights?.length > 0 && (
            <div className="panel">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>What you will learn</h2>
              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {course.highlights.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <CheckCircle2 size={18} style={{ color: 'var(--teal)', marginTop: 3, flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {course.syllabus?.length > 0 && (
            <div className="panel">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>Curriculum Breakdown</h2>
              {course.syllabus.map((mod, idx) => (
                <div key={idx} className="syllabus-item">
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand)', textTransform: 'uppercase' }}>
                    {mod.moduleLabel}
                  </div>
                  <div style={{ fontWeight: 700, marginTop: 2 }}>{mod.title}</div>
                  {mod.summary && (
                    <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      {mod.summary}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="panel sticky-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.85rem', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {formatPrice(course.price)}
            </span>
            <span className={`badge ${seatsRemaining > 0 ? 'badge-teal' : 'badge-neutral'}`}>
              {seatsRemaining > 0 ? `${seatsRemaining} seats available` : 'Cohort Full'}
            </span>
          </div>

          <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.35rem', fontSize: '0.92rem' }}>
            <div className="meta-item">
              <Clock size={16} style={{ color: 'var(--brand)' }} />
              <span>
                <strong>Duration:</strong> {course.duration}
              </span>
            </div>
            <div className="meta-item">
              <Calendar size={16} style={{ color: 'var(--brand)' }} />
              <span>
                <strong>Schedule:</strong> {course.schedule || 'Flexible'}
              </span>
            </div>
            <div className="meta-item">
              <Layers size={16} style={{ color: 'var(--brand)' }} />
              <span>
                <strong>Level:</strong> {course.level}
              </span>
            </div>
            <div className="meta-item">
              <Users size={16} style={{ color: 'var(--brand)' }} />
              <span>
                <strong>Enrolled:</strong> {course.enrolledCount || 0} / {course.seats} students
              </span>
            </div>
            <div className="meta-item">
              <UserCheck size={16} style={{ color: 'var(--brand)' }} />
              <span>
                <strong>Mentor:</strong> {course.instructor} ({course.instructorRole || 'Instructor'})
              </span>
            </div>
          </div>

          {isEnrolled ? (
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              <Link to="/dashboard" className="btn btn-teal btn-lg">
                <CheckCircle2 size={18} />
                Enrolled · Go to My Dashboard
              </Link>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleUnenroll}
                disabled={actionLoading}
              >
                {actionLoading ? 'Updating...' : 'Leave Course'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-lg"
              style={{ width: '100%' }}
              onClick={handleEnroll}
              disabled={actionLoading || seatsRemaining === 0}
            >
              {actionLoading
                ? 'Enrolling...'
                : seatsRemaining === 0
                  ? 'Seats Full'
                  : isAuthenticated
                    ? 'Enroll Now'
                    : 'Sign in to Enroll'}
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
