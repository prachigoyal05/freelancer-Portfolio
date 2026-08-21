import { Fragment } from "react";
import { motion } from "framer-motion";
import { services } from "../data/services";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32 border-y border-line/60">
      <div className="container-px mx-auto">
        <SectionHeading
          eyebrow="Services"
          title="What I build."
          description="Websites, booking systems and custom tools — built to fit your business."
        />

        <Reveal delay={0.15}>
          <div className="mt-14 md:mt-20 flex flex-wrap items-center gap-y-4">
            {services.map((service, i) => (
              <Fragment key={service}>
                <motion.div
                  whileHover={{ y: -3, borderColor: "var(--color-copper)" }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-2.5 rounded-full border border-line px-5 py-3 text-sm md:text-base text-bone whitespace-nowrap"
                >
                  <span className="font-display italic text-copper text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {service}
                </motion.div>
                {i < services.length - 1 && (
                  <span aria-hidden className="text-copper/60 text-lg mx-3 md:mx-4">
                    →
                  </span>
                )}
              </Fragment>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
