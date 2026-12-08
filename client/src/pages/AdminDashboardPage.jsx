import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, ExternalLink, Plus, Search, Trash2 } from 'lucide-react';
import { coursesApi, enrollmentsApi } from '../api/client';
import { CourseFormModal } from '../components/CourseFormModal';
import { formatPrice } from '../utils/formatters';

export function AdminDashboardPage() {
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({
    totalOfferings: 0,
    totalCourses: 0,
    totalWorkshops: 0,
    totalEnrollments: 0,
    totalStudents: 0,
  });
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [coursesData, statsData] = await Promise.all([
        coursesApi.list(),
        enrollmentsApi.adminStats(),
      ]);
      setCourses(coursesData.courses || []);
      if (statsData.stats) {
        setStats(statsData.stats);
      }
    } catch (err) {
      setError(err.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q)
    );
  }, [courses, query]);

  const openCreateModal = () => {
    setEditingCourse(null);
    setModalOpen(true);
  };

  const openEditModal = (course) => {
    setEditingCourse(course);
    setModalOpen(true);
  };

  const handleSaveCourse = async (payload) => {
    setSubmitting(true);
    setFeedback('');
    try {
      if (editingCourse) {
        await coursesApi.update(editingCourse._id, payload);
        setFeedback(`Updated "${payload.title}".`);
      } else {
        await coursesApi.create(payload);
        setFeedback(`Published "${payload.title}".`);
      }
      setModalOpen(false);
      await loadAdminData();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCourse = async (course) => {
    const confirmed = window.confirm(
      `Delete "${course.title}"? This will also remove student enrollments for this offering.`
    );
    if (!confirmed) return;

    setError('');
    setFeedback('');
    try {
      await coursesApi.remove(course._id);
      setFeedback(`Deleted "${course.title}".`);
      await loadAdminData();
    } catch (err) {
      setError(err.message || 'Unable to delete course.');
    }
  };

  return (
    <div className="container section">
      <div className="section-header">
        <div>
          <h1 className="section-title">Admin Course Studio</h1>
          <p className="section-subtitle">
            Create, edit, feature, and manage SkillNest short courses and workshops.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={17} />
          New Course / Workshop
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Offerings</div>
          <div className="stat-value" style={{ marginTop: 4 }}>{stats.totalOfferings}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Short Courses / Workshops</div>
          <div className="stat-value" style={{ marginTop: 4 }}>
            {stats.totalCourses} / {stats.totalWorkshops}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Enrollments</div>
          <div className="stat-value" style={{ marginTop: 4, color: 'var(--brand)' }}>
            {stats.totalEnrollments}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Registered Students</div>
          <div className="stat-value" style={{ marginTop: 4, color: 'var(--teal)' }}>
            {stats.totalStudents}
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {feedback && <div className="alert alert-success">{feedback}</div>}

      <div className="panel" style={{ marginBottom: '1rem', padding: '0.85rem 1rem' }}>
        <div className="input-wrap">
          <Search size={17} className="input-icon" />
          <input
            type="search"
            className="input input-with-icon"
            placeholder="Filter catalog table by title, category, or instructor..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="panel">Loading catalog records...</div>
      ) : filteredCourses.length === 0 ? (
        <div className="empty-state">
          <h3>No courses found</h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
            Create your first course or workshop to populate the SkillNest catalog.
          </p>
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            <Plus size={16} /> Create Offering
          </button>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Format</th>
                <th>Category</th>
                <th>Mentor</th>
                <th>Price</th>
                <th>Seats</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course) => (
                <tr key={course._id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{course.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      {course.duration} · {course.level}
                      {course.isFeatured ? ' · ★ Featured' : ''}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${course.type === 'workshop' ? 'badge-teal' : 'badge-brand'}`}>
                      {course.type === 'workshop' ? 'Workshop' : 'Course'}
                    </span>
                  </td>
                  <td>{course.category}</td>
                  <td>{course.instructor}</td>
                  <td style={{ fontWeight: 600 }}>{formatPrice(course.price)}</td>
                  <td>
                    {course.enrolledCount || 0} / {course.seats}
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.45rem' }}>
                      <Link
                        to={`/courses/${course._id}`}
                        className="btn btn-secondary btn-sm"
                        title="View public page"
                      >
                        <ExternalLink size={14} />
                      </Link>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => openEditModal(course)}
                        title="Edit course"
                      >
                        <Edit3 size={14} />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteCourse(course)}
                        title="Delete course"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CourseFormModal
        isOpen={modalOpen}
        initialCourse={editingCourse}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSaveCourse}
        submitting={submitting}
      />
    </div>
  );
}
