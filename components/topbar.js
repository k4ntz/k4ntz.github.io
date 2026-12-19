'use client';

import { Container, Navbar, Nav, Offcanvas } from 'react-bootstrap';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState, useCallback } from 'react';
import CommandPalette, { CommandTrigger } from './search';
import config, { features } from '@/lib/content';

function ThemeIcon({ mode }) {
  // Show the target mode icon: Moon in light mode (click for dark), Sun in dark mode (click for light)
  if (mode === 'dark') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Topbar() {
  const router = useRouter();
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState('light');

  const name = config.name || '';
  const initials = config.initials || name.split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).join('');

  const applyTheme = useCallback((mode) => {
    const resolved = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-bs-theme', resolved);
  }, []);

  useEffect(() => {
    const raw = localStorage.getItem('theme');
    const saved = raw === 'dark' ? 'dark' : 'light';
    if (raw && raw !== saved) {
      localStorage.setItem('theme', saved);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- theme preference is read from localStorage after hydration
    setTheme(saved);
    applyTheme(saved);
  }, [applyTheme]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowOffcanvas(false);
        setCmdOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    setTheme(next);
    applyTheme(next);
  };

  const isActive = (path) => {
    const current = (router.pathname || '/').replace(/\/$/, '') || '/';
    const target = path.replace(/\/$/, '') || '/';
    if (target === '/') return current === '/';
    return current === target || current.startsWith(`${target}/`);
  };

  const navItems = [
    { href: '/', label: 'Home', enabled: true },
    { href: '/alignment/', label: 'Alignment', enabled: features.alignment },
    { href: '/robotics/', label: 'Robotics', enabled: features.robotics },
    { href: '/projects/', label: 'Projects', enabled: features.projects },
    { href: '/publications/', label: 'Publications', enabled: features.publications },
    { href: '/blogs/', label: 'Blog', enabled: features.blogs },
    { href: '/contact/', label: 'Contact', enabled: features.contact },
  ].filter((item) => item.enabled);

  const themeTitle = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <>
      <Navbar
        className={`swiss-nav ${isScrolled ? 'is-scrolled' : ''}`}
        expand="lg"
        sticky="top"
      >
        <Container className="swiss-container">
          <Navbar.Brand href="/" as={Link} className="swiss-brand">
            <span className="swiss-brand-mark" aria-hidden="true">{initials}</span>
            <span className="swiss-brand-name">{name}</span>
          </Navbar.Brand>

          <div className="d-flex d-lg-none align-items-center gap-2">
            <button
              type="button"
              className="theme-cycle-btn"
              onClick={toggleTheme}
              title={themeTitle}
              aria-label={themeTitle}
            >
              <ThemeIcon mode={theme} />
            </button>
            <Navbar.Toggle
              aria-controls="offcanvasNavbar-expand-lg"
              onClick={() => setShowOffcanvas(true)}
            />
          </div>

          <Navbar.Offcanvas
            id="offcanvasNavbar-expand-lg"
            aria-labelledby="offcanvasNavbarLabel-expand-lg"
            show={showOffcanvas}
            onHide={() => setShowOffcanvas(false)}
            placement="end"
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title id="offcanvasNavbarLabel-expand-lg" className="editorial-heading">
                {name}
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body className="align-items-lg-center">
              <div className="d-lg-none mb-3">
                <CommandTrigger
                  compact
                  onClick={() => {
                    setShowOffcanvas(false);
                    setCmdOpen(true);
                  }}
                />
              </div>

              <Nav className="mx-lg-auto gap-1">
                {navItems.map((item) => (
                  <Nav.Link
                    key={item.href}
                    href={item.href}
                    as={Link}
                    active={isActive(item.href)}
                    className={`swiss-nav-link ${isActive(item.href) ? 'active' : ''}`}
                    onClick={() => setShowOffcanvas(false)}
                  >
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>

              <div className="swiss-nav-tools d-none d-lg-flex">
                <CommandTrigger onClick={() => setCmdOpen(true)} />
                <button
                  type="button"
                  className="theme-cycle-btn"
                  onClick={toggleTheme}
                  title={themeTitle}
                  aria-label={themeTitle}
                >
                  <ThemeIcon mode={theme} />
                </button>
              </div>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
