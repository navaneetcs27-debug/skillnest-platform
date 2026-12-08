import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandMark } from '../components/Navbar';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await register({ name, email, password, bio });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to register account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div style={{ marginBottom: '1.45rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
            <BrandMark size={30} />
            <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>SkillNest</span>
          </div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>Create a student account</h1>
          <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
            Enroll in workshops, save short courses, and monitor your progress.
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-name">
              Full Name
            </label>
            <input
              id="reg-name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Diya Sharma"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="diya@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">
              Password (minimum 6 characters)
            </label>
            <input
              id="reg-password"
              type="password"
              minLength={6}
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-bio">
              What are you learning? (optional)
            </label>
            <input
              id="reg-bio"
              className="input"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="e.g., UI/UX design & full-stack React"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: '0.4rem' }}
            disabled={submitting}
          >
            <UserPlus size={17} />
            {submitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.25rem', marginBottom: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
          Already registered?{' '}
          <Link to="/login" style={{ color: 'var(--brand)', fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
