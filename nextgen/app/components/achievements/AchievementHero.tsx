"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function AchievementHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 pt-32 md:pt-40 pb-12 md:pb-16 px-4 text-center"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: heroOpacity, y: heroY, willChange: "transform, opacity" }
        }
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4DBC1B]/30 bg-[#4DBC1B]/10 text-[#4DBC1B] text-xs font-bold tracking-widest uppercase mb-5"
        >
          Neural Achievement Network
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6">
            <span className="text-white">ACHIEVE</span>
            <span className="text-[#4DBC1B] text-glow">MENTS</span>
          </h1>
          <p className="text-gray-400 text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
            Recognizing students building in Artificial Intelligence, High
            Performance Computing, Open Source, and Research.
          </p>
        </motion.div>

        <div className="mt-12 max-w-2xl mx-auto">
          <div className="h-px bg-gradient-to-r from-transparent via-[#4DBC1B]/30 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
