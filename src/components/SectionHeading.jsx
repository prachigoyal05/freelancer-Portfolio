import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-5 max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <Reveal>
          <span className="flex items-center gap-3 text-xs md:text-sm tracking-[0.25em] uppercase text-copper font-medium">
            <span className="h-px w-8 bg-copper/60" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-bone text-balance">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="text-bone-muted text-base md:text-lg leading-relaxed text-balance">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
