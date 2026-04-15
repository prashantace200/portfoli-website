"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { about } from "@/lib/data";

const chips = ["Edtech", "Robotics", "AI Systems", "Agent Workflows", "Product Growth"];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  // Card tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 20 });
  const springY = useSpring(y, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <section id="about" className="bg-surface-container-low py-24">
      <div className="max-w-7xl mx-auto px-8" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Image / card */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={reset}
              style={{ rotateX, rotateY, transformPerspective: 800 }}
              className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-50 to-purple-100 relative overflow-hidden group cursor-default"
            >
              {/* Animated blobs */}
              <motion.div
                className="absolute w-64 h-64 rounded-full bg-primary/15 blur-3xl"
                animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                style={{ top: "10%", left: "10%" }}
              />
              <motion.div
                className="absolute w-48 h-48 rounded-full bg-tertiary/20 blur-3xl"
                animate={{ x: [0, -20, 0], y: [0, 25, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                style={{ bottom: "10%", right: "10%" }}
              />

              {/* Center content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full gap-5 p-8">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-2xl shadow-primary/30"
                >
                  <span className="material-symbols-outlined text-white text-5xl">person</span>
                </motion.div>
                <div className="text-center">
                  <p className="font-headline font-bold text-on-surface text-xl">Prashant Ranjan</p>
                  <p className="text-on-surface-variant text-sm font-body mt-1">AI Product Manager</p>
                </div>

                {/* Floating badges */}
                <motion.div
                  className="absolute top-6 right-6 px-3 py-1.5 bg-white/80 backdrop-blur rounded-full text-xs font-bold text-primary shadow-md"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  6 Years Exp
                </motion.div>
                <motion.div
                  className="absolute bottom-6 left-6 px-3 py-1.5 bg-white/80 backdrop-blur rounded-full text-xs font-bold text-on-surface shadow-md"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                >
                  AI-First PM
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4 font-label">
              The Vision
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface font-headline mb-6 leading-tight">
              {about.tagline}
            </h2>
            <p className="text-base md:text-lg text-on-surface-variant font-body leading-relaxed">
              {about.description}
            </p>

            {/* Chips */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {chips.map((chip, i) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.3 }}
                  whileHover={{ scale: 1.06, y: -2 }}
                  className="px-4 py-1.5 bg-primary-fixed text-on-primary-fixed text-xs font-semibold rounded-full font-label cursor-default"
                >
                  {chip}
                </motion.span>
              ))}
            </div>

            {/* CTA row */}
            <div className="mt-10 flex flex-wrap gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-[0.75rem] text-sm hover:shadow-lg hover:shadow-primary/25 transition-shadow"
              >
                <span className="material-symbols-outlined text-sm">mail</span>
                Let&apos;s Connect
              </motion.a>
              <motion.a
                href="#experience"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border border-outline-variant text-on-surface font-semibold px-6 py-3 rounded-[0.75rem] text-sm hover:border-primary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-sm">work_history</span>
                View Experience
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
