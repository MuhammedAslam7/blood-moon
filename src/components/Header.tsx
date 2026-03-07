'use client';

import { Mail, Phone, Menu, X, ChevronRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('scroll', onScroll);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { href: '#destinations', label: 'Destinations' },
    { href: '#why', label: 'Why Us' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@300;400;500;600&display=swap');

        :root {
          --navy: #0f2044;
          --navy-mid: #1a3360;
          --navy-light: #1e3a6e;
          --navy-hover-bg: #f0f4ff;
          --gold: #b8922a;
          --gold-light: #d4a843;
          --white: #ffffff;
          --off-white: #f8f9fc;
          --border: #e4e8f0;
          --text-body: #334155;
          --text-muted: #64748b;
        }

        .bm-header * { box-sizing: border-box; }
        .bm-header { font-family: 'Inter', sans-serif; }

        /* ── TOP BAR ── */
        .bm-topbar {
          background: var(--navy);
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .bm-topbar-inner {
          max-width: 80rem;
          margin: 0 auto;
          padding: 8px 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
        }
        @media (min-width: 640px) {
          .bm-topbar-inner {
            flex-direction: row;
            justify-content: space-between;
            padding: 7px 1.5rem;
          }
        }
        @media (min-width: 1024px) {
          .bm-topbar-inner { padding: 10px 2rem; }
        }

        .bm-contact-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 6px 20px;
        }
        @media (min-width: 640px) { .bm-contact-group { justify-content: flex-start; } }

        .bm-contact-link {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.01em;
          color: rgba(255,255,255,0.9);
          text-decoration: none;
          transition: color 0.2s;
        }
        .bm-contact-link:hover { color: var(--gold-light); }

        .bm-contact-icon {
          width: 20px; height: 20px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.1);
          flex-shrink: 0;
          transition: background 0.2s;
        }
        .bm-contact-link:hover .bm-contact-icon { background: rgba(184,146,42,0.3); }

        .bm-vdivider {
          width: 1px; height: 12px;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
          display: none;
        }
        @media (min-width: 640px) { .bm-vdivider { display: block; } }

        .bm-tagline {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-size: 0.75rem;
          color: rgba(184,146,42,0.7);
          letter-spacing: 0.04em;
          display: none;
        }
        @media (min-width: 1024px) { .bm-tagline { display: block; } }

        /* ── MAIN NAV ── */
        .bm-mainnav {
          background: var(--white);
          border-bottom: 1px solid var(--border);
          transition: box-shadow 0.3s ease;
        }
        .bm-mainnav.scrolled {
          box-shadow: 0 2px 20px rgba(15,32,68,0.1), 0 1px 4px rgba(15,32,68,0.06);
        }

        .bm-mainnav-inner {
          max-width: 80rem;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 66px;
        }
        @media (min-width: 640px) { .bm-mainnav-inner { height: 74px; padding: 0 1.5rem; } }
        @media (min-width: 1024px) { .bm-mainnav-inner { padding: 0 2rem; } }

        /* Logo */
        .bm-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .bm-logo-img-wrap {
          border-radius: 10px;
          overflow: hidden;
          transition: box-shadow 0.3s, border-color 0.3s;
        }
        .bm-logo:hover .bm-logo-img-wrap {
          box-shadow: 0 4px 16px rgba(15,32,68,0.14);
          border-color: rgba(15,32,68,0.2);
        }
        .bm-logo-img {
          display: block;
          height: 42px;
          width: auto;
          object-fit: contain;
        }
        @media (min-width: 640px) { .bm-logo-img { height: 50px; } }

        /* Desktop nav links */
        .bm-desknav {
          display: none;
          align-items: center;
          gap: 4px;
        }
        @media (min-width: 768px) { .bm-desknav { display: flex; } }

        .bm-navlink {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 6px 14px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-body);
          text-decoration: none;
          border-radius: 6px;
          transition: color 0.2s, background 0.2s;
        }
        .bm-navlink::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 14px; right: 14px;
          height: 1.5px;
          background: var(--navy);
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
        }
        .bm-navlink:hover {
          color: var(--navy);
          background: var(--navy-hover-bg);
        }
        .bm-navlink:hover::after { transform: scaleX(1); }
        .bm-navlink.active {
          color: var(--navy);
          background: var(--navy-hover-bg);
        }
        .bm-navlink.active::after { transform: scaleX(1); }

        /* Hamburger */
        .bm-hambtn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px; height: 42px;
          border-radius: 8px;
          border: 1.5px solid var(--border);
          background: var(--off-white);
          color: var(--navy);
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
        }
        .bm-hambtn:hover {
          border-color: var(--navy);
          background: var(--navy-hover-bg);
          box-shadow: 0 2px 8px rgba(15,32,68,0.1);
        }
        @media (min-width: 768px) { .bm-hambtn { display: none; } }

        /* Bottom accent line on main nav */
        .bm-navaccent {
          height: 2px;
          background: linear-gradient(90deg, var(--navy) 0%, var(--gold) 50%, var(--navy) 100%);
          opacity: 0.12;
        }

        /* ── MOBILE PANEL ── */
        .bm-mobilepanel {
          background: var(--white);
          border-top: 2px solid var(--navy);
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition: max-height 0.38s cubic-bezier(0.4,0,0.2,1), opacity 0.28s ease;
        }
        .bm-mobilepanel.open { max-height: 500px; opacity: 1; }

        .bm-mobilelink {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 20px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-body);
          border-bottom: 1px solid var(--border);
          text-decoration: none;
          transition: color 0.2s, background 0.2s, padding-left 0.25s;
        }
        .bm-mobilelink:last-of-type { border-bottom: none; }
        .bm-mobilelink:hover, .bm-mobilelink.active {
          color: var(--navy);
          background: var(--navy-hover-bg);
          padding-left: 26px;
        }
        .bm-mobilelink.active {
          border-left: 3px solid var(--navy);
        }

        .bm-mobile-contacts {
          margin: 12px 16px 16px;
          padding: 14px 16px;
          background: var(--off-white);
          border: 1px solid var(--border);
          border-radius: 8px;
          border-left: 3px solid var(--navy);
        }
        .bm-mobile-contacts-label {
          font-size: 0.58rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--navy);
          margin-bottom: 10px;
          opacity: 0.6;
        }
        .bm-mobile-clink {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--text-muted);
          text-decoration: none;
          margin-bottom: 8px;
          transition: color 0.2s;
        }
        .bm-mobile-clink:last-child { margin-bottom: 0; }
        .bm-mobile-clink:hover { color: var(--navy); }
        .bm-mobile-cicon {
          width: 22px; height: 22px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: rgba(15,32,68,0.08);
          flex-shrink: 0;
        }
      `}</style>

      <header ref={headerRef} className="bm-header" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50 }}>

        {/* ── Top Contact Bar ── */}
        <div className="bm-topbar">
          <div className="bm-topbar-inner">
            <div className="bm-contact-group">
              <a href="tel:+919061756492" className="bm-contact-link">
                <span className="bm-contact-icon">
                  <Phone style={{ width: 10, height: 10, color: 'rgba(255,255,255,0.8)' }} />
                </span>
                +91 90617 56492
              </a>
              <div style={{color: "white"}}>|</div>
              <a href="tel:+917994401151" className="bm-contact-link">
                {/* <span className="bm-contact-icon">
                  <Phone style={{ width: 10, height: 10, color: 'rgba(255,255,255,0.8)' }} />
                </span> */}
                +91 79944 01151
              </a>
              <span className="bm-vdivider" />
              <a href="mailto:Bloodmoonholidays@gmail.com" className="bm-contact-link">
                <span className="bm-contact-icon">
                  <Mail style={{ width: 10, height: 10, color: 'rgba(255,255,255,0.8)' }} />
                </span>
                Bloodmoonholidays@gmail.com
              </a>
            </div>
            <span className="bm-tagline">Crafting Journeys Beyond Ordinary</span>
          </div>
        </div>

        {/* ── Main Nav ── */}
        <div className={`bm-mainnav${scrolled ? ' scrolled' : ''}`}>
          <div className="bm-mainnav-inner">

            {/* Logo */}
            <a href="/" className="bm-logo">
              <div className="bm-logo-img-wrap">
                <img
                  src="/images/BLOOD MOON_page-0001.jpg"
                  alt="Blood Moon Holidays"
                  className="bm-logo-img"
                />
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="bm-desknav">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setActiveSection(href)}
                  className={`bm-navlink${activeSection === href ? ' active' : ''}`}
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Hamburger */}
            <button
              className="bm-hambtn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <div style={{ position: 'relative', width: 18, height: 18 }}>
                <span style={{
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'opacity 0.22s, transform 0.22s',
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'rotate(0deg)' : 'rotate(90deg)',
                }}>
                  <X size={17} />
                </span>
                <span style={{
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'opacity 0.22s, transform 0.22s',
                  opacity: menuOpen ? 0 : 1,
                  transform: menuOpen ? 'rotate(-90deg)' : 'rotate(0deg)',
                }}>
                  <Menu size={17} />
                </span>
              </div>
            </button>
          </div>

          {/* Subtle accent rule */}
          <div className="bm-navaccent" />

          {/* ── Mobile Panel ── */}
          <div className={`bm-mobilepanel${menuOpen ? ' open' : ''}`}>
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => { setActiveSection(href); setMenuOpen(false); }}
                className={`bm-mobilelink${activeSection === href ? ' active' : ''}`}
              >
                <span>{label}</span>
                <ChevronRight style={{ width: 13, height: 13, opacity: 0.3 }} />
              </a>
            ))}

            <div className="bm-mobile-contacts">
              <p className="bm-mobile-contacts-label">Contact Us</p>
              <a href="tel:+917994401151" className="bm-mobile-clink">
                <span className="bm-mobile-cicon">
                  <Phone style={{ width: 10, height: 10, color: '#0f2044' }} />
                </span>
                +91 79944 01151
              </a>
              <a href="mailto:Bloodmoonholidays@gmail.com" className="bm-mobile-clink">
                <span className="bm-mobile-cicon">
                  <Mail style={{ width: 10, height: 10, color: '#0f2044' }} />
                </span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  Bloodmoonholidays@gmail.com
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop overlay */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 40,
            background: 'rgba(15,32,68,0.45)',
            backdropFilter: 'blur(3px)',
          }}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}