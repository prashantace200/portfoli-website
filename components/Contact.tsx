"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { personal } from "@/lib/data";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  // Mouse glow inside the card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section id="contact" className="py-32">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className="bg-primary rounded-[3rem] text-white relative overflow-hidden"
          >
            {/* Mouse-tracking inner spotlight */}
            <motion.div
              className="pointer-events-none absolute w-[400px] h-[400px] rounded-full"
              style={{
                left: springX,
                top: springY,
                transform: "translate(-50%, -50%)",
                background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)",
              }}
            />

            {/* Static glows */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 p-12 md:p-20 text-center">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-4 font-label"
              >
                Let&apos;s Connect
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline mb-6 leading-[1.05]"
              >
                Ready to build<br />
                the future of AI?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="text-lg text-white/70 mb-10 max-w-xl mx-auto font-body"
              >
                Whether you're looking to collaborate, hire, or just talk AI product strategy — I'd love to hear from you.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-4 justify-center"
              >
                <motion.a
                  href={`mailto:${personal.email}`}
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-white text-primary font-bold px-10 py-4 rounded-[0.75rem] hover:bg-primary-fixed transition-colors text-sm"
                >
                  <span className="material-symbols-outlined text-base">mail</span>
                  Say Hello
                </motion.a>
                <motion.a
                  href={personal.linkedin}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-white/15 text-white border border-white/20 font-semibold px-8 py-4 rounded-[0.75rem] hover:bg-white/25 transition-colors text-sm"
                >
                  <span className="material-symbols-outlined text-base">open_in_new</span>
                  LinkedIn
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
