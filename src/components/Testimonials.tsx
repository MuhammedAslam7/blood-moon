// Testimonials.jsx — Grid of customer review cards with star ratings and avatar initials

import { testimonials } from "./data";
import {SectionEyebrow} from "./SectionEyebrow";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24" style={{ background: '#ede8dc' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <SectionEyebrow label="Traveller Reviews" />
        <h2
          className="font-cormorant font-semibold text-center leading-tight mb-3"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0c1a0e' }}
        >
          Stories from Our Travellers
        </h2>
        <p
          className="text-center font-light leading-relaxed mb-14 max-w-lg mx-auto"
          style={{ fontSize: '0.95rem', color: '#5a7060' }}
        >
          Real experiences from people who chose to travel with us.
        </p>

        {/* Review cards */}
        <div className="test-grid grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map(t => (
            <div
              key={t.id}
              className="test-card-hover bg-white rounded-xl p-7 relative overflow-hidden"
              style={{ border: '1px solid rgba(44,70,48,0.12)', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}
            >
              {/* Star rating */}
              <div className="flex gap-0.5 mb-3.5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} style={{ color: '#c8922a', fontSize: '0.9rem' }}>★</span>
                ))}
              </div>

              {/* Review text */}
              <p
                className="font-light leading-relaxed mb-5"
                style={{ fontSize: '0.92rem', color: '#2a3d2d', lineHeight: 1.75 }}
              >
                "{t.comment}"
              </p>

              {/* Reviewer info */}
              <div className="flex items-center gap-3">
                {/* Avatar initial */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 font-cormorant"
                  style={{ background: 'linear-gradient(135deg, #444, #222)', fontSize: '1.1rem' }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#0c1a0e' }}>{t.name}</div>
                  <div className="text-xs font-medium mt-0.5" style={{ color: '#4a7055' }}>📍 {t.dest}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}