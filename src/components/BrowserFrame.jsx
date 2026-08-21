export default function BrowserFrame({ src, alt, label, className = "", imgClassName = "" }) {
  return (
    <div
      className={`rounded-xl md:rounded-2xl overflow-hidden border border-line bg-surface shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="flex items-center gap-3 px-3.5 md:px-4 h-8 md:h-9 border-b border-line bg-surface-2/70">
        <span className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-bone-muted/25" />
          <span className="w-2 h-2 rounded-full bg-bone-muted/25" />
          <span className="w-2 h-2 rounded-full bg-bone-muted/25" />
        </span>
        {label && (
          <span className="text-[0.65rem] tracking-[0.1em] uppercase text-bone-muted/70 truncate">{label}</span>
        )}
      </div>
      <div className="relative">
        <img src={src} alt={alt} className={`w-full h-auto block ${imgClassName}`} loading="lazy" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
      </div>
    </div>
  );
}
