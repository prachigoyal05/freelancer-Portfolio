import { motion } from "framer-motion";
import Reveal from "./Reveal";
import aboutLaptop from "../assets/personal/about-laptop.jpg";

const POINTS = ["Custom", "Responsive", "Built around your business"];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-surface/40 border-y border-line/60">
      <div className="container-px mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <Reveal y={40} className="lg:col-span-5 order-2 lg:order-1">
          <motion.div
            initial={{ rotate: -1.5 }}
            whileHover={{ rotate: 0, scale: 1.015 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] max-w-sm mx-auto lg:mx-0 rounded-2xl border border-line overflow-hidden bg-ink-soft shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
          >
            <img
              src={aboutLaptop}
              alt="A laptop displaying a dark, modern website design"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs tracking-[0.2em] uppercase text-bone">
              <span>Prachi Goyal</span>
              <span className="text-copper">Est. Freelance</span>
            </div>
          </motion.div>
        </Reveal>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <Reveal>
            <span className="flex items-center gap-3 text-xs md:text-sm tracking-[0.25em] uppercase text-copper font-medium mb-6">
              <span className="h-px w-8 bg-copper/60" />
              About Me
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.2] text-bone text-balance mb-8 max-w-xl">
              I turn business ideas into clean, working websites — built
              around what you actually need.
            </h2>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="flex flex-wrap gap-3">
              {POINTS.map((point) => (
                <span
                  key={point}
                  className="text-sm text-bone-dim border border-line rounded-full px-4 py-2"
                >
                  {point}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
