// Packages.jsx — Three pricing tier cards: Explorer, Adventurer (popular), Premium

import { packages } from "./data";
import { SectionEyebrow } from "./SectionEyebrow";

export default function Packages() {
  return (
    <section id="packages" className="py-24" style={{ background: '#ede8dc' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <SectionEyebrow label="Travel Packages" />
        <h2
          className="font-cormorant font-semibold text-center leading-tight mb-3"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0c1a0e' }}
        >
          Choose Your Journey
        </h2>
        <p
          className="text-center font-light leading-relaxed mb-14 max-w-lg mx-auto"
          style={{ fontSize: '0.95rem', color: '#5a7060' }}
        >
          Thoughtfully designed packages to match every travel style and budget.
        </p>

        {/* Package cards */}
        <div
          className="pkg-grid grid gap-5"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}
        >
          {packages.map(pkg => (
            <div
              key={pkg.name}
              className="pkg-card-hover rounded-2xl overflow-hidden border flex flex-col relative"
              style={{
                background: pkg.popular ? '#0a0a0a' : 'white',
                borderColor: pkg.popular ? '#0a0a0a' : 'rgba(44,70,48,0.12)',
              }}
            >
              {/* Most Popular badge */}
              {pkg.popular && (
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold uppercase tracking-widest"
                  style={{
                    background: '#c8922a',
                    color: '#0c1a0e',
                    borderRadius: '0 0 10px 10px',
                    letterSpacing: '0.16em',
                    fontSize: '0.58rem',
                  }}
                >
                  Most Popular
                </div>
              )}

              {/* Price header */}
              <div
                className="px-7 pt-9 pb-6"
                style={{ borderBottom: pkg.popular ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)' }}
              >
                <div
                  className="font-cormorant font-semibold text-2xl mb-3"
                  style={{ color: pkg.popular ? '#f5f0e8' : '#0c1a0e' }}
                >
                  {pkg.name}
                </div>
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-cormorant font-bold"
                    style={{ fontSize: '2.8rem', color: pkg.popular ? '#e0aa40' : '#0c1a0e' }}
                  >
                    {pkg.price}
                  </span>
                  <span className="text-sm" style={{ color: pkg.popular ? 'rgba(245,240,232,0.45)' : '#5a7060' }}>
                    {pkg.period}
                  </span>
                </div>
              </div>

              {/* Features list */}
              <div className="px-7 py-6 flex-1">
                {pkg.features.map(f => (
                  <div key={f} className="flex items-center gap-2.5 mb-3 text-sm font-normal">
                    <span
                      className="flex-shrink-0 flex items-center justify-center text-xs"
                      style={{
                        width: 18, height: 18, borderRadius: '50%',
                        background: pkg.popular ? 'rgba(200,146,42,0.2)' : 'rgba(74,112,85,0.15)',
                        color: pkg.popular ? '#e0aa40' : '#4a7055',
                      }}
                    >
                      ✓
                    </span>
                    <span style={{ color: pkg.popular ? 'rgba(245,240,232,0.7)' : '#2a3d2d' }}>{f}</span>
                  </div>
                ))}
              </div>

              {/* CTA button */}
              <div className="px-7 pb-7">
                <button
                  className="w-full py-3 rounded-lg border-none cursor-pointer text-xs font-bold uppercase tracking-widest transition-all duration-200"
                  style={{
                    background: pkg.popular ? '#c8922a' : '#0a0a0a',
                    color: pkg.popular ? '#0c1a0e' : '#f5f0e8',
                    letterSpacing: '0.12em',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = pkg.popular ? '#e0aa40' : '#222';
                    e.currentTarget.style.boxShadow = pkg.popular ? '0 6px 20px rgba(200,146,42,0.4)' : '0 6px 20px rgba(0,0,0,0.3)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = pkg.popular ? '#c8922a' : '#0a0a0a';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Select Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}