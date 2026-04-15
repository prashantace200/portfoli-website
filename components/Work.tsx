"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { projects } from "@/lib/data";

/* ---------- 3-D tilt card wrapper ---------- */
function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={{ scale: 1.015, zIndex: 10 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.1 },
  }),
};

export default function Work() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="work" className="py-32">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 font-label">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface font-headline mb-4">
            Products I&apos;ve Built
          </h2>
          <p className="text-lg text-on-surface-variant max-w-xl font-body">
            AI systems, agent frameworks, and data-driven platforms delivering measurable business impact.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* Card 1 — large */}
          <motion.div
            custom={0} variants={reveal} initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-8"
          >
            <TiltCard className="h-full bg-surface-container-lowest rounded-3xl p-8 md:p-10 relative overflow-hidden border border-outline-variant/20 hover:shadow-xl hover:shadow-primary/5 transition-shadow duration-300 group cursor-pointer">
              {/* Watermark */}
              <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[10rem] text-on-surface/[0.04] select-none pointer-events-none group-hover:text-primary/10 group-hover:scale-110 transition-all duration-500">
                auto_awesome
              </span>
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{ background: "radial-gradient(circle at 20% 50%, rgba(57,44,193,0.04) 0%, transparent 60%)" }}
              />
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 font-label">
                  {projects[0].category}
                </p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-on-surface font-headline mb-3 tracking-tight">
                  {projects[0].title}
                </h3>
                <p className="text-on-surface-variant font-body mb-6 max-w-lg">
                  {projects[0].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {projects[0].tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-primary-fixed text-on-primary-fixed text-xs font-bold rounded-full font-label tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Card 2 — small, primary bg */}
          <motion.div
            custom={1} variants={reveal} initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-4"
          >
            <TiltCard className="h-full bg-primary rounded-3xl p-8 relative overflow-hidden cursor-pointer group">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 -mr-12 -mt-12 group-hover:scale-125 transition-transform duration-500" />
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/30 transition-colors">
                <span className="material-symbols-outlined text-white text-2xl">{projects[1].icon}</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2 font-label">
                {projects[1].category}
              </p>
              <h3 className="text-xl font-extrabold text-white font-headline mb-3 tracking-tight">
                {projects[1].title}
              </h3>
              <p className="text-white/70 text-sm font-body mb-6">
                {projects[1].description}
              </p>
              <div className="flex flex-wrap gap-2">
                {projects[1].tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full font-label">
                    {tag}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>

          {/* Card 3 — small */}
          <motion.div
            custom={2} variants={reveal} initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-4"
          >
            <TiltCard className="h-full bg-surface-container-low rounded-3xl p-8 border border-outline-variant/20 hover:shadow-xl hover:shadow-primary/5 transition-shadow duration-300 group cursor-pointer">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined text-primary text-2xl">{projects[2].icon}</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2 font-label">
                {projects[2].category}
              </p>
              <h3 className="text-xl font-extrabold text-on-surface font-headline mb-3 tracking-tight">
                {projects[2].title}
              </h3>
              <p className="text-on-surface-variant text-sm font-body mb-6">
                {projects[2].description}
              </p>

              {/* Animated progress bars */}
              <div className="space-y-3">
                {[
                  { label: "Relevance Score", val: 94 },
                  { label: "Query Coverage", val: 88 },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs font-label mb-1">
                      <span className="text-on-surface-variant">{bar.label}</span>
                      <span className="text-primary font-semibold">{bar.val}%</span>
                    </div>
                    <div className="h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>

          {/* Card 4 — large */}
          <motion.div
            custom={3} variants={reveal} initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="lg:col-span-8"
          >
            <TiltCard className="h-full bg-surface-container-lowest rounded-3xl p-8 md:p-10 border border-outline-variant/20 hover:shadow-xl hover:shadow-primary/5 transition-shadow duration-300 group cursor-pointer">
              <div className="flex flex-col md:flex-row gap-8 h-full items-center">
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 font-label">
                    {projects[3].category}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-on-surface font-headline mb-3 tracking-tight">
                    {projects[3].title}
                  </h3>
                  <p className="text-on-surface-variant font-body mb-6">
                    {projects[3].description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {projects[3].tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-secondary-container text-on-secondary-fixed text-xs font-bold rounded-full font-label">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-center shrink-0">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-28 h-28 bg-surface-container rounded-3xl flex items-center justify-center group-hover:bg-primary/10 transition-colors"
                  >
                    <span className="material-symbols-outlined text-on-surface-variant text-6xl group-hover:text-primary transition-colors">
                      {projects[3].icon}
                    </span>
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
