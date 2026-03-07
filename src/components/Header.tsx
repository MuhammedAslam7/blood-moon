// Header.jsx — Fixed top navigation with topbar, logo, desktop nav, mobile menu

import { useState, useEffect } from "react";
import { navLinks } from "./data";
import { Mail, PhoneCall } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 font-dm">

      {/* ── Topbar ── */}
      <div className="bg-black px-4 py-2" style={{ overflowX: 'hidden' }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-y-1">
          <div className="topbar-contacts">

            {/* Phone 1 */}
            <a
              href="tel:+919061756492"
              className="flex items-center gap-1.5 text-xs font-medium no-underline transition-colors duration-200"
              style={{ color: 'rgba(245,240,232,0.82)', letterSpacing: '0.02em', whiteSpace: 'nowrap' }}
              onMouseEnter={e => e.currentTarget.style.color = '#e0aa40'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.82)'}
            >
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                style={{ background: 'rgba(200,146,42,0.18)' }}><PhoneCall className="w-4"/></span>
              <span>+91 90617 56492</span>
            </a>

            <span className="topbar-sep w-px h-2.5" style={{ background: 'rgba(255,255,255,0.12)' }} />

            {/* Phone 2 */}
            <div style={{color: "white"}}>|</div>
            <a
              href="tel:+917994401151"
              className="text-xs font-medium no-underline transition-colors duration-200"
              style={{ color: 'rgba(245,240,232,0.82)', letterSpacing: '0.02em', whiteSpace: 'nowrap' }}
              onMouseEnter={e => e.currentTarget.style.color = '#e0aa40'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.82)'}
            >
              +91 79944 01151
            </a>

            <span className="topbar-sep w-px h-2.5" style={{ background: 'rgba(255,255,255,0.12)' }} />
               <div style={{color: "white"}}>|</div>
            {/* Email */}
            <a
              href="mailto:Bloodmoonholidays@gmail.com"
              className="hidden md:flex items-center gap-1.5 text-xs font-medium no-underline transition-colors duration-200"
              style={{ color: 'rgba(245,240,232,0.82)', letterSpacing: '0.02em' }}
              onMouseEnter={e => e.currentTarget.style.color = '#e0aa40'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.82)'}
            >
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                style={{ background: 'rgba(200,146,42,0.18)' }}><Mail className="w-4"/></span>
              <span className="hidden md:inline">Bloodmoonholidays@gmail.com</span>
            </a>
          </div>

          {/* Tagline */}
          <span
            className="font-cormorant italic text-sm tracking-widest hidden lg:block"
            style={{ color: 'rgba(200,146,42,0.6)', letterSpacing: '0.06em' }}
          >
            Crafting Journeys Beyond Ordinary
          </span>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <div
        className="transition-shadow duration-300"
        style={{
          background: 'rgba(250,247,241,0.97)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(200,146,42,0.12)',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.12)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between" style={{ height: 68 }}>

          {/* Logo */}
          <a href="#" className="flex items-center gap-3 no-underline flex-shrink-0">
            <img
              style={{ width: 180, maxWidth: '55vw', height: 'auto' }}
              src="/images/BLOOD_MOON_page-0001.png"
              alt="Blood Moon Holidays"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map(n => (
              <a
                key={n.href}
                href={n.href}
                className="nav-link-anim relative px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest no-underline rounded-md transition-colors duration-200"
                style={{ color: '#1a1a1a', letterSpacing: '0.1em' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#0a0a0a'; e.currentTarget.style.background = 'rgba(200,146,42,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#1a1a1a'; e.currentTarget.style.background = 'transparent'; }}
              >
                {n.label}
              </a>
            ))}
            <a
              href="https://wa.me/917994401151"
              className="ml-2 px-5 py-2 text-xs font-semibold uppercase tracking-widest no-underline rounded-md transition-all duration-200"
              style={{ background: '#0a0a0a', color: '#f5f0e8', letterSpacing: '0.1em' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#222'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#0a0a0a'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              Book Now
            </a>
          </nav>

          {/* Hamburger */}
          <button
            className="flex md:hidden flex-col items-center justify-center gap-1 w-10 h-10 rounded-lg border bg-transparent cursor-pointer transition-colors duration-200 flex-shrink-0"
            style={{ borderColor: open ? '#c8922a' : 'rgba(200,146,42,0.2)' }}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span className="block rounded-sm transition-all duration-200"
              style={{ width: 18, height: 1.5, background: '#0a0a0a', transform: open ? 'rotate(45deg) translate(4px,4px)' : 'none' }} />
            <span className="block rounded-sm transition-all duration-200"
              style={{ width: 18, height: 1.5, background: '#0a0a0a', opacity: open ? 0 : 1 }} />
            <span className="block rounded-sm transition-all duration-200"
              style={{ width: 18, height: 1.5, background: '#0a0a0a', transform: open ? 'rotate(-45deg) translate(4px,-4px)' : 'none' }} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu${open ? ' open' : ''}`}
          style={{ background: '#f5f0e8', borderTop: '1px solid rgba(200,146,42,0.12)' }}
        >
          {navLinks.map(n => (
            <a
              key={n.href}
              href={n.href}
              className="mob-link-anim flex items-center justify-between px-6 py-4 text-xs font-semibold uppercase tracking-widest no-underline"
              style={{ color: '#1a1a1a', borderBottom: '1px solid rgba(200,146,42,0.1)', letterSpacing: '0.1em' }}
              onClick={() => setOpen(false)}
            >
              <span>{n.label}</span>
              <span style={{ opacity: 0.3, fontSize: '0.7rem' }}>›</span>
            </a>
          ))}
          <div className="px-6 py-4">
            <a
              href="https://wa.me/917994401151"
              className="flex items-center justify-center py-3 text-xs font-semibold uppercase tracking-widest no-underline rounded-md w-full"
              style={{ background: '#0a0a0a', color: '#f5f0e8', letterSpacing: '0.1em' }}
              onClick={() => setOpen(false)}
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}