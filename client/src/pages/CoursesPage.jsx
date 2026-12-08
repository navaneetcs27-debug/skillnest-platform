import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { coursesApi, enrollmentsApi } from '../api/client';
import { CourseCard } from '../components/CourseCard';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../utils/formatters';

export function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [level, setLevel] = useState(searchParams.get('level') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const nextParams = {};
    if (search.trim()) nextParams.search = search.trim();
    if (category !== 'All') nextParams.category = category;
    if (type) nextParams.type = type;
    if (level) nextParams.level = level;
    if (sort !== 'newest') nextParams.sort = sort;
    setSearchParams(nextParams, { replace: true });
  }, [search, category, type, level, sort, setSearchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    const timer = setTimeout(() => {
      coursesApi
        .list({ search: search.trim(), category, type, level, sort })
        .then((data) => {
          if (active) setCourses(data.courses || []);
        })
        .catch((err) => {
          if (active) setError(err.message || 'Failed to fetch courses.');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, category, type, level, sort]);

  useEffect(() => {
    if (!isAuthenticated) {
      setEnrolledIds(new Set());
      return;
    }

    let active = true;
    enrollmentsApi
      .mine()
      .then((data) => {
        if (!active) return;
        const ids = new Set((data.enrollments || []).map((item) => item.course?._id).filter(Boolean));
        setEnrolledIds(ids);
      })
      .catch(() => {
        if (active) setEnrolledIds(new Set());
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setType('');
    setLevel('');
    setSort('newest');
  };

  return (
    <div className="container section">
      <div className="section-header">
        <div>
          <h1 className="section-title">Courses & Workshops</h1>
          <p className="section-subtitle">
            Filter by track, format, or skill level to find your next sprint.
          </p>
        </div>
        <span className="badge badge-neutral" style={{ fontSize: '0.85rem', padding: '0.4rem 0.85rem' }}>
          {courses.length} {courses.length === 1 ? 'offering' : 'offerings'}
        </span>
      </div>

      <div className="filter-bar">
        <div className="input-wrap">
          <Search size={17} className="input-icon" />
          <input
            type="search"
            className="input input-with-icon"
            placeholder="Search by title, skill, or mentor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search courses"
          />
        </div>

        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>

        <select
          className="select"
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-label="Filter by format"
        >
          <option value="">All Formats</option>
          <option value="course">Short Course</option>
          <option value="workshop">Live Workshop</option>
        </select>

        <select
          className="select"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          aria-label="Filter by level"
        >
          <option value="">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

        <select
          className="select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort courses"
        >
          <option value="newest">Newest First</option>
          <option value="popular">Most Enrolled</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="panel">Loading catalog...</div>
      ) : courses.length === 0 ? (
        <div className="empty-state">
          <h3>No matching courses or workshops</h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
            Try adjusting your search keywords or clearing active filters.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              enrolled={enrolledIds.has(course._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
