// Stats.jsx — Black stats bar showing key figures (travellers, destinations, rating, experience)

import { stats } from "./data";


export function Stats() {
  return (
    <div className="bg-black">
      <div className="max-w-6xl mx-auto stats-grid">
        {stats.map((s, i) => (
          <div
            key={s.lbl}
            className="py-7 px-5 text-center"
            style={{ borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}
          >
            {/* Stat number */}
            <div
              className="font-cormorant font-bold leading-none mb-1"
              style={{ fontSize: '2.2rem', color: '#e0aa40' }}
            >
              {s.num}
            </div>

            {/* Stat label */}
            <div
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'rgba(245,240,232,0.45)', letterSpacing: '0.16em' }}
            >
              {s.lbl}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}