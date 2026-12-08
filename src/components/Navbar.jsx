import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, FileText, ArrowUpRight, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Sobre Mí', href: '#about' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Experiencia', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contacto', href: '#contact' },
];

const CV_ES_URL = `${import.meta.env.BASE_URL}Daniel_Mata_CV_ES.pdf`;
const CV_EN_URL = `${import.meta.env.BASE_URL}Daniel_Mata_CV_EN.pdf`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const cvMenuRef = useRef(null);

  const handleNavClick = (e, href) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      setMobileOpen(false);
      setCvMenuOpen(false);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cvMenuRef.current && !cvMenuRef.current.contains(event.target)) {
        setCvMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setCvMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: scrolled ? 'rgba(12, 10, 9, 0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-muted)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
        {/* Brand: D4MM Monogram + Full Name */}
        <a href="#top" onClick={(e) => handleNavClick(e, '#top')} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 800,
              fontSize: '0.8rem',
              color: '#0c0a09',
              background: 'var(--amber)',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              letterSpacing: '-0.02em',
              margin: '2',
            }}
          >
            D4MM
          </div>
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Daniel M. Miralles
          </span>
        </a>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="link-amber"
                style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div ref={cvMenuRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setCvMenuOpen((prev) => !prev)}
              className="btn-outline"
              aria-expanded={cvMenuOpen}
              aria-haspopup="menu"
              style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              <FileText size={14} />
              <span>CV</span>
              <ChevronDown
                size={13}
                style={{
                  transform: cvMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            {cvMenuOpen && (
              <div
                role="menu"
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  right: 0,
                  minWidth: '185px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '6px',
                  boxShadow: '0 14px 36px rgba(0, 0, 0, 0.45)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  zIndex: 60,
                }}
              >
                <a
                  href={CV_ES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setCvMenuOpen(false)}
                  className="cv-menu-item"
                >
                  <span>CV en Español (PDF)</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={CV_EN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setCvMenuOpen(false)}
                  className="cv-menu-item"
                >
                  <span>CV in English (PDF)</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-toggle"
          aria-label="Menú"
          style={{ color: 'var(--text-primary)', display: 'none', padding: '0.5rem' }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border-subtle)', padding: '1.5rem' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
              <a
                href={CV_ES_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-amber"
                style={{ justifyContent: 'center', fontSize: '0.85rem' }}
              >
                <FileText size={15} />
                CV (Español)
              </a>
              <a
                href={CV_EN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-outline"
                style={{ justifyContent: 'center', fontSize: '0.85rem' }}
              >
                <FileText size={15} />
                CV (English)
              </a>
            </div>
          </nav>
        </div>
      )}

      <style>{`
        .cv-menu-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 0.5rem 0.7rem;
          border-radius: 7px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: background-color 0.18s ease, color 0.18s ease;
        }
        .cv-menu-item:hover {
          background-color: rgba(245, 158, 11, 0.12);
          color: var(--amber);
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
