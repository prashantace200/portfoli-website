"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { personal } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const words = [
  "Agent Systems",
  "AI Recommendations",
  "Learner Copilots",
  "Chatbot Platforms",
  "Analytics Pipelines",
];

function TypewriterCycle() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = words[index];
    let timeout: NodeJS.Timeout;

    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index]);

  return (
    <span className="text-primary font-semibold">
      {displayed}
      <span className="animate-pulse ml-0.5 inline-block w-0.5 h-5 bg-primary align-middle" />
    </span>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const glowX = useTransform(springX, (v) => `${v}px`);
  const glowY = useTransform(springY, (v) => `${v}px`);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Mouse-tracking spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "transparent",
        }}
      >
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            left: glowX,
            top: glowY,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(81,72,215,0.4) 0%, rgba(81,72,215,0.1) 50%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#392cc1 1px, transparent 1px), linear-gradient(90deg, #392cc1 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="pointer-events-none absolute right-16 top-32 w-72 h-72 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, #392cc1 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.1, 1], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-64 bottom-32 w-40 h-40 rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, #7b2f00 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.15, 1], y: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-32 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-10">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-tertiary-fixed text-tertiary rounded-full text-xs font-bold font-label tracking-widest uppercase cursor-default"
            >
              <span
                className="material-symbols-outlined text-base leading-none"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
              AI Product Strategy
            </motion.span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl lg:text-[6.5rem] font-extrabold tracking-tighter text-on-surface font-headline leading-[0.92] mb-8"
          >
            {personal.name}
          </motion.h1>

          {/* Typewriter line */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl font-body text-on-surface-variant mb-3"
          >
            Building{" "}
            <TypewriterCycle />
          </motion.p>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-on-surface-variant/70 font-body leading-relaxed max-w-xl mb-12"
          >
            {personal.headline}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <MagneticButton href="#work" primary>
              <span className="material-symbols-outlined text-sm">grid_view</span>
              View Work
            </MagneticButton>
            <MagneticButton href="#contact">
              <span className="material-symbols-outlined text-sm">mail</span>
              Get in touch
            </MagneticButton>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            variants={itemVariants}
            className="mt-20 flex items-center gap-3 text-on-surface-variant/50"
          >
            <motion.div
              className="w-px h-8 bg-outline-variant/40"
              animate={{ scaleY: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-xs font-label uppercase tracking-widest">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function MagneticButton({
  href,
  primary,
  children,
}: {
  href: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.25);
    y.set((e.clientY - cy) * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center gap-2 font-semibold px-8 py-3.5 rounded-[0.75rem] text-sm transition-shadow duration-300 ${
        primary
          ? "bg-gradient-to-r from-primary to-primary-container text-white hover:shadow-lg hover:shadow-primary/25"
          : "border-2 border-outline-variant text-on-surface hover:border-primary hover:text-primary"
      }`}
    >
      {children}
    </motion.a>
  );
}
