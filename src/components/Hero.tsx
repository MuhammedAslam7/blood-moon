// Hero.jsx — Full-screen hero with auto-sliding background images, CTA buttons, arrows, dots

import { useState, useEffect } from "react";
import { heroSlides } from "./data";

export default function Hero() {
  const [cur, setCur] = useState(0);

  // Auto-advance slides every 4.5 seconds
  useEffect(() => {
    const t = setInterval(() => setCur(p => (p + 1) % heroSlides.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ height: '100vh', minHeight: 600, marginTop: 100 }}
    >

      {/* ── Background Slides ── */}
      {heroSlides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide${i === cur ? ' active' : ' inactive'}`}
          style={{ backgroundImage: `url(${s.img})` }}
        />
      ))}

      {/* Decorative glow */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '20%', left: '60%', width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(200,146,42,0.12) 0%, transparent 70%)',
          transform: 'translateX(-50%)',
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(160deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 50%, rgba(80,20,20,0.35) 100%)' }}
      />

      {/* ── Main Content ── */}
      <div className="relative z-10 text-center px-6 w-full max-w-3xl mx-auto">

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2.5 mb-6">
          <span className="w-7 h-px opacity-70" style={{ background: '#e0aa40' }} />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: '#e0aa40', letterSpacing: '0.2em' }}
          >
            Blood Moon Holidays — Kerala &amp; Beyond
          </span>
          <span className="w-7 h-px opacity-70" style={{ background: '#e0aa40' }} />
        </div>

        {/* Heading */}
        <h1
          className="font-cormorant font-semibold leading-tight text-white mb-4"
          style={{ fontSize: 'clamp(2.4rem, 8vw, 5.5rem)', letterSpacing: '-0.01em' }}
        >
          Your Journey,<br />
          <em style={{ color: '#e0aa40' }}>Our Expertise</em>
        </h1>

        {/* Subtitle from current slide */}
        <p
          className="font-dm font-light leading-relaxed mb-10 mx-auto"
          style={{ fontSize: 'clamp(0.85rem, 2vw, 1.1rem)', color: 'rgba(245,240,232,0.8)', letterSpacing: '0.02em', maxWidth: 480 }}
        >
          {heroSlides[cur].subtitle} — {heroSlides[cur].location}
        </p>

        {/* CTA Buttons */}
        <div className="hero-btns flex gap-3.5 justify-center flex-wrap">
          <a
            href="https://wa.me/917994401151"
            className="px-8 py-3.5 text-xs font-bold uppercase tracking-widest rounded no-underline transition-all duration-200"
            style={{ background: '#c8922a', color: '#0c1a0e', letterSpacing: '0.14em' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e0aa40'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(200,146,42,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#c8922a'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
          >
            Plan My Trip
          </a>
          <a
            href="#destinations"
            className="px-8 py-3.5 text-xs font-semibold uppercase tracking-widest rounded no-underline transition-all duration-200"
            style={{ background: 'transparent', color: 'white', border: '1.5px solid rgba(255,255,255,0.4)', letterSpacing: '0.14em' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'transparent'; }}
          >
            Explore Destinations
          </a>
        </div>
      </div>

      {/* ── Scroll Pulse Indicator ── */}
      <div
        className="absolute flex flex-col items-center gap-1.5 z-10"
        style={{ bottom: 80, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.5)' }}
      >
        <div
          className="scroll-pulse w-px h-11"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.4), transparent)' }}
        />
      </div>

      {/* ── Slide Dots ── */}
      <div className="absolute flex gap-2 z-10" style={{ bottom: 32, left: '50%', transform: 'translateX(-50%)' }}>
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCur(i)}
            className="border-none cursor-pointer p-0 rounded-full transition-all duration-300"
            style={{
              width: i === cur ? 22 : 6,
              height: 6,
              borderRadius: i === cur ? 3 : '50%',
              background: i === cur ? '#e0aa40' : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </div>

      {/* ── Prev / Next Arrows ── */}
      <div
        className="absolute flex justify-between z-10 pointer-events-none"
        style={{ top: '50%', transform: 'translateY(-50%)', left: 12, right: 12 }}
      >
        {[
          { label: '‹', action: () => setCur(p => (p - 1 + heroSlides.length) % heroSlides.length) },
          { label: '›', action: () => setCur(p => (p + 1) % heroSlides.length) },
        ].map(({ label, action }) => (
          <button
            key={label}
            onClick={action}
            className="pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer transition-all duration-200 text-lg"
            style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,146,42,0.5)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}