// WhyUs.jsx — Dark section with feature cards and a promise block

import { features } from "./data";
import { SectionEyebrow } from "./SectionEyebrow";

export default function WhyUs() {
  return (
    <section id="why" className="py-24 relative overflow-hidden" style={{ background: '#0a0a0a' }}>

      {/* Background radial glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 80% 20%, rgba(200,146,42,0.06) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(139,26,26,0.08) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">

        {/* Section header */}
        <SectionEyebrow label="Why Choose Us" dark />
        <h2
          className="font-cormorant font-semibold text-center leading-tight mb-6"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#f5f0e8' }}
        >
          Why Blood Moon Holidays?
        </h2>
        <p
          className="font-cormorant italic font-light text-center leading-relaxed max-w-2xl mx-auto"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)', color: 'rgba(245,240,232,0.88)', marginBottom: 72 }}
        >
          We believe every journey should feel{' '}
          <strong style={{ color: '#e0aa40', fontStyle: 'normal', fontWeight: 600 }}>special</strong>,{' '}
          <strong style={{ color: '#e0aa40', fontStyle: 'normal', fontWeight: 600 }}>meaningful</strong>, and{' '}
          <strong style={{ color: '#e0aa40', fontStyle: 'normal', fontWeight: 600 }}>unforgettable</strong>{' '}
          — just like a rare Blood Moon in the night sky.
        </p>

        {/* Feature cards */}
        <div
          className="why-grid grid gap-5"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}
        >
          {features.map(f => (
            <div
              key={f.title}
              className="why-card p-8 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.13)' }}
            >
              <div
                className="why-card-title font-cormorant font-semibold mb-2.5 leading-snug transition-colors duration-200"
                style={{ fontSize: '1.2rem', color: '#f5f0e8' }}
              >
                {f.title}
              </div>
              <p
                className="font-light leading-relaxed"
                style={{ fontSize: '0.86rem', color: 'rgba(245,240,232,0.75)', lineHeight: 1.75 }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Our Promise block */}
        <div
          className="mt-16 rounded-2xl text-center relative overflow-hidden"
          style={{
            padding: 'clamp(32px, 5vw, 52px) clamp(20px, 5vw, 48px)',
            background: 'linear-gradient(135deg, rgba(139,26,26,0.4) 0%, rgba(30,30,30,0.6) 100%)',
            border: '1px solid rgba(200,146,42,0.2)',
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(200,146,42,0.06) 0%, transparent 70%)' }}
          />
          <div
            className="font-cormorant font-semibold mb-3.5 relative"
            style={{ color: '#f5f0e8', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
          >
            Our Promise to You
          </div>
          <p
            className="font-light leading-relaxed mb-7 max-w-lg mx-auto relative"
            style={{ fontSize: '1rem', color: 'rgba(245,240,232,0.65)', lineHeight: 1.8 }}
          >
            With Blood Moon Holidays, you don't just visit places — you create stories, capture emotions, and return with memories that last a lifetime.
          </p>
          <div className="flex gap-2.5 justify-center flex-wrap relative">
            {['✦ Travel under the magic', '◈ Travel with confidence', '♡ Travel with Blood Moon'].map(pill => (
              <span
                key={pill}
                className="px-4 py-2 rounded-full text-xs font-semibold tracking-wide"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'rgba(245,240,232,0.8)',
                  letterSpacing: '0.06em',
                }}
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}