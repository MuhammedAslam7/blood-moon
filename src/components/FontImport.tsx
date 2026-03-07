// styles.js — Global CSS injected via FontImport component

const FontImport = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', sans-serif; background: #f5f0e8; overflow-x: hidden; }

    .font-cormorant { font-family: 'Cormorant Garamond', serif; }
    .font-dm { font-family: 'DM Sans', sans-serif; }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #f5f0e8; }
    ::-webkit-scrollbar-thumb { background: #4a7055; border-radius: 3px; }

    .nav-link-anim { position: relative; }
    .nav-link-anim::after {
      content: '';
      position: absolute; bottom: 4px; left: 14px; right: 14px;
      height: 1.5px; background: #c8922a;
      border-radius: 2px;
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
    }
    .nav-link-anim:hover::after { transform: scaleX(1); }

    .mobile-menu { max-height: 0; opacity: 0; overflow: hidden; transition: max-height 0.38s cubic-bezier(0.4,0,0.2,1), opacity 0.28s; }
    .mobile-menu.open { max-height: 600px; opacity: 1; }

    .hero-slide { position: absolute; inset: 0; background-size: cover; background-position: center; transition: opacity 1.2s ease; }
    .hero-slide.active { opacity: 1; }
    .hero-slide.inactive { opacity: 0; }

    @keyframes scrollPulse {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 1; }
    }
    .scroll-pulse { animation: scrollPulse 2s infinite; }

    .dest-card:hover .dest-img { transform: scale(1.05); }
    .dest-card:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(0,0,0,0.28); }
    .dest-img { transition: transform 0.6s cubic-bezier(0.4,0,0.2,1); }

    .dest-divider { width: 0; height: 1.5px; background: linear-gradient(90deg, #c8922a, transparent); margin-bottom: 8px; transition: width 0.4s cubic-bezier(0.4,0,0.2,1); }
    .dest-card:hover .dest-divider { width: 36px; }

    .why-card { position: relative; transition: all 0.35s; }
    .why-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, #c8922a, transparent); opacity: 0; transition: opacity 0.35s; border-radius: 12px 12px 0 0; }
    .why-card:hover::before { opacity: 1; }

    .faq-answer { overflow: hidden; max-height: 0; transition: max-height 0.38s cubic-bezier(0.4,0,0.2,1); }
    .faq-item.open .faq-answer { max-height: 300px; }
    .faq-item.open .faq-q-bg { background: rgba(200,146,42,0.03); }
    .faq-toggle { transition: background 0.2s, transform 0.3s; }
    .faq-item.open .faq-toggle { background: #222; color: #f5f0e8; transform: rotate(45deg); }

    .footer-link-hover { transition: color 0.2s, padding-left 0.2s; }
    .footer-link-hover:hover { color: #e0aa40; padding-left: 4px; }

    .mob-link-anim { transition: color 0.2s, padding-left 0.25s; }
    .mob-link-anim:hover { color: #0a0a0a; padding-left: 30px; }

    .pkg-card-hover { transition: transform 0.35s, box-shadow 0.35s; }
    .pkg-card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.14); }

    .test-card-hover { transition: box-shadow 0.3s, transform 0.3s; }
    .test-card-hover:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.1); transform: translateY(-3px); }

    .why-card:hover .why-card-title { color: #e0aa40; }
    .why-card:hover .why-icon { background: rgba(200,146,42,0.3); border-color: rgba(200,146,42,0.5); }
    .why-card:hover { background: rgba(255,255,255,0.11) !important; border-color: rgba(200,146,42,0.35) !important; transform: translateY(-3px); }

    .faq-item:hover, .faq-item.open { border-color: rgba(200,146,42,0.3); }
    .faq-item.open { box-shadow: 0 4px 20px rgba(0,0,0,0.07); }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
    }
    @media (max-width: 640px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .stats-grid > div { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.07); }
      .stats-grid > div:nth-child(odd) { border-right: 1px solid rgba(255,255,255,0.07) !important; }
    }

    .topbar-contacts { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
    @media (max-width: 640px) {
      .topbar-contacts { gap: 6px; }
      .topbar-sep { display: none !important; }
    }

    @media (max-width: 480px) {
      .hero-btns { flex-direction: column; align-items: center; }
      .hero-btns a { width: 100%; max-width: 260px; text-align: center; }
    }

    @media (max-width: 640px) {
      .footer-grid { grid-template-columns: 1fr !important; }
      .pkg-grid { grid-template-columns: 1fr !important; }
      .why-grid { grid-template-columns: 1fr !important; }
      .test-grid { grid-template-columns: 1fr !important; }
    }

    @media (max-width: 480px) {
      .dest-grid { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

export default FontImport;