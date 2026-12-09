import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Live Demo', href: '#live-demo' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Components', href: '#components' },
  { label: 'Objectives', href: '#objectives' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#overview" className="brand" aria-label="Footstep Energy Smart Lighting Home">
          <span className="brand-icon">
            <Zap size={19} />
          </span>
          <span>
            PiezoStep<span style={{ color: 'var(--teal-400)' }}>Lighting</span>
            <span className="brand-sub">College Engineering Prototype</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#live-demo" className="nav-cta nav-cta-desktop">
          Try Live Demo
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#live-demo"
            className="nav-cta"
            style={{ textAlign: 'center', marginTop: '6px' }}
            onClick={handleLinkClick}
          >
            Try Live Demo
          </a>
        </nav>
      )}
    </header>
  );
}
