// Footer.jsx — Dark footer with brand info, social icons, links, and contact details

import { contactInfo } from "./data";


// Social icon button component (internal to Footer)
function SocialIcon({ href, title, children }: { href: string; title: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      className="w-10 h-10 rounded-xl flex items-center justify-center no-underline transition-all duration-200"
      style={{
        background: 'rgba(255,255,255,0.07)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(245,240,232,0.65)',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(200,146,42,0.2)'; e.currentTarget.style.color = '#e0aa40'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(245,240,232,0.65)'; }}
    >
      <svg viewBox="0 0 24 24" style={{ width: 17, height: 17, fill: 'currentColor', display: 'block' }}>
        {children}
      </svg>
    </a>
  );
}

export default function Footer() {
  const companyLinks = ['About Us', 'Careers', 'Blog', 'Press'];
  const supportLinks = ['FAQ', 'Contact Us', 'Booking Help', 'Terms & Conditions'];

  return (
    <footer id="contact" className="pt-18" style={{ background: '#111111', color: '#f5f0e8', paddingTop: 72 }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Main grid */}
        <div
          className="footer-grid grid gap-10 mb-14"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}
        >

          {/* ── Brand column ── */}
          <div>
            <div className="font-cormorant font-bold text-2xl mb-1.5" style={{ color: '#f5f0e8' }}>
              Blood Moon Holidays
            </div>
            <div
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: '#c8922a', letterSpacing: '0.22em' }}
            >
              Crafting Journeys Beyond Ordinary
            </div>
            <p
              className="text-sm font-light leading-relaxed"
              style={{ color: 'rgba(245,240,232,0.45)', lineHeight: 1.75, fontSize: '0.83rem' }}
            >
              Discover unforgettable journeys under the mystique of the blood moon. Your dream destination is closer than you think.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 mt-5 flex-wrap">

              {/* Instagram */}
              <SocialIcon href="https://www.instagram.com/blood_moon_holidays" title="Instagram">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </SocialIcon>

              {/* Facebook */}
              <SocialIcon href="#" title="Facebook">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </SocialIcon>

              {/* YouTube */}
              <SocialIcon href="#" title="YouTube">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </SocialIcon>

              {/* WhatsApp */}
              <SocialIcon href="https://wa.me/917994401151" title="WhatsApp">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </SocialIcon>
            </div>
          </div>

          {/* ── Company links ── */}
          <div>
            <div
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.2em' }}
            >
              Company
            </div>
            {companyLinks.map(l => (
              <a
                key={l}
                href="#"
                className="footer-link-hover block no-underline mb-2.5"
                style={{ fontSize: '0.83rem', color: 'rgba(245,240,232,0.55)' }}
              >
                {l}
              </a>
            ))}
          </div>

          {/* ── Support links ── */}
          <div>
            <div
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.2em' }}
            >
              Support
            </div>
            {supportLinks.map(l => (
              <a
                key={l}
                href={l === 'FAQ' ? '#faq' : '#'}
                className="footer-link-hover block no-underline mb-2.5"
                style={{ fontSize: '0.83rem', color: 'rgba(245,240,232,0.55)' }}
              >
                {l}
              </a>
            ))}
          </div>

          {/* ── Contact info ── */}
          <div>
            <div
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.2em' }}
            >
              Get in Touch
            </div>
            {contactInfo.map(c => (
              <a
                key={c.label}
                href={c.href}
                className="flex items-center gap-2.5 no-underline mb-3 transition-colors duration-200"
                style={{ fontSize: '0.83rem', color: 'rgba(245,240,232,0.55)' }}
                onMouseEnter={e => e.currentTarget.style.color = '#e0aa40'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.55)'}
              >
                <span
                  className="flex-shrink-0 flex items-center justify-center rounded-lg text-xs"
                  style={{ width: 28, height: 28, background: 'rgba(200,146,42,0.12)' }}
                >
                  {c.icon}
                </span>
                <span style={{ wordBreak: 'break-all' }}>{c.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex items-center justify-between flex-wrap gap-3 py-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p style={{ fontSize: '0.75rem', color: 'rgba(245,240,232,0.28)' }}>
            © 2025 Blood Moon Holidays. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a
                key={l}
                href="#"
                className="no-underline transition-colors duration-200"
                style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.28)' }}
                onMouseEnter={e => e.currentTarget.style.color = '#e0aa40'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.28)'}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}