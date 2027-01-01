"use client";

import { useState, useEffect, useRef, memo, useCallback } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import InteractiveDotGrid from "./InteractiveDotGrid";
import HeroScene from "./HeroScene";
import { useScrollContext } from "./SmoothScrollProvider";

const MemoizedGrid = memo(InteractiveDotGrid);

// ─── Typewriter Text (non-blocking layout, reduced-motion safe) ──────────────
const TypewriterText = memo(({
    text,
    speed = 35,
    startNow,
    reducedMotion,
    onDone,
}: {
    text: string;
    speed?: number;
    startNow: boolean;
    reducedMotion: boolean;
    onDone?: () => void;
}) => {
    const [count, setCount] = useState(reducedMotion ? text.length : 0);

    useEffect(() => {
        if (reducedMotion) {
            onDone?.();
            return;
        }
        if (!startNow) return;

        let i = 0;
        const interval = setInterval(() => {
            i++;
            setCount(i);
            if (i >= text.length) {
                clearInterval(interval);
                onDone?.();
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed, startNow, reducedMotion, onDone]);

    const displayed = text.slice(0, count);
    const done = count >= text.length;

    return (
        <span className="relative inline-block">
            <span className="invisible select-none" aria-hidden="true">
                {text}
            </span>
            <span className="absolute inset-0">
                {displayed}
                {!done && startNow && (
                    <span className="text-[#4DBC1B]">|</span>
                )}
            </span>
        </span>
    );
});
TypewriterText.displayName = "TypewriterText";

// ─── Hero Component ──────────────────────────────────────────────────────────
export default function Hero() {
    const { scrollTo } = useScrollContext();
    const shouldReduceMotion = useReducedMotion() ?? false;
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });
    const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.75], [1, 0.96]);
    const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const leftY = useTransform(scrollYProgress, [0, 1], [0, -70]);
    const rightY = useTransform(scrollYProgress, [0, 1], [0, -140]);
    const indicatorOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    const [line1Done, setLine1Done] = useState(shouldReduceMotion);
    const [line2Done, setLine2Done] = useState(shouldReduceMotion);
    const [scrollUnlocked, setScrollUnlocked] = useState(shouldReduceMotion);
    const handleLine1Done = useCallback(() => setLine1Done(true), []);
    const handleLine2Done = useCallback(() => setLine2Done(true), []);
    const showUI = shouldReduceMotion || line2Done;

    useEffect(() => {
        if (shouldReduceMotion || !showUI) return;
        const timer = setTimeout(() => setScrollUnlocked(true), 700);
        return () => clearTimeout(timer);
    }, [showUI, shouldReduceMotion]);

    useEffect(() => {
        if (scrollUnlocked) {
            document.documentElement.style.overflow = "";
            document.body.style.overflow = "";
            return;
        }
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = "";
            document.body.style.overflow = "";
        };
    }, [scrollUnlocked]);

    return (
        <section
            ref={sectionRef}
            className="relative flex items-center min-h-screen bg-[#09090b] overflow-hidden py-24 lg:py-0"
        >
            {/* Layer 1: Background dot grid (slowest depth) */}
            <motion.div
                style={shouldReduceMotion ? undefined : { y: bgY, willChange: "transform" }}
                className="absolute inset-0 z-0 opacity-35 pointer-events-none"
            >
                <MemoizedGrid startAnimation={true} />
            </motion.div>

            <motion.div
                style={
                    shouldReduceMotion
                        ? undefined
                        : { opacity: heroOpacity, scale: heroScale, willChange: "transform, opacity" }
                }
                className="relative z-10 w-full max-w-[1240px] mx-auto px-6 sm:px-10"
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* ─── LEFT: Sharpened Framed Box (starts centered on desktop, glides left) ─── */}
                    <motion.div
                        style={shouldReduceMotion ? undefined : { y: leftY }}
                        className={`lg:col-span-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                            !showUI && !shouldReduceMotion
                                ? "lg:translate-x-[calc(50%+1.25rem)]"
                                : "lg:translate-x-0"
                        }`}
                    >
                        <div className="relative p-6 sm:p-8 rounded-xl border border-white/[0.08] bg-[#111312]/90 max-w-[560px] mx-auto lg:mx-0">
                            {/* Sharp Green Corner L-Brackets */}
                            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#4DBC1B]/50 rounded-tl-sm pointer-events-none" />
                            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#4DBC1B]/50 rounded-tr-sm pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#4DBC1B]/50 rounded-bl-sm pointer-events-none" />
                            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#4DBC1B]/50 rounded-br-sm pointer-events-none" />

                            {/* Subtle Background Grid */}
                            <div
                                className="absolute inset-0 opacity-[0.025] pointer-events-none rounded-xl"
                                style={{
                                    backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
                                    backgroundSize: "24px 24px",
                                }}
                            />

                            {/* 1. TOP STATUS BAR */}
                            <div className="relative flex items-center justify-between text-[10px] font-mono tracking-[0.22em] text-[#a1a1aa] uppercase pb-4 mb-5 border-b border-white/[0.08]">
                                <span className="flex items-center gap-2 text-[#f4f4f5]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#4DBC1B]" />
                                    RESEARCH CLUSTER ACTIVE
                                </span>
                                <span className="hidden sm:inline">SYS_ID: HPC-NODE-01</span>
                            </div>

                            {/* 2. MAIN TITLE & SUBTITLE */}
                            <div className="relative mb-5">
                                <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-black tracking-[-0.035em] text-[#f4f4f5] mb-2 leading-[1.06]">
                                    <TypewriterText
                                        text="From Code to Supercomputers"
                                        speed={35}
                                        startNow={true}
                                        reducedMotion={shouldReduceMotion}
                                        onDone={handleLine1Done}
                                    />
                                </h1>

                                <h2 className="text-xl sm:text-2xl md:text-[1.75rem] font-bold tracking-[-0.025em] text-[#4DBC1B] leading-[1.12]">
                                    <TypewriterText
                                        text="Your Journey Starts Here"
                                        speed={35}
                                        startNow={line1Done}
                                        reducedMotion={shouldReduceMotion}
                                        onDone={handleLine2Done}
                                    />
                                </h2>
                            </div>

                            <div className="w-full h-px bg-white/[0.08] mb-5" />

                            {/* 3. DESCRIPTION */}
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                                animate={showUI ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="relative mb-5"
                            >
                                <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed max-w-[460px] font-mono">
                                    Building high-performance computing infrastructure, GPU clusters, and distributed AI systems at KIET.
                                </p>
                            </motion.div>

                            <div className="w-full h-px bg-white/[0.08] mb-5" />

                            {/* 4. COMMAND ACTIONS */}
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                                animate={showUI ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                                transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
                                className="relative mb-6"
                            >
                                <span className="block text-[10px] font-mono font-semibold tracking-[0.2em] text-[#a1a1aa] uppercase mb-3">
                                    {"// COMMAND ACTIONS"}
                                </span>

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <button
                                        onClick={() => scrollTo("#riva", { offset: -80 })}
                                        className="px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#09090b] bg-[#4DBC1B] rounded-md hover:bg-[#5cd126] active:scale-[0.98] transition-all duration-150 tracking-wider uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                                    >
                                        Explore Riva
                                    </button>
                                    <button
                                        onClick={() => scrollTo("#projects", { offset: -80 })}
                                        className="px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#f4f4f5] border border-white/[0.16] bg-[#09090b] rounded-md hover:bg-[#181b19] hover:border-white/25 active:scale-[0.98] transition-all duration-150 tracking-wider uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                                    >
                                        Other Projects
                                    </button>
                                </div>
                            </motion.div>

                            <div className="w-full h-px bg-white/[0.08] mb-5" />

                            {/* 5. CLUSTER METRICS */}
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                                animate={showUI ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                                transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
                                className="relative"
                            >
                                <span className="block text-[10px] font-mono font-semibold tracking-[0.2em] text-[#a1a1aa] uppercase mb-3">
                                    {"// CLUSTER METRICS"}
                                </span>

                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { value: "50+", label: "GPU NODES" },
                                        { value: "10+", label: "PROJECTS" },
                                        { value: "99.9%", label: "UPTIME" },
                                    ].map((stat) => (
                                        <div
                                            key={stat.label}
                                            className="flex flex-col p-2.5 rounded-lg border border-white/[0.08] bg-[#09090b]"
                                        >
                                            <span className="text-[9px] font-mono text-[#a1a1aa] tracking-wider uppercase">
                                                {stat.label}
                                            </span>
                                            <span className="text-base sm:text-lg font-black text-[#f4f4f5] font-mono tabular-nums mt-0.5">
                                                {stat.value}
                                            </span>
                                            <div className="w-full h-[2px] bg-[#4DBC1B]/50 mt-1.5 rounded-full" />
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* ─── RIGHT: Server-Tower Building Visual ─────────────── */}
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={showUI ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                        style={shouldReduceMotion ? undefined : { y: rightY }}
                        transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-6 h-[46vh] sm:h-[52vh] lg:h-[600px] relative"
                    >
                        <HeroScene />
                    </motion.div>
                </div>
            </motion.div>

            {/* Layer 4: Scroll indicator (fades out first) */}
            <motion.div
                style={shouldReduceMotion ? undefined : { opacity: indicatorOpacity }}
                className="hidden lg:block absolute bottom-7 left-1/2 -translate-x-1/2 z-10"
            >
                <div className="flex flex-col items-center gap-1.5">
                    <span className="text-[10px] font-mono text-[#a1a1aa] tracking-[0.2em] uppercase">Scroll</span>
                    <div className="w-px h-5 bg-gradient-to-b from-[#4DBC1B] to-transparent" />
                </div>
            </motion.div>
        </section>
    );
}
