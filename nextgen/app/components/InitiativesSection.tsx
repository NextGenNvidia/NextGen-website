"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Cpu, GitBranch, GraduationCap } from "lucide-react";
import { useScrollContext } from "../components/SmoothScrollProvider";
import ScrollReveal from "./ScrollReveal";

const initiatives = [
    {
        id: "01",
        title: "Innovation",
        description: "Student-led research in computer vision, NLP, and generative models trained on local GPU clusters.",
        href: "#projects",
        linkText: "Explore Projects",
        icon: Cpu,
    },
    {
        id: "02",
        title: "Collaboration",
        description: "Open-sourcing our tools and models so developers and researchers can build together.",
        href: "/contact",
        linkText: "Get in Touch",
        icon: GitBranch,
    },
    {
        id: "03",
        title: "Education",
        description: "Hands-on workshops, hackathons, and mentorship programs for students learning AI and HPC.",
        href: "/events",
        linkText: "View Events & Workshops",
        icon: GraduationCap,
    },
];

export default function WorkingOnSection() {
    const { scrollTo } = useScrollContext();
    const sectionRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion() ?? false;
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });
    const watermarkY = useTransform(scrollYProgress, [0, 1], [40, -40]);
    const cardY = useTransform(scrollYProgress, [0, 1], [16, -16]);

    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (!href.startsWith("#")) return;
        e.preventDefault();
        const targetEl = document.querySelector<HTMLElement>(href);
        if (targetEl && scrollTo) {
            scrollTo(targetEl, { duration: 1.2 });
        } else if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section ref={sectionRef} className="relative bg-[#09090b] py-14 md:py-28 px-5 md:px-8 border-t border-white/[0.08] overflow-x-clip flex flex-col justify-center">
            <div className="max-w-6xl mx-auto w-full relative z-10">
                <ScrollReveal className="text-center mb-10 md:mb-20">
                    <p className="text-[#4DBC1B] text-[11px] font-mono font-semibold tracking-[0.14em] uppercase mb-2.5">
                        Core Pillars
                    </p>
                    <h2 className="tracking-[-0.035em] font-black text-3xl md:text-5xl text-[#f4f4f5]">
                        What We&apos;re <span className="text-[#4DBC1B]">Working On</span>
                    </h2>
                </ScrollReveal>

                {/* Mobile Connected Blueprint Stack (< md) */}
                <ScrollReveal className="md:hidden rounded-[2px] border border-white/[0.08] bg-[#111312] divide-y divide-white/[0.08] overflow-hidden">
                    {initiatives.map((item) => {
                        const IconComponent = item.icon;
                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                onClick={(e) => handleAnchorClick(e, item.href)}
                                className="group block p-5 hover:bg-[#181b19] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4DBC1B]"
                            >
                                <div className="flex items-center gap-2.5 mb-3">
                                    <IconComponent className="w-4 h-4 text-[#4DBC1B]" aria-hidden="true" />
                                    <span className="text-[11px] font-mono text-[#71717a] tabular-nums">
                                        {item.id}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold tracking-[-0.02em] text-[#f4f4f5] group-hover:text-[#4DBC1B] transition-colors mb-1.5">
                                    {item.title}
                                </h3>

                                <p className="text-sm text-[#a1a1aa] leading-relaxed mb-4">
                                    {item.description}
                                </p>

                                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#f4f4f5] group-hover:text-[#4DBC1B] transition-colors">
                                    <span>{item.linkText}</span>
                                    <span aria-hidden="true">&rarr;</span>
                                </span>
                            </Link>
                        );
                    })}
                </ScrollReveal>

                {/* Desktop Timeline Layout (md+) */}
                <div className="hidden md:flex flex-col gap-24 relative">
                    {/* Track + Native CSS scroll-driven active vertical spine */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/[0.08]" />
                    <div className="css-scroll-line absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[#4DBC1B]/70" />

                    {initiatives.map((item, index) => {
                        const isEven = index % 2 === 0;
                        const IconComponent = item.icon;

                        return (
                            <ScrollReveal
                                key={item.id}
                                delay={index * 60}
                                className={`flex flex-row items-center relative ${
                                    isEven ? "" : "flex-row-reverse"
                                }`}
                            >
                                {/* Center Timeline Node */}
                                <div className="flex items-center justify-center absolute left-1/2 -translate-x-1/2 z-20">
                                    <div className="w-3 h-3 rounded-full bg-[#09090b] border-2 border-[#4DBC1B]" />
                                </div>

                                {/* Watermark Number on Opposite Side */}
                                <motion.div
                                    style={shouldReduceMotion ? undefined : { y: watermarkY }}
                                    className="flex-1 flex items-center justify-center pointer-events-none"
                                >
                                    <span className="text-[160px] lg:text-[200px] font-black text-white/[0.03] leading-none select-none tracking-[-0.04em] tabular-nums">
                                        {item.id}
                                    </span>
                                </motion.div>

                                {/* Content Card */}
                                <motion.div
                                    initial={shouldReduceMotion ? false : { opacity: 0, x: isEven ? 36 : -36, y: 16 }}
                                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    style={shouldReduceMotion ? undefined : { y: cardY }}
                                    className={`flex-1 relative z-10 w-full ${
                                        isEven ? "pl-12" : "pr-12"
                                    }`}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={(e) => handleAnchorClick(e, item.href)}
                                        className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded-[2px]"
                                    >
                                        <div className="relative p-8 rounded-[2px] border border-white/[0.08] bg-[#111312] group-hover:bg-[#181b19] group-hover:border-white/[0.16] active:scale-[0.99] transition-all duration-200 overflow-hidden">
                                            <div className="flex items-center gap-3 mb-5">
                                                <div className="w-9 h-9 rounded-[2px] bg-[#0d0f0e] border border-white/[0.08] flex items-center justify-center text-[#a1a1aa] group-hover:text-[#4DBC1B] group-hover:border-[#4DBC1B]/40 transition-colors">
                                                    <IconComponent className="w-4 h-4" aria-hidden="true" />
                                                </div>
                                                <span className="text-xs font-mono font-semibold tracking-widest text-[#71717a] tabular-nums">
                                                    {item.id}
                                                </span>
                                            </div>

                                            <h3 className="text-2xl md:text-3xl font-bold text-[#f4f4f5] group-hover:text-[#4DBC1B] transition-colors tracking-[-0.025em] mb-3">
                                                {item.title}
                                            </h3>

                                            <p className="text-[#a1a1aa] text-sm md:text-base leading-relaxed mb-6">
                                                {item.description}
                                            </p>

                                            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                                                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wider text-[#f4f4f5] group-hover:text-[#4DBC1B] uppercase transition-colors">
                                                    {item.linkText} &rarr;
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
