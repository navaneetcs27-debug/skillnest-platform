import { Link } from 'react-router-dom';
import { BrandMark } from './Navbar';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <BrandMark size={26} />
          <strong style={{ color: 'var(--ink-primary)' }}>SkillNest</strong>
          <span>· Short courses & weekend workshops for students.</span>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <Link to="/courses">Catalog</Link>
          <Link to="/dashboard">My Dashboard</Link>
          <Link to="/login">Sign In</Link>
        </div>
      </div>
    </footer>
  );
}
