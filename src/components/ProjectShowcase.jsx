import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import BrowserFrame from "./BrowserFrame";

export default function ProjectShowcase({ project, index }) {
  const reversed = index % 2 === 1;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  return (
    <div ref={ref} className="relative py-16 md:py-24 border-b border-line/60 last:border-b-0 overflow-hidden">
      <span
        aria-hidden
        className={`pointer-events-none select-none absolute -top-6 md:-top-10 font-display text-[7rem] md:text-[12rem] leading-none text-bone/[0.03] ${
          reversed ? "right-0" : "left-0"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* visual — the main event */}
        <Reveal
          y={40}
          className={`lg:col-span-8 ${reversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <motion.div style={{ y: parallax }} className="relative">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open the full ${project.name} website in a new tab`}
              className="group block relative"
            >
              <motion.div
                style={{ transform: `rotate(${project.tilt}deg)` }}
                whileHover={{ rotate: 0, scale: 1.015 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <BrowserFrame src={project.previewImage} alt={`${project.name} website preview`} label={project.name} />
              </motion.div>

              <span className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-20">
                <span className="inline-flex items-center gap-2 bg-bone text-ink text-sm font-medium px-5 py-2.5 rounded-full shadow-lg">
                  {project.cta}
                  <span aria-hidden>↗</span>
                </span>
              </span>

              <span
                className={`absolute top-4 z-20 text-[0.65rem] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border backdrop-blur-sm ${
                  reversed ? "left-4" : "right-4"
                } ${
                  project.status === "live"
                    ? "border-copper/50 text-copper bg-ink/60"
                    : "border-bone-muted/40 text-bone-dim bg-ink/60"
                }`}
              >
                {project.statusLabel}
              </span>
            </a>

            <div
              className={`hidden sm:block absolute -bottom-8 z-20 w-32 md:w-40 rounded-lg overflow-hidden border-4 border-ink shadow-[0_20px_50px_-16px_rgba(0,0,0,0.8)] ${
                reversed ? "-left-6 rotate-[5deg]" : "-right-6 rotate-[-5deg]"
              }`}
            >
              <img src={project.detailImage} alt="" className="w-full h-24 md:h-28 object-cover" />
            </div>
          </motion.div>
        </Reveal>

        {/* copy — kept to a single short line */}
        <div className={`lg:col-span-4 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
          <Reveal delay={0.05}>
            <span className="text-xs tracking-[0.25em] uppercase text-copper font-medium">
              {String(index + 1).padStart(2, "0")} — {project.category}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="font-display text-4xl md:text-5xl text-bone mt-4 mb-4">{project.name}</h3>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-bone-muted leading-relaxed mb-7 max-w-xs">{project.description}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex items-center gap-6 flex-wrap">
              <motion.a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 text-sm font-medium text-copper hover:text-copper-soft transition-colors"
              >
                {project.cta}
                <span aria-hidden>↗</span>
              </motion.a>
              <span className="text-xs text-bone-muted tracking-wide">{project.tech.join("  •  ")}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
