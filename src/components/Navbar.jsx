import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-line/70" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container-px mx-auto flex items-center justify-between h-20 md:h-24">
        <a href="#top" className="font-display text-lg md:text-xl tracking-wide text-bone">
          PRACHI <span className="text-copper">GOYAL</span>
        </a>

        <ul className="hidden md:flex items-center gap-10">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm tracking-wide text-bone-dim hover:text-copper transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:inline-flex items-center gap-2 text-sm tracking-wide border border-copper/50 text-bone px-5 py-2.5 rounded-full hover:bg-copper hover:text-ink hover:border-copper transition-colors duration-300"
        >
          Start a Project
        </motion.a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative w-9 h-9 flex flex-col justify-center items-center gap-[6px]"
        >
          <span
            className={`block h-px w-6 bg-bone transition-transform duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-bone transition-transform duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          open ? "max-h-96 border-b border-line/70" : "max-h-0"
        }`}
      >
        <ul className="container-px py-6 flex flex-col gap-5 bg-ink/95">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-bone-dim hover:text-copper transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 text-sm border border-copper/50 text-bone px-5 py-2.5 rounded-full mt-2"
            >
              Start a Project
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
