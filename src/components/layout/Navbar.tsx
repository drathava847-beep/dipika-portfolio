import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Education', href: '/#education' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Open Source', href: '/open-source' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={handleNavClick}>
          <svg
            className="brand-logo"
            width="34"
            height="34"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
          >
            <rect width="40" height="40" rx="10" className="logo-bg" />
            <path
              d="M11 11.5H17.5C21.6421 11.5 25 14.8579 25 19C25 23.1421 21.6421 26.5 17.5 26.5H11V11.5Z"
              className="logo-stroke"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M21.5 20.5L28.5 28.5"
              className="logo-accent-stroke"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="28.5" cy="12.5" r="2.5" className="logo-accent-fill" />
          </svg>
          <span className="brand-name">Dipika Rathava</span>
        </Link>

        <nav className="navbar-links" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isHash = item.href.startsWith('/#');
            const isActive = !isHash && location.pathname === item.href;
            return isHash ? (
              <a key={item.label} href={item.href} className="nav-link">
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((item) =>
            item.href.startsWith('/#') ? (
              <a key={item.label} href={item.href} className="mobile-nav-link" onClick={handleNavClick}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.href} className="mobile-nav-link" onClick={handleNavClick}>
                {item.label}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}
