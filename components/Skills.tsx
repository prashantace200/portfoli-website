"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";

/* Duplicate skills for seamless loop */
const marqueeItems = [...skills, ...skills];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 font-label">
            Expertise & Toolkit
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-4">
            Skills
          </h2>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto font-body">
            A curated set of capabilities spanning AI strategy, data platforms, and modern product tooling.
          </p>
        </motion.div>
      </div>

      {/* Marquee row */}
      <div className="relative mb-10">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, #f7f9fb 0%, transparent 100%)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(270deg, #f7f9fb 0%, transparent 100%)" }} />

        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {marqueeItems.map((skill, i) => (
            <span
              key={i}
              className="shrink-0 px-6 py-3 bg-surface-container-lowest rounded-[0.75rem] border border-outline-variant/20 text-sm font-semibold text-on-surface font-label whitespace-nowrap hover:border-primary hover:text-primary hover:bg-primary-fixed/20 transition-all duration-200 cursor-default"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Second row — reverse direction */}
      <div className="relative mb-16">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, #f7f9fb 0%, transparent 100%)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(270deg, #f7f9fb 0%, transparent 100%)" }} />

        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          {[...marqueeItems].reverse().map((skill, i) => (
            <span
              key={i}
              className="shrink-0 px-6 py-3 bg-primary-fixed/40 rounded-[0.75rem] border border-primary/10 text-sm font-semibold text-on-primary-fixed font-label whitespace-nowrap hover:bg-primary/10 hover:border-primary/30 transition-all duration-200 cursor-default"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Static grid of tags (for click interaction feel) */}
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
          className="flex flex-wrap justify-center gap-3"
        >
          {skills.map((skill, i) => (
            <motion.button
              key={skill}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
              }}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="px-5 py-2.5 bg-surface-container-lowest rounded-[0.75rem] border border-outline-variant/20 text-sm font-semibold text-on-surface font-label hover:border-primary hover:text-primary hover:shadow-md hover:shadow-primary/10 transition-all duration-200"
            >
              {skill}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
