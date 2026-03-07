// SectionEyebrow.jsx — Reusable decorative label used above section headings

export function SectionEyebrow({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-3">
      <span className="w-8 h-px opacity-60" style={{ background: dark ? '#e0aa40' : '#c8922a' }} />
      <span
        className="font-dm text-xs font-bold tracking-widest uppercase"
        style={{ color: dark ? '#e0aa40' : '#c8922a', letterSpacing: '0.28em' }}
      >
        {label}
      </span>
      <span className="w-8 h-px opacity-60" style={{ background: dark ? '#e0aa40' : '#c8922a' }} />
    </div>
  );
}   