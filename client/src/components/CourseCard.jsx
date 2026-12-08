import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Users } from 'lucide-react';
import { formatPrice, getCategorySurface, getInitials } from '../utils/formatters';

export function CourseCard({ course, enrolled = false }) {
  const spotsLeft = Math.max(0, (course.seats || 0) - (course.enrolledCount || 0));
  const isWorkshop = course.type === 'workshop';
  const surface = getCategorySurface(course.category);

  const bandStyle = course.thumbnail
    ? {
        backgroundImage: `linear-gradient(180deg, rgba(24,24,27,0.35), rgba(24,24,27,0.7)), url(${course.thumbnail})`,
        color: '#ffffff',
      }
    : {
        backgroundColor: surface.bg,
        borderBottomColor: surface.border,
      };

  return (
    <article className="course-card">
      <div className="course-band" style={bandStyle}>
        <div className="course-cover-top">
          <span className={`badge ${isWorkshop ? 'badge-teal' : 'badge-light'}`}>
            {isWorkshop ? 'Live Workshop' : 'Short Course'}
          </span>
          <span className="badge badge-light">{course.level}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem' }}>
          <span
            className="meta-item"
            style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: course.thumbnail ? '#f4f4f5' : surface.accent,
            }}
          >
            <Calendar size={13} />
            {course.schedule || 'Self-paced'}
          </span>
          {enrolled && <span className="badge badge-success">Enrolled</span>}
        </div>
      </div>

      <div className="course-body">
        <div className="course-category">{course.category}</div>
        <h3 className="course-title">
          <Link to={`/courses/${course._id}`}>{course.title}</Link>
        </h3>
        <p className="course-subtitle">{course.subtitle || course.description}</p>

        <div className="mentor-row">
          <span className="avatar-chip">{getInitials(course.instructor)}</span>
          <span>
            <strong style={{ color: 'var(--ink-primary)' }}>{course.instructor}</strong>
            {course.instructorRole ? ` · ${course.instructorRole}` : ''}
          </span>
        </div>

        <div className="course-meta">
          <span className="meta-item">
            <Clock size={13} />
            {course.duration}
          </span>
          <span className="meta-item">
            <Users size={13} />
            {spotsLeft > 0 ? `${spotsLeft} of ${course.seats} seats left` : 'Cohort full'}
          </span>
        </div>

        <div className="course-footer">
          <span className="price-tag">{formatPrice(course.price)}</span>
          <Link to={`/courses/${course._id}`} className="btn btn-secondary btn-sm">
            {enrolled ? 'Open Course' : 'View Details'}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
