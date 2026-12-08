import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Layers } from 'lucide-react';
import { coursesApi } from '../api/client';
import { CourseCard } from '../components/CourseCard';
import { CATEGORIES, formatPrice } from '../utils/formatters';

export function LandingPage() {
  const [featured, setFeatured] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    coursesApi
      .list()
      .then((data) => {
        if (!active) return;
        const allCourses = data.courses || [];
        const featuredList = allCourses.filter((c) => c.isFeatured);
        setFeatured((featuredList.length > 0 ? featuredList : allCourses).slice(0, 3));
        setUpcoming(allCourses.slice(0, 4));
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load courses right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">SkillNest Learning Platform</span>
            <h1 className="hero-title">
              Practical short courses & live workshops built for students.
            </h1>
            <p className="hero-subtitle">
              Learn focused, job-relevant skills in 90-minute weekend workshops or 2–3 week
              cohorts—from Figma wireframing and React dashboards to SQL and Git workflows.
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary btn-lg">
                Browse Courses & Workshops
                <ArrowRight size={17} />
              </Link>
              <Link to="/register" className="btn btn-secondary btn-lg">
                Create Student Account
              </Link>
            </div>
            <div className="hero-facts">
              <span>2-hour live weekend sessions</span>
              <span>Small cohort seat limits</span>
              <span>Track enrollments in one dashboard</span>
            </div>
          </div>

          <div className="schedule-board">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.85rem',
              }}
            >
              <strong style={{ fontSize: '0.96rem' }}>Open for Enrollment</strong>
              <Link to="/courses" style={{ fontSize: '0.84rem', color: 'var(--brand)', fontWeight: 600 }}>
                See all
              </Link>
            </div>

            {loading ? (
              <div style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                Loading upcoming cohorts...
              </div>
            ) : upcoming.length === 0 ? (
              <div style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                No upcoming sessions found.
              </div>
            ) : (
              upcoming.map((item) => {
                const seatsLeft = Math.max(0, (item.seats || 0) - (item.enrolledCount || 0));
                return (
                  <Link key={item._id} to={`/courses/${item._id}`} className="schedule-row">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 2 }}>
                        {item.title}
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.79rem', color: 'var(--ink-muted)' }}>
                        <span className="meta-item">
                          <Calendar size={12} />
                          {item.schedule || item.duration}
                        </span>
                        <span>{seatsLeft} seats left</span>
                      </div>
                    </div>
                    <span className="badge badge-neutral" style={{ flexShrink: 0 }}>
                      {formatPrice(item.price)}
                    </span>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: '1rem' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--ink-muted)', marginRight: '0.35rem' }}>
              Browse by subject:
            </span>
            {CATEGORIES.filter((c) => c !== 'All').map((category) => (
              <Link
                key={category}
                to={`/courses?category=${encodeURIComponent(category)}`}
                className="btn btn-secondary btn-sm"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Short Courses & Workshops</h2>
              <p className="section-subtitle">
                Curated weekend sprints and structured multi-week cohorts.
              </p>
            </div>
            <Link to="/courses" className="btn btn-secondary">
              View Full Catalog
              <ArrowRight size={15} />
            </Link>
          </div>

          {error && (
            <div className="alert alert-info">
              <Layers size={18} />
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="panel">Loading featured courses...</div>
          ) : featured.length === 0 ? (
            <div className="empty-state">
              <h3>No courses published yet</h3>
              <p style={{ color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
                Add courses from the Admin Dashboard or run the database seed script.
              </p>
              <Link to="/courses" className="btn btn-primary">
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="card-grid">
              {featured.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: '0.5rem' }}>
        <div className="container">
          <div className="steps-strip">
            <div className="step-card">
              <span className="step-num">01 / DISCOVER</span>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Filter by format & schedule</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Compare live weekend workshops against self-paced short courses before committing.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">02 / ENROLL</span>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Reserve a seat in one click</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Check syllabus modules, seat counts, and mentor details, then enroll immediately.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">03 / TRACK</span>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>Manage progress in one place</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                Keep all active workshops and completed short courses organized on your student dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
