'use client';

import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { useState } from 'react';

interface Destination {
  id: number;
  name: string;
  region: 'Kerala' | 'Tamil Nadu';
  image: string;
  description: string;
  bestFor: string;
}

const destinations: Destination[] = [
  { id: 1, name: 'Alappuzha (Alleppey)', region: 'Kerala', image: '/images/destinations/alappey.jpg', description: 'Backwaters, houseboats, coconut vibes', bestFor: 'Chill trip, couples, photography' },
  { id: 2, name: 'Munnar', region: 'Kerala', image: '/images/destinations/munnar.jpg', description: 'Tea gardens, misty hills, waterfalls', bestFor: 'Honeymoon, nature lovers' },
  { id: 3, name: 'Wayanad', region: 'Kerala', image: '/images/destinations/wayanad.jpg', description: 'Forests, caves, waterfalls', bestFor: 'Adventure + calm' },
  { id: 4, name: 'Thekkady', region: 'Kerala', image: '/images/destinations/thekkady.jpg', description: 'Wildlife & spice plantations', bestFor: 'Jungle experience' },
  { id: 5, name: 'Varkala', region: 'Kerala', image: '/images/destinations/varkala.jpg', description: 'Cliff beaches + cafés (unique in Kerala)', bestFor: 'Solo trips, sunsets, cafés' },
  { id: 6, name: 'Kovalam', region: 'Kerala', image: '/images/destinations/kovalam.jpg', description: 'Classic beach destination', bestFor: 'Relaxed beach holiday' },
  { id: 7, name: 'Athirappilly Waterfalls', region: 'Kerala', image: '/images/destinations/athirappilly.jpg', description: "Kerala's Niagara Falls", bestFor: 'Best during monsoon season' },
  { id: 15, name: 'Vagamon', region: 'Kerala', image: '/images/destinations/vagamon.jpg', description: 'Rolling meadows, misty hills, pine forests', bestFor: 'Calm vibes, Instagram views, paragliding' },
  { id: 8, name: 'Ooty', region: 'Tamil Nadu', image: '/images/destinations/ooty.jpg', description: 'Queen of hill stations', bestFor: 'Family trips, toy train' },
  { id: 9, name: 'Kodaikanal', region: 'Tamil Nadu', image: '/images/destinations/kodaikanal.jpg', description: 'Romantic, peaceful hill station', bestFor: 'Couples' },
  { id: 10, name: 'Madurai', region: 'Tamil Nadu', image: '/images/destinations/madurai.jpg', description: 'Cultural heart of Tamil Nadu', bestFor: 'History, temples' },
  { id: 11, name: 'Rameswaram', region: 'Tamil Nadu', image: '/images/destinations/rameswaram.jpg', description: 'Spiritual + coastal', bestFor: 'Pilgrimage, serene beaches' },
  { id: 12, name: 'Mudumalai National Park', region: 'Tamil Nadu', image: '/images/destinations/mudumalai.jpg', description: 'Wildlife safari', bestFor: 'Nature & animals' },
  { id: 13, name: 'Pondicherry', region: 'Tamil Nadu', image: '/images/destinations/pondicherry.jpg', description: 'French-style streets, cafés, beaches', bestFor: 'Chill trips, couples, café hopping' },
  { id: 14, name: 'Kanyakumari', region: 'Tamil Nadu', image: '/images/destinations/kanyakumari.jpg', description: 'Southernmost point of India', bestFor: 'Sunrise + sunset at same place' },
];

type Filter = 'All' | 'Kerala' | 'Tamil Nadu';

export default function Destinations() {
  const [activeFilter] = useState<Filter>('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = activeFilter === 'All' ? destinations : destinations.filter(d => d.region === activeFilter);
  const INITIAL_COUNT = 6;
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hasMore = filtered.length > INITIAL_COUNT;

  // const handleFilterChange = (f: Filter) => {
  //   setActiveFilter(f);
  //   setShowAll(false);
  // };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Inter:wght@300;400;500;600&display=swap');

        .dest-section {
          --navy: #0f2044;
          --navy-mid: #1a3360;
          --navy-light: #1e3a6e;
          --gold: #b8922a;
          --gold-light: #d4a843;
          --white: #ffffff;
          --off-white: #f7f8fc;
          --border: #e4e8f0;
          --text-body: #334155;
          --text-muted: #64748b;
          font-family: 'Inter', sans-serif;
        }

        /* ── Section bg ── */
        .dest-section {
          background: var(--off-white);
          padding: 80px 0 100px;
        }
        @media (min-width: 768px) { .dest-section { padding: 80px 0 120px; } }

        .dest-inner {
          max-width: 80rem;
          margin: 0 auto;
          padding: 0 1rem;
        }
        @media (min-width: 640px) { .dest-inner { padding: 0 1.5rem; } }
        @media (min-width: 1024px) { .dest-inner { padding: 0 2rem; } }

        /* ── Section header ── */
        .dest-eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 14px;
        }
        .dest-eyebrow-line {
          width: 32px; height: 1px;
          background: var(--gold);
          opacity: 0.7;
        }
        .dest-eyebrow-text {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: var(--gold);
        }

        .dest-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 5vw, 3.2rem);
          font-weight: 700;
          color: var(--navy);
          text-align: center;
          line-height: 1.15;
          margin-bottom: 10px;
        }
        .dest-subtitle {
          font-size: 0.9rem;
          color: var(--text-muted);
          text-align: center;
          max-width: 460px;
          margin: 0 auto 40px;
          line-height: 1.7;
          font-weight: 400;
        }

        /* ── Filter tabs ── */
        .dest-filters {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }

        .dest-filter-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 20px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: 100px;
          border: 1.5px solid var(--border);
          background: var(--white);
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.22s ease;
        }
        .dest-filter-btn:hover {
          border-color: var(--navy);
          color: var(--navy);
          background: #f0f4ff;
        }
        .dest-filter-btn.active {
          background: var(--navy);
          border-color: var(--navy);
          color: var(--white);
          box-shadow: 0 4px 14px rgba(15,32,68,0.25);
        }
        .dest-filter-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: currentColor;
          opacity: 0.6;
          flex-shrink: 0;
        }

        /* ── Grid ── */
        .dest-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 540px) { .dest-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .dest-grid { grid-template-columns: repeat(3, 1fr); gap: 24px; } }

        /* ── Card ── */
        .dest-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          height: 320px;
          cursor: pointer;
          box-shadow: 0 2px 12px rgba(15,32,68,0.08), 0 1px 3px rgba(15,32,68,0.06);
          transition: box-shadow 0.35s ease, transform 0.35s ease;
          background: #1a2a44;
        }
        @media (min-width: 768px) { .dest-card { height: 360px; } }
        .dest-card:hover {
          box-shadow: 0 16px 48px rgba(15,32,68,0.22), 0 4px 12px rgba(15,32,68,0.12);
          transform: translateY(-4px);
        }

        /* Image — no brightness/saturation filter, no darkening on hover */
        .dest-card-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.55s cubic-bezier(0.4,0,0.2,1);
          filter: none;
        }
        .dest-card:hover .dest-card-img {
          transform: scale(1.04);
          filter: none;
        }

        /* Gradient overlay — only at the bottom for text readability, no mid-card darkening */
        .dest-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(15,32,68,0.0) 0%,
            rgba(15,32,68,0.0) 40%,
            rgba(15,32,68,0.6) 72%,
            rgba(15,32,68,0.85) 100%
          );
        }
        .dest-card:hover .dest-card-overlay {
          background: linear-gradient(
            to bottom,
            rgba(15,32,68,0.0) 0%,
            rgba(15,32,68,0.0) 40%,
            rgba(15,32,68,0.6) 72%,
            rgba(15,32,68,0.85) 100%
          );
        }

        /* Region badge */
        .dest-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 100px;
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.25);
          color: rgba(255,255,255,0.92);
        }
        .dest-badge-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--gold-light);
          flex-shrink: 0;
        }

        /* Card content */
        .dest-card-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 22px;
        }

        .dest-card-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.2;
          margin-bottom: 6px;
          transition: color 0.25s;
        }
        @media (min-width: 768px) { .dest-card-name { font-size: 1.5rem; } }

        .dest-card-desc {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.85);
          margin-bottom: 10px;
          line-height: 1.5;
          font-weight: 400;
        }

        .dest-card-bestfor {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--gold-light);
          letter-spacing: 0.02em;
        }
        .dest-card-bestfor-icon {
          width: 14px; height: 14px;
          flex-shrink: 0;
          opacity: 0.85;
        }

        /* Gold divider on hover */
        .dest-card-divider {
          width: 0;
          height: 1.5px;
          background: linear-gradient(90deg, var(--gold), transparent);
          margin-bottom: 10px;
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
        }
        .dest-card:hover .dest-card-divider { width: 40px; }

        /* ── Show more button ── */
        .dest-showmore-wrap {
          display: flex;
          justify-content: center;
          margin-top: 52px;
        }
        .dest-showmore-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 32px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border-radius: 8px;
          border: 1.5px solid var(--navy);
          background: transparent;
          color: var(--navy);
          cursor: pointer;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .dest-showmore-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--navy);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
          z-index: 0;
        }
        .dest-showmore-btn:hover::before { transform: scaleX(1); }
        .dest-showmore-btn:hover { color: var(--white); }
        .dest-showmore-btn > * { position: relative; z-index: 1; }

        /* Count badge */
        .dest-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px; height: 22px;
          border-radius: 50%;
          font-size: 0.6rem;
          font-weight: 700;
          background: rgba(15,32,68,0.1);
          color: inherit;
          transition: background 0.25s;
        }
        .dest-showmore-btn:hover .dest-count { background: rgba(255,255,255,0.2); }
      `}</style>

      <section id="destinations" className="dest-section">
        <div className="dest-inner">

          {/* Section Header */}
          <div className="dest-eyebrow">
            <span className="dest-eyebrow-line" />
            <span className="dest-eyebrow-text">Explore With Us</span>
            <span className="dest-eyebrow-line" />
          </div>

          <h2 className="dest-title">Destinations We Cover</h2>
          <p className="dest-subtitle">
            Hand-picked journeys across Kerala & Tamil Nadu — crafted for every kind of traveller.
          </p>

          {/* Filter Tabs */}
          {/* <div className="dest-filters">
            {(['All', 'Kerala', 'Tamil Nadu'] as Filter[]).map(f => (
              <button
                key={f}
                onClick={() => handleFilterChange(f)}
                className={`dest-filter-btn${activeFilter === f ? ' active' : ''}`}
              >
                <span className="dest-filter-dot" />
                {f === 'All' ? `All (${destinations.length})` : `${f} (${destinations.filter(d => d.region === f).length})`}
              </button>
            ))}
          </div> */}

          {/* Cards Grid */}
          <div className="dest-grid">
            {visible.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>

          {/* Show More / Less */}
          {hasMore && (
            <div className="dest-showmore-wrap">
              <button
                onClick={() => setShowAll(!showAll)}
                className="dest-showmore-btn"
              >
                {showAll ? (
                  <>
                    <ChevronUp size={15} />
                    <span>Show Less</span>
                  </>
                ) : (
                  <>
                    <span>Show More</span>
                    {/* <span className="dest-count">{filtered.length - INITIAL_COUNT}</span> */}
                    <ChevronDown size={15} />
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </section>
    </>
  );
}

function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <div className="dest-card">
      <img
        src={destination.image || '/placeholder.svg'}
        alt={destination.name}
        className="dest-card-img"
      />

      <div className="dest-card-overlay" />

      {/* Region badge */}
      <div className="dest-badge">
        <span className="dest-badge-dot" />
        {destination.region}
      </div>

      {/* Content */}
      <div className="dest-card-content">
        <h4 className="dest-card-name">{destination.name}</h4>
        <div className="dest-card-divider" />
        <p className="dest-card-desc">{destination.description}</p>
        <div className="dest-card-bestfor">
          <MapPin className="dest-card-bestfor-icon" />
          {destination.bestFor}
        </div>
      </div>
    </div>
  );
}