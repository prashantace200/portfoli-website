"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";

const skillIcons: Record<string, string> = {
  "AI Product Strategy":    "strategy",
  "Agent Systems":          "smart_toy",
  "LLM Applications":       "psychology",
  "Recommendation Systems": "recommend",
  "Chatbots":               "chat",
  "Product Growth":         "trending_up",
  "Analytics":              "bar_chart",
  "Tableau":                "stacked_bar_chart",
  "GA4":                    "analytics",
  "WebEngage":              "campaign",
  "Salesforce":             "cloud",
  "SQL":                    "database",
  "Python":                 "code",
  "Figma":                  "brush",
};

/* Triple-duplicate for a seamless infinite loop */
const marqueeItems = [...skills, ...skills, ...skills];

function Tag({
  skill,
  variant = "light",
}: {
  skill: string;
  variant?: "light" | "accent";
}) {
  return (
    <span
      className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-[0.75rem] text-sm font-semibold font-label whitespace-nowrap cursor-default select-none transition-colors duration-200 ${
        variant === "accent"
          ? "bg-primary-fixed/50 border border-primary/15 text-on-primary-fixed hover:bg-primary/10 hover:border-primary/40 hover:text-primary"
          : "bg-surface-container-lowest border border-outline-variant/20 text-on-surface hover:border-primary/50 hover:text-primary hover:bg-primary-fixed/20"
      }`}
    >
      <span
        className="material-symbols-outlined text-[1.05rem] leading-none text-primary/50"
        style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
      >
        {skillIcons[skill] ?? "star"}
      </span>
      {skill}
    </span>
  );
}

function MarqueeRow({
  items,
  direction,
  duration,
  variant = "light",
}: {
  items: string[];
  direction: "left" | "right";
  duration: number;
  variant?: "light" | "accent";
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, #f7f9fb 0%, transparent 100%)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(270deg, #f7f9fb 0%, transparent 100%)" }} />

      <div
        className={`flex gap-4 py-2 w-max ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{
          animationDuration: `${duration}s`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {items.map((skill, i) => (
          <Tag key={i} skill={skill} variant={variant} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-32 overflow-hidden">
      {/* Header */}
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

      {/* Marquee row 1 — left */}
      <div className="mb-4">
        <MarqueeRow items={marqueeItems} direction="left" duration={60} variant="light" />
      </div>

      {/* Marquee row 2 — right */}
      <div className="mb-16">
        <MarqueeRow
          items={[...marqueeItems].reverse()}
          direction="right"
          duration={70}
          variant="accent"
        />
      </div>

      {/* Static tag grid */}
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          className="flex flex-wrap justify-center gap-3"
        >
          {skills.map((skill) => (
            <motion.button
              key={skill}
              variants={{
                hidden: { opacity: 0, scale: 0.82 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
                },
              }}
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-container-lowest rounded-[0.75rem] border border-outline-variant/20 text-sm font-semibold text-on-surface font-label hover:border-primary hover:text-primary hover:shadow-md hover:shadow-primary/10 transition-all duration-200"
            >
              <span
                className="material-symbols-outlined text-[1.05rem] leading-none text-primary/50"
                style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}
              >
                {skillIcons[skill] ?? "star"}
              </span>
              {skill}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
