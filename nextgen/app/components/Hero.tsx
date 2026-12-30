"use client";

import { useState, useEffect, useRef, memo, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import InteractiveDotGrid from "./InteractiveDotGrid";
import { useScrollContext } from "./SmoothScrollProvider";

const MemoizedGrid = memo(InteractiveDotGrid);

// Lazy-load the Three.js scene (no SSR — canvas must be client-only)
const HeroScene = dynamic(() => import("./HeroScene"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-[#4DBC1B]/30 border-t-[#4DBC1B] rounded-full animate-spin" />
        </div>
    ),
});

// ─── Typewriter Text (non-blocking, reduced-motion safe) ─────────────────────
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
            {/* Invisible full text reserves exact height/width to prevent layout shift */}
            <span className="invisible select-none" aria-hidden="true">
                {text}
            </span>
            <span className="absolute inset-0">
                {displayed}
                {!done && startNow && (
                    <span className="text-[#4DBC1B] animate-pulse">|</span>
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
    const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.96]);
    const leftY = useTransform(scrollYProgress, [0, 1], [0, -70]);
    const rightY = useTransform(scrollYProgress, [0, 1], [0, -130]);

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
        <section ref={sectionRef} className="relative flex items-center min-h-screen overflow-hidden">
            {/* Fullscreen background particle grid */}
            <div className="absolute inset-0 z-0">
                <MemoizedGrid startAnimation={true} />
            </div>

            {/* Ambient background glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-[#4DBC1B]/10 rounded-full blur-[120px] -z-10 pointer-events-none"
            />

            <motion.div
                style={
                    shouldReduceMotion
                        ? undefined
                        : { opacity: heroOpacity, scale: heroScale, willChange: "transform, opacity" }
                }
                className="relative z-10 w-full flex flex-col lg:flex-row items-center lg:items-center min-h-screen"
            >
                {/* ─── LEFT: HPC Interface Panel (starts dead-center on desktop, glides left) ─── */}
                <motion.div
                    style={shouldReduceMotion ? undefined : { y: leftY }}
                    className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-20 pt-28 sm:pt-32 lg:pt-0 pb-8 lg:pb-0"
                >
                    
                    {/* Control Panel Framed Box with Corner Bracket Accents */}
                    <div
                        className={`relative p-6 sm:p-8 rounded-xl border border-[#4DBC1B]/15 bg-black/40 backdrop-blur-md w-full max-w-[560px] mx-auto lg:mx-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                            !showUI && !shouldReduceMotion ? "lg:translate-x-[calc(50vw-5rem-50%)]" : "lg:translate-x-0"
                        }`}
                    >
                        
                        {/* Corner Bracket Accents (┌ ┐ └ ┘) */}
                        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#4DBC1B]/60 rounded-tl-sm pointer-events-none" />
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#4DBC1B]/60 rounded-tr-sm pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#4DBC1B]/60 rounded-bl-sm pointer-events-none" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#4DBC1B]/60 rounded-br-sm pointer-events-none" />

                        {/* Faint Background Grid Details */}
                        <div
                            className="absolute inset-0 opacity-[0.03] pointer-events-none"
                            style={{
                                backgroundImage: `linear-gradient(rgba(77,188,27,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(77,188,27,0.4) 1px, transparent 1px)`,
                                backgroundSize: "20px 20px",
                            }}
                        />

                        {/* 1. TOP STATUS BAR */}
                        <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.25em] text-[#4DBC1B]/80 uppercase pb-4 mb-4 border-b border-[#4DBC1B]/20">
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#4DBC1B]" />
                                RESEARCH CLUSTER
                            </span>
                            <span className="text-gray-500 hidden sm:inline">HPC-NODE-01</span>
                        </div>

                        {/* 2. MAIN TITLE & SUBTITLE */}
                        <div className="mb-5">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2 leading-[1.1]">
                                <TypewriterText
                                    text="From Code to Supercomputers"
                                    speed={35}
                                    startNow={true}
                                    reducedMotion={shouldReduceMotion}
                                    onDone={handleLine1Done}
                                />
                            </h1>

                            <h2
                                className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#4DBC1B] leading-[1.15]"
                                style={{ textShadow: "0 0 30px rgba(77, 188, 27, 0.35)" }}
                            >
                                <TypewriterText
                                    text="Your Journey Starts Here"
                                    speed={35}
                                    startNow={line1Done}
                                    reducedMotion={shouldReduceMotion}
                                    onDone={handleLine2Done}
                                />
                            </h2>
                        </div>

                        {/* Thin Divider */}
                        <div className="w-full h-[1px] bg-gradient-to-r from-[#4DBC1B]/30 via-[#4DBC1B]/15 to-transparent mb-5" />

                        {/* 3. DESCRIPTION */}
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                            animate={showUI ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="mb-5"
                        >
                            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-[460px] font-mono opacity-90">
                                Building high-performance computing infrastructure, GPU clusters, and distributed AI systems at KIET.
                            </p>
                        </motion.div>

                        {/* Thin Divider */}
                        <div className="w-full h-[1px] bg-gradient-to-r from-[#4DBC1B]/30 via-[#4DBC1B]/15 to-transparent mb-5" />

                        {/* 4. PRIMARY ACTIONS AREA */}
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                            animate={showUI ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="mb-6"
                        >
                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={() => scrollTo("#riva", { offset: -80 })}
                                    className="px-7 py-2.5 text-xs sm:text-sm font-bold text-black bg-[#4DBC1B] rounded-md hover:bg-[#5dd420] hover:shadow-[0_0_25px_rgba(77,188,27,0.4)] transition-all duration-300 tracking-wider uppercase"
                                >
                                    Explore Riva
                                </button>
                                <button
                                    onClick={() => scrollTo("#projects", { offset: -80 })}
                                    className="px-7 py-2.5 text-xs sm:text-sm font-bold text-[#4DBC1B] border border-[#4DBC1B]/60 rounded-md hover:bg-[#4DBC1B]/10 hover:border-[#4DBC1B] hover:shadow-[0_0_20px_rgba(77,188,27,0.25)] transition-all duration-300 tracking-wider uppercase"
                                >
                                    Other Projects
                                </button>
                            </div>
                        </motion.div>

                        {/* Thin Divider */}
                        <div className="w-full h-[1px] bg-gradient-to-r from-[#4DBC1B]/30 via-[#4DBC1B]/15 to-transparent mb-5" />

                        {/* 5. SYSTEM METRICS PANELS */}
                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                            animate={showUI ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.24, ease: [0.25, 0.46, 0.45, 0.94] }}
                        >
                            <div className="grid grid-cols-3 gap-3">
                                {[
                                    { value: "50+", label: "GPU NODES" },
                                    { value: "10+", label: "PROJECTS" },
                                    { value: "99.9%", label: "UPTIME" },
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="flex flex-col p-2.5 rounded border border-[#4DBC1B]/20 bg-black/60 hover:border-[#4DBC1B]/50 transition-colors"
                                    >
                                        <span className="text-[9px] font-mono text-gray-400 tracking-wider uppercase">
                                            {stat.label}
                                        </span>
                                        <span className="text-base sm:text-lg font-black text-white font-mono mt-0.5">
                                            {stat.value}
                                        </span>
                                        <div className="w-full h-[2px] bg-[#4DBC1B]/40 mt-1.5 rounded-full" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </motion.div>

                {/* ─── RIGHT: Three.js Scene (enters after left panel, parallax depth) ── */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={showUI ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
                    style={shouldReduceMotion ? undefined : { y: rightY }}
                    transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="w-full lg:w-1/2 h-[50vh] sm:h-[55vh] lg:h-screen relative bg-black/0"
                >
                    <HeroScene />
                </motion.div>
            </motion.div>

            {/* ─── Scroll indicator ──────────────────────────────────────── */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
                    <svg width="20" height="30" viewBox="0 0 20 30" fill="none" className="text-gray-500">
                        <rect x="1" y="1" width="18" height="28" rx="9" stroke="currentColor" strokeWidth="1.5" />
                        <motion.circle
                            cx="10" cy="10" r="3" fill="#4DBC1B"
                            animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </svg>
                </div>
            </div>
        </section>
    );
}
