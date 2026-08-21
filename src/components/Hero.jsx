import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import MagneticButton from "./MagneticButton";
import heroLaptop from "../assets/personal/hero-laptop.jpeg";

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const sectionRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 65, damping: 20, mass: 0.6 });
  const springY = useSpring(my, { stiffness: 65, damping: 20, mass: 0.6 });

  const imageX = useTransform(springX, (v) => v * 10);
  const imageY = useTransform(springY, (v) => v * 10);
  const imageRotate = useTransform(springX, (v) => v * 1.5);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-24 md:pb-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[38rem] h-[38rem] rounded-full bg-copper/[0.06] blur-[140px]" />
      </div>

      <div className="container-px mx-auto relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
        {/* copy — kept deliberately short */}
        <div className="lg:col-span-5 relative z-20">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2.5 text-xs md:text-sm tracking-[0.2em] uppercase text-copper font-medium mb-8 px-4 py-2 rounded-full border border-copper/30 bg-copper/[0.08]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-copper" />
            Available for Projects
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="font-display text-[2.5rem] leading-[1.05] sm:text-6xl md:text-[4.4rem] lg:text-[3.6rem] xl:text-[4.6rem] xl:leading-[1.02] text-bone text-balance"
          >
            Hi, I'm a
            <br />
            <span className="italic text-copper">Full Stack Web Developer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: EASE }}
            className="mt-8 max-w-sm text-base md:text-lg text-bone-muted leading-relaxed text-balance"
          >
            Modern websites, built to grow your business.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: EASE }}
            className="mt-12 flex items-center gap-8"
          >
            <MagneticButton
              href="#work"
              className="group inline-flex items-center justify-center gap-2 bg-copper text-ink px-8 py-4 rounded-full text-sm tracking-wide font-medium hover:bg-copper-soft transition-colors duration-300"
            >
              View My Work
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </MagneticButton>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 text-sm text-bone-dim hover:text-copper transition-colors duration-300"
            >
              Start a Project
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>

        {/* a single, grounded visual — no scattered pieces */}
        <div className="lg:col-span-7 relative flex justify-center lg:justify-end">
          <motion.div
            style={{ x: imageX, y: imageY, rotate: imageRotate }}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
            className="relative w-full max-w-2xl aspect-[4/3] rounded-2xl overflow-hidden border border-line shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75)]"
          >
            <img
              src={heroLaptop}
              alt="Laptop displaying a modern website design"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
