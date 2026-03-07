// Destinations.jsx — Grid of destination cards with image hover zoom, show more/less toggle

import { useState } from "react";
import { destinations } from "./data";
import { SectionEyebrow } from "./SectionEyebrow";

export default function Destinations() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? destinations : destinations.slice(0, 6);

  return (
    <section id="destinations" className="py-24" style={{ background: '#f5f0e8' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <SectionEyebrow label="Explore With Us" />
        <h2
          className="font-cormorant font-semibold text-center leading-tight mb-3"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0c1a0e' }}
        >
          Destinations We Cover
        </h2>
        <p
          className="text-center font-light leading-relaxed mb-14 max-w-lg mx-auto"
          style={{ fontSize: '0.95rem', color: '#5a7060', lineHeight: 1.75 }}
        >
          Hand-picked journeys across Kerala &amp; Tamil Nadu — crafted for every kind of traveller.
        </p>

        {/* Destination cards grid */}
        <div
          className="dest-grid grid gap-5"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}
        >
          {visible.map(d => (
            <div
              key={d.id}
              className="dest-card relative rounded-xl overflow-hidden cursor-pointer transition-all duration-400"
              style={{ height: 340 }}
            >
              {/* Background image */}
              <img
                className="dest-img absolute inset-0 w-full h-full object-cover"
                src={d.img}
                alt={d.name}
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0) 20%, rgba(0,0,0,0.5) 65%, rgba(0,0,0,0.88) 100%)' }}
              />

              {/* Region badge */}
              <div
                className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                style={{
                  background: 'rgba(200,146,42,0.2)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(200,146,42,0.4)',
                  color: '#e0aa40',
                  letterSpacing: '0.14em',
                  fontSize: '0.58rem',
                }}
              >
                {d.region}
              </div>

              {/* Card content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h4
                  className="font-cormorant font-semibold text-white mb-1 leading-tight"
                  style={{ fontSize: '1.4rem' }}
                >
                  {d.name}
                </h4>
                <div className="dest-divider" />
                <p
                  className="text-sm leading-relaxed mb-2.5"
                  style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem' }}
                >
                  {d.description}
                </p>
                <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#e0aa40' }}>
                  📍 {d.bestFor}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show more / less toggle */}
        {destinations.length > 6 && (
          <div className="flex justify-center mt-12">
            <button
              className="inline-flex items-center gap-2 px-8 py-3 text-xs font-bold uppercase tracking-widest rounded border border-black bg-transparent cursor-pointer transition-all duration-200"
              style={{ color: '#0a0a0a', letterSpacing: '0.14em' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#0a0a0a'; e.currentTarget.style.color = '#f5f0e8'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0a0a0a'; }}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? '↑ Show Less' : `Show All ${destinations.length} Destinations ↓`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}