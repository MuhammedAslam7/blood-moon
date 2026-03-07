// FAQ.jsx — Accordion-style frequently asked questions with animated expand/collapse

import { useState } from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import { faqs } from "./data";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="py-24" style={{ background: '#f5f0e8' }}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <SectionEyebrow label="Got Questions?" />
        <h2
          className="font-cormorant font-semibold text-center leading-tight mb-3"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0c1a0e' }}
        >
          Frequently Asked Questions
        </h2>
        <p
          className="text-center font-light leading-relaxed mb-14 max-w-lg mx-auto"
          style={{ fontSize: '0.95rem', color: '#5a7060' }}
        >
          Everything you need to know before planning your trip with us.
        </p>

        {/* Accordion items */}
        {faqs.map((f, i) => (
          <div
            key={f.id}
            className="faq-item rounded-xl overflow-hidden border bg-white mb-3 transition-all duration-200"
            style={{ borderColor: 'rgba(44,70,48,0.12)' }}
          >
            {/* Question row */}
            <button
              className="faq-q-bg w-full flex items-start justify-between gap-4 px-4 sm:px-6 py-5 bg-transparent border-none cursor-pointer text-left transition-colors duration-200"
              onClick={() => setOpenId(openId === f.id ? null : f.id)}
            >
              {/* Number */}
              <span
                className="font-cormorant font-semibold flex-shrink-0 leading-snug"
                style={{ fontSize: '1.1rem', color: '#c8922a', minWidth: 28 }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Question text */}
              <span
                className="flex-1 text-sm font-semibold leading-snug text-left"
                style={{ fontSize: '0.95rem', color: '#0c1a0e' }}
              >
                {f.q}
              </span>

              {/* Toggle icon */}
              <span
                className="faq-toggle w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-base"
                style={{
                  background: openId === f.id ? '#222' : '#ede8dc',
                  color: openId === f.id ? '#f5f0e8' : '#4a7055',
                  transform: openId === f.id ? 'rotate(45deg)' : 'none',
                  transition: 'transform 0.3s, background 0.2s',
                }}
              >
                +
              </span>
            </button>

            {/* Answer — animated expand */}
            <div
              style={{
                maxHeight: openId === f.id ? 300 : 0,
                overflow: 'hidden',
                transition: 'max-height 0.38s cubic-bezier(0.4,0,0.2,1)',
              }}
            >
              <div
                className="px-4 sm:px-6 pb-5 text-sm font-light leading-relaxed"
                style={{
                  paddingLeft: 'clamp(16px, 5vw, 72px)',
                  color: '#5a7060',
                  lineHeight: 1.8,
                  fontSize: '0.88rem',
                }}
              >
                {f.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}