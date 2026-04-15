"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { experience, stats } from "@/lib/data";

/* ---------- Animated counter ---------- */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState<number | null>(0);

  const featuredStats = stats.slice(0, 2);

  return (
    <section id="experience" className="bg-surface py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left — title + stats */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 font-label">
              Career Journey
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-8 leading-tight">
              Experience
            </h2>

            {/* Stats */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/20 space-y-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-5 font-label">
                Key Metrics
              </p>
              {featuredStats.map((stat, i) => (
                <div
                  key={stat.value}
                  className={`${i < featuredStats.length - 1 ? "border-b border-outline-variant/20 pb-5 mb-5" : ""}`}
                >
                  <p className="text-3xl font-extrabold text-primary font-headline mb-1">
                    {stat.prefix ?? ""}
                    <Counter
                      target={parseInt(stat.raw ?? stat.value.replace(/\D/g, ""))}
                      suffix={stat.suffix ?? ""}
                    />
                  </p>
                  <p className="text-xs text-on-surface-variant font-body leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Extra stats */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              {stats.slice(2, 4).map((stat) => (
                <motion.div
                  key={stat.value}
                  whileHover={{ y: -3 }}
                  className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/20 cursor-default"
                >
                  <p className="text-xl font-extrabold text-primary font-headline">
                    {stat.prefix ?? ""}
                    <Counter
                      target={parseInt(stat.raw ?? stat.value.replace(/\D/g, ""))}
                      suffix={stat.suffix ?? ""}
                    />
                  </p>
                  <p className="text-xs text-on-surface-variant font-body mt-1 leading-snug">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — accordion cards */}
          <div className="lg:col-span-8 space-y-3">
            {experience.map((item, index) => {
              const isOpen = expanded === index;
              return (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    delay: 0.1 + index * 0.08,
                  }}
                  className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? "border-primary/30 bg-surface-container-lowest shadow-md shadow-primary/5"
                      : "border-outline-variant/20 bg-surface-container-lowest hover:border-outline-variant/40"
                  }`}
                >
                  {/* Header */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : index)}
                    className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 group"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <h3 className="text-base font-bold text-on-surface font-headline">
                          {item.company}
                        </h3>
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full font-label ${
                            item.badge === "Current"
                              ? "bg-primary text-white"
                              : "bg-surface-container text-on-surface-variant"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-sm text-primary font-medium font-body">{item.role}</p>
                      <p className="text-xs text-outline mt-1 font-label">{item.period}</p>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="material-symbols-outlined text-outline shrink-0 mt-1 group-hover:text-primary transition-colors"
                    >
                      expand_more
                    </motion.span>
                  </button>

                  {/* Expandable content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="overflow-hidden"
                      >
                        <ul className="px-6 pb-6 pt-2 border-t border-outline-variant/10 space-y-2.5">
                          {item.highlights.map((h, hi) => (
                            <motion.li
                              key={hi}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: hi * 0.04, duration: 0.3 }}
                              className="flex items-start gap-3 text-sm text-on-surface-variant font-body"
                            >
                              <span className="material-symbols-outlined text-primary text-base mt-0.5 shrink-0">
                                arrow_forward
                              </span>
                              {h}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
