import { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { CATEGORIES } from '../utils/formatters';

const EMPTY_FORM = {
  title: '',
  subtitle: '',
  description: '',
  category: 'Design & UI/UX',
  type: 'course',
  level: 'Beginner',
  duration: '',
  schedule: 'Self-paced',
  instructor: '',
  instructorRole: 'Industry Mentor',
  price: 0,
  seats: 40,
  thumbnail: '',
  highlightsText: '',
  isFeatured: false,
  syllabus: [{ moduleLabel: 'Module 1', title: '', summary: '' }],
};

export function CourseFormModal({ isOpen, initialCourse, onClose, onSubmit, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (initialCourse) {
      setForm({
        title: initialCourse.title || '',
        subtitle: initialCourse.subtitle || '',
        description: initialCourse.description || '',
        category: initialCourse.category || 'Design & UI/UX',
        type: initialCourse.type || 'course',
        level: initialCourse.level || 'Beginner',
        duration: initialCourse.duration || '',
        schedule: initialCourse.schedule || 'Self-paced',
        instructor: initialCourse.instructor || '',
        instructorRole: initialCourse.instructorRole || 'Industry Mentor',
        price: initialCourse.price ?? 0,
        seats: initialCourse.seats ?? 40,
        thumbnail: initialCourse.thumbnail || '',
        highlightsText: (initialCourse.highlights || []).join('\n'),
        isFeatured: Boolean(initialCourse.isFeatured),
        syllabus:
          initialCourse.syllabus?.length > 0
            ? initialCourse.syllabus
            : [{ moduleLabel: 'Module 1', title: '', summary: '' }],
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initialCourse, isOpen]);

  if (!isOpen) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateSyllabusRow = (index, key, value) => {
    setForm((prev) => ({
      ...prev,
      syllabus: prev.syllabus.map((row, idx) => (idx === index ? { ...row, [key]: value } : row)),
    }));
  };

  const addSyllabusRow = () => {
    setForm((prev) => ({
      ...prev,
      syllabus: [
        ...prev.syllabus,
        { moduleLabel: `Module ${prev.syllabus.length + 1}`, title: '', summary: '' },
      ],
    }));
  };

  const removeSyllabusRow = (index) => {
    setForm((prev) => ({
      ...prev,
      syllabus: prev.syllabus.filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.description.trim() || !form.duration.trim() || !form.instructor.trim()) {
      setError('Title, description, duration, and instructor are required.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      description: form.description.trim(),
      category: form.category,
      type: form.type,
      level: form.level,
      duration: form.duration.trim(),
      schedule: form.schedule.trim() || 'Self-paced',
      instructor: form.instructor.trim(),
      instructorRole: form.instructorRole.trim() || 'Industry Mentor',
      price: Number(form.price) || 0,
      seats: Math.max(1, Number(form.seats) || 1),
      thumbnail: form.thumbnail.trim(),
      highlights: form.highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      syllabus: form.syllabus.filter((item) => item.moduleLabel.trim() && item.title.trim()),
      isFeatured: Boolean(form.isFeatured),
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err.message || 'Unable to save course.');
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">
      <div className="modal-card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.15rem',
          }}
        >
          <h2 id="course-modal-title" style={{ fontSize: '1.35rem' }}>
            {initialCourse ? 'Edit Course / Workshop' : 'Create New Course / Workshop'}
          </h2>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="course-title">
              Title *
            </label>
            <input
              id="course-title"
              className="input"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="e.g., UI/UX Prototyping Sprint with Figma"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="course-subtitle">
              Short Subtitle
            </label>
            <input
              id="course-subtitle"
              className="input"
              value={form.subtitle}
              onChange={(e) => updateField('subtitle', e.target.value)}
              placeholder="One-line value proposition for students"
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="course-category">
                Category
              </label>
              <select
                id="course-category"
                className="select"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
              >
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course-type">
                Format Type
              </label>
              <select
                id="course-type"
                className="select"
                value={form.type}
                onChange={(e) => updateField('type', e.target.value)}
              >
                <option value="course">Short Course</option>
                <option value="workshop">Live Workshop</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="course-level">
                Level
              </label>
              <select
                id="course-level"
                className="select"
                value={form.level}
                onChange={(e) => updateField('level', e.target.value)}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course-duration">
                Duration *
              </label>
              <input
                id="course-duration"
                className="input"
                value={form.duration}
                onChange={(e) => updateField('duration', e.target.value)}
                placeholder="e.g., 2 Weeks or 3 Hours Live"
                required
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="course-instructor">
                Instructor Name *
              </label>
              <input
                id="course-instructor"
                className="input"
                value={form.instructor}
                onChange={(e) => updateField('instructor', e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course-instructor-role">
                Instructor Role
              </label>
              <input
                id="course-instructor-role"
                className="input"
                value={form.instructorRole}
                onChange={(e) => updateField('instructorRole', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="course-price">
                Price (INR, 0 for Free)
              </label>
              <input
                id="course-price"
                type="number"
                min="0"
                className="input"
                value={form.price}
                onChange={(e) => updateField('price', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course-seats">
                Seat Capacity
              </label>
              <input
                id="course-seats"
                type="number"
                min="1"
                className="input"
                value={form.seats}
                onChange={(e) => updateField('seats', e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="course-schedule">
                Schedule
              </label>
              <input
                id="course-schedule"
                className="input"
                value={form.schedule}
                onChange={(e) => updateField('schedule', e.target.value)}
                placeholder="e.g., Sat, 11:00 AM IST"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course-thumbnail">
                Cover Image URL (optional)
              </label>
              <input
                id="course-thumbnail"
                className="input"
                value={form.thumbnail}
                onChange={(e) => updateField('thumbnail', e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="course-description">
              Description *
            </label>
            <textarea
              id="course-description"
              rows={3}
              className="textarea"
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="course-highlights">
              Key Outcomes (one per line)
            </label>
            <textarea
              id="course-highlights"
              rows={3}
              className="textarea"
              value={form.highlightsText}
              onChange={(e) => updateField('highlightsText', e.target.value)}
              placeholder="Build 3 interactive prototypes&#10;Receive live mentor feedback"
            />
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <label className="form-label" style={{ marginBottom: 0 }}>
                Syllabus Modules
              </label>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addSyllabusRow}>
                <Plus size={14} /> Add Module
              </button>
            </div>
            {form.syllabus.map((row, idx) => (
              <div
                key={idx}
                className="syllabus-form-row"
              >
                <input
                  className="input"
                  placeholder="Week 1"
                  value={row.moduleLabel}
                  onChange={(e) => updateSyllabusRow(idx, 'moduleLabel', e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Module title"
                  value={row.title}
                  onChange={(e) => updateSyllabusRow(idx, 'title', e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Short summary"
                  value={row.summary}
                  onChange={(e) => updateSyllabusRow(idx, 'summary', e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeSyllabusRow(idx)}
                  aria-label="Remove module"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '0.92rem' }}>
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => updateField('isFeatured', e.target.checked)}
            />
            Feature on the SkillNest Landing Page
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : initialCourse ? 'Save Changes' : 'Publish Offering'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
