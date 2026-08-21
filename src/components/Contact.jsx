import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";

const EMAIL = "prachigoyal468@gmail.com";
const WHATSAPP_HREF = "https://wa.me/917681958504";
const WHATSAPP_LABEL = "+91 76819 58504";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] rounded-full bg-copper/[0.05] blur-[160px]" />
      </div>

      <div className="container-px mx-auto relative text-center flex flex-col items-center">
        <Reveal>
          <span className="flex items-center gap-3 text-xs md:text-sm tracking-[0.25em] uppercase text-copper font-medium mb-8">
            <span className="h-px w-8 bg-copper/60" />
            Contact
            <span className="h-px w-8 bg-copper/60" />
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[1.05] text-bone text-balance">
            Have a project in mind?
            <br />
            Let's <span className="italic text-copper">build it.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <MagneticButton
            href={`mailto:${EMAIL}?subject=New%20project%20enquiry`}
            className="mt-12 inline-flex items-center gap-2 bg-copper text-ink px-9 py-4 rounded-full text-sm tracking-wide font-medium hover:bg-copper-soft transition-colors duration-300"
          >
            Start a Project
            <span aria-hidden>→</span>
          </MagneticButton>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex items-center gap-4 text-sm text-bone-muted">
            <a href={`mailto:${EMAIL}`} className="hover:text-copper transition-colors">
              {EMAIL}
            </a>
            <span className="text-line">•</span>
            <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="hover:text-copper transition-colors">
              WhatsApp — {WHATSAPP_LABEL}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
