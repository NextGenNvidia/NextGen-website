"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, animate, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Github, ExternalLink, User } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

// ─── Project Data Interface ──────────────────────────────────────────────────
interface Project {
    title: string;
    description: string;
    longDescription?: string;
    tag: string;
    author: string;
    github?: string;
}

// ─── Project Data ───────────────────────────────────────────────────────────
const projects: Project[] = [
    {
        title: "Omnitrix",
        description: "App for athletes for their correct physical training without human intervention.",
        longDescription: "An AI-powered automated fitness and form-correction mobile app that leverages computer vision to analyze biomechanics in real-time, providing instant auditory feedback and adaptive workout routines.",
        tag: "Health & AI",
        author: "NextGen AI Lab Team",
    },
    {
        title: "Neptune Nexus",
        description: "Ocean data analysis using a conversational AI chatbot.",
        longDescription: "A deep learning conversational interface processing terabytes of marine sensor telemetry, ocean current anomalies, and underwater temperature metrics to assist marine researchers.",
        tag: "Data & Environment",
        author: "Ocean AI Research Group",
    },
    {
        title: "Rockfall Prediction",
        description: "Message alert system for rockfall prediction in hill areas to keep communities safe.",
        longDescription: "An IoT-edge machine learning early warning framework detecting seismic vibrations and slope instability in mountainous terrain, broadcasting rapid SMS alerts to local authorities.",
        tag: "Safety & ML",
        author: "Geotech IoT Team",
    },
    {
        title: "CodeGamma",
        description: "Pashuseva is an AI- and ML-powered platform for managing and monitoring MRL and AMU to support rural development.",
        longDescription: "A comprehensive veterinary diagnostics and agricultural monitoring portal leveraging classification models to curb anti-microbial resistance and track livestock health metrics across rural sectors.",
        tag: "AgriTech & AI",
        author: "CodeGamma Squad",
    },
    {
        title: "JanMitr",
        description: "Crowdsourced civic issue reporting and resolution system connecting citizens with local governance.",
        longDescription: "A smart city civic engagement platform employing image geolocation, automatic department routing, and real-time SLA trackers to route and resolve municipal complaints.",
        tag: "GovTech & Community",
        author: "CivicTech Innovators",
    },
    {
        title: "TechYodhaas",
        description: "Digitize and showcase monasteries of Sikkim for tourism and cultural preservation.",
        longDescription: "An immersive 3D photogrammetry and archival web portal preserving Himalayan cultural heritage sites, augmented by interactive storytelling and virtual historical tours.",
        tag: "Heritage & Tech",
        author: "TechYodhaas Crew",
    },
    {
        title: "HerbCollectors",
        description: "A blockchain-based system for botanical traceability of Ayurvedic herbs, from farmer to final formulation label.",
        longDescription: "A decentralized hyperledger ledger verifying herb authenticity, geographic origin, ethical harvesting certifications, and supply chain custody from forest foragers to pharmacies.",
        tag: "Blockchain & Health",
        author: "Web3 Research Lab",
    },
    {
        title: "Nivaran",
        description: "Crowdsourced civic issue reporting and resolution system helping communities track and solve local problems.",
        longDescription: "Decentralized community moderation engine that allows neighborhood collectives to pool resources, track civic petitions, and verify completed infrastructure repairs.",
        tag: "GovTech & Community",
        author: "Nivaran Core Team",
    },
];

// ─── 3D Carousel Card ──────────────────────────────────────────────────────
function CarouselCard({
    project,
    index,
    activeIndex,
    total,
    rotation,
    reducedMotion,
    onCardClick,
}: {
    project: Project;
    index: number;
    activeIndex: number;
    total: number;
    rotation: number;
    reducedMotion: boolean;
    onCardClick: () => void;
}) {
    const anglePerCard = 360 / total;
    const cardAngle = anglePerCard * index + rotation;

    const normalizedAngle = ((cardAngle % 360) + 540) % 360 - 180;
    const absAngle = Math.abs(normalizedAngle);

    // Wide arc radius + z-depth so adjacent cards never overlap the center card,
    // and back-facing cards (>95°) fade out cleanly instead of stacking behind.
    const radius = 560;
    const x = Math.sin((normalizedAngle * Math.PI) / 180) * radius;
    const z = Math.cos((normalizedAngle * Math.PI) / 180) * radius - radius;

    const isActive = index === activeIndex;
    const isVisible = absAngle <= 95;
    const scale = isActive ? 1.05 : Math.max(0.72, 1 - absAngle / 260);
    const opacity = !isVisible ? 0 : isActive ? 1 : Math.max(0.25, 1 - absAngle / 130);
    const zIndex = Math.round(1000 - absAngle);

    return (
        <motion.div
            className="absolute top-0 left-1/2 cursor-pointer"
            onClick={onCardClick}
            style={{
                width: "clamp(280px, 80vw, 360px)",
                zIndex,
                transformStyle: "preserve-3d",
                pointerEvents: isVisible ? "auto" : "none",
            }}
            animate={{
                x,
                z,
                scale,
                opacity,
                rotateY: reducedMotion ? 0 : normalizedAngle * 0.25,
            }}
            transition={{
                type: "spring",
                stiffness: 140,
                damping: 26,
                mass: 0.8,
            }}
        >
            <div className="-translate-x-1/2">
                <div
                    className={`relative rounded-[2px] overflow-hidden transition-all duration-300 ${
                        isActive
                            ? "bg-[#111312] border border-[#4DBC1B]/55 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:border-[#4DBC1B]"
                            : "bg-[#111312]/90 border border-white/[0.08] hover:border-white/[0.16]"
                    }`}
                    style={{
                        minHeight: "280px",
                    }}
                >
                    {isActive && (
                        <span
                            aria-hidden="true"
                            className="absolute top-0 left-0 right-0 h-[2px] bg-[#4DBC1B] z-20"
                        />
                    )}
                    {/* Content - Clickable Body */}
                    <div className="relative z-10 flex flex-col h-full p-6 md:p-7" style={{ minHeight: "280px" }}>
                        <div className="flex items-center justify-between mb-5">
                            <span
                                className={`inline-block text-[10px] font-mono font-semibold tracking-widest uppercase rounded-[2px] px-2.5 py-1 transition-colors duration-200 ${
                                    isActive
                                        ? "text-[#4DBC1B] border border-[#4DBC1B]/40 bg-[#4DBC1B]/10"
                                        : "text-[#a1a1aa] border border-white/[0.08]"
                                }`}
                            >
                                {project.tag}
                            </span>

                            <span
                                className={`text-xs font-mono font-bold tracking-widest select-none tabular-nums transition-colors duration-200 ${
                                    isActive ? "text-[#4DBC1B]" : "text-[#a1a1aa]"
                                }`}
                            >
                                #{String(index + 1).padStart(2, "0")}
                            </span>
                        </div>

                        <h3
                            className={`text-xl md:text-2xl font-bold tracking-[-0.025em] mb-2.5 transition-colors duration-200 ${
                                isActive ? "text-[#f4f4f5]" : "text-[#f4f4f5]/75"
                            }`}
                        >
                            {project.title}
                        </h3>

                        <p
                            className={`text-sm leading-relaxed flex-1 transition-colors duration-200 line-clamp-3 ${
                                isActive ? "text-[#a1a1aa]" : "text-[#a1a1aa]/70"
                            }`}
                        >
                            {project.description}
                        </p>

                        <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[11px]">
                            <span className="text-[#a1a1aa] font-mono truncate">
                                {project.author}
                            </span>
                            <span className={`font-mono font-semibold uppercase tracking-wider shrink-0 transition-colors duration-200 ${isActive ? "text-[#4DBC1B]" : "text-[#a1a1aa]"}`}>
                                View Details &rarr;
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function ProjectsSection() {
    const total = projects.length;
    const anglePerCard = 360 / total;

    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const rotationValue = useMotionValue(0);
    const smoothRotation = useSpring(rotationValue, { stiffness: 100, damping: 22, mass: 0.6 });
    const [currentRotation, setCurrentRotation] = useState(0);
    const reducedMotion = useReducedMotion() ?? false;
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });
    const carouselY = useTransform(scrollYProgress, [0, 1], [12, -12]);
    
    // Drag vs Click detection
    const isDragging = useRef(false);
    const dragStartX = useRef(0);
    const dragDistance = useRef(0);
    const dragStartRotation = useRef(0);

    // Mobile touch swipe detection
    const touchStartX = useRef(0);
    const touchStartY = useRef(0);
    const didSwipe = useRef(false);

    // Close modal on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedProject(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    // Compute active index from rotation
    useEffect(() => {
        const unsubscribe = smoothRotation.on("change", (v) => {
            setCurrentRotation(v);
            const idx = Math.round((-v / anglePerCard) % total);
            setActiveIndex(((idx % total) + total) % total);
        });
        return unsubscribe;
    }, [smoothRotation, anglePerCard, total]);

    const goTo = useCallback(
        (index: number) => {
            const targetRotation = -index * anglePerCard;
            const current = rotationValue.get();
            const diff = targetRotation - current;
            const normalizedDiff = ((diff % 360) + 540) % 360 - 180;
            animate(rotationValue, current + normalizedDiff, {
                type: "spring",
                stiffness: 100,
                damping: 22,
                mass: 0.6,
            });
        },
        [anglePerCard, rotationValue]
    );

    const goNext = useCallback(() => {
        const nextIdx = (activeIndex + 1) % total;
        goTo(nextIdx);
    }, [activeIndex, total, goTo]);

    const goPrev = useCallback(() => {
        const prevIdx = (activeIndex - 1 + total) % total;
        goTo(prevIdx);
    }, [activeIndex, total, goTo]);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchStartY.current = e.touches[0].clientY;
        didSwipe.current = false;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        const deltaX = e.changedTouches[0].clientX - touchStartX.current;
        const deltaY = e.changedTouches[0].clientY - touchStartY.current;
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 45) {
            didSwipe.current = true;
            if (deltaX < 0) goNext();
            else goPrev();
        }
    };

    // Clicking ANY card opens the modal directly
    const handleCardClick = (project: Project) => {
        if (Math.abs(dragDistance.current) > 10 || didSwipe.current) {
            didSwipe.current = false;
            return;
        }
        setSelectedProject(project);
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (selectedProject) return;
            if (e.key === "ArrowRight") goNext();
            else if (e.key === "ArrowLeft") goPrev();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [goNext, goPrev, selectedProject]);

    // Mouse wheel
    useEffect(() => {
        const el = containerRef.current;
        if (!el || selectedProject) return;
        let timeout: NodeJS.Timeout;
        const handleWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || Math.abs(e.deltaY) > 30) {
                e.preventDefault();
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    if (e.deltaX > 20 || e.deltaY > 20) goNext();
                    else if (e.deltaX < -20 || e.deltaY < -20) goPrev();
                }, 50);
            }
        };
        el.addEventListener("wheel", handleWheel, { passive: false });
        return () => {
            el.removeEventListener("wheel", handleWheel);
            clearTimeout(timeout);
        };
    }, [goNext, goPrev, selectedProject]);

    // Pointer Drag
    const handlePointerDown = useCallback((e: React.PointerEvent) => {
        isDragging.current = true;
        dragDistance.current = 0;
        dragStartX.current = e.clientX;
        dragStartRotation.current = rotationValue.get();
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
    }, [rotationValue]);

    const handlePointerMove = useCallback((e: React.PointerEvent) => {
        if (!isDragging.current) return;
        const dx = e.clientX - dragStartX.current;
        dragDistance.current = dx;
        const sensitivity = 0.3;
        rotationValue.set(dragStartRotation.current + dx * sensitivity);
    }, [rotationValue]);

    const handlePointerUp = useCallback(() => {
        if (!isDragging.current) return;
        isDragging.current = false;
        const current = rotationValue.get();
        const nearestIdx = Math.round(-current / anglePerCard);
        const normalizedIdx = ((nearestIdx % total) + total) % total;
        goTo(normalizedIdx);
    }, [rotationValue, anglePerCard, total, goTo]);

    return (
        <section ref={sectionRef} id="projects" className="relative bg-[#09090b] py-14 md:py-28 px-5 md:px-8 border-t border-white/[0.08] overflow-x-clip select-none">
            {/* Heading */}
            <ScrollReveal className="text-center mb-10 md:mb-16">
                <p className="text-[#4DBC1B] text-[11px] font-mono font-semibold tracking-[0.14em] uppercase mb-2.5">
                    Student-Led Innovation
                </p>
                <h2 className="text-3xl md:text-5xl font-black tracking-[-0.035em] text-[#f4f4f5]">
                    Our <span className="text-[#4DBC1B]">Projects</span>
                </h2>
            </ScrollReveal>

            {/* Mobile Full-Width Slide Track (< md) */}
            <div
                className="md:hidden overflow-hidden touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    className="flex items-start"
                    style={{
                        transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
                        transition: reducedMotion
                            ? "none"
                            : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                >
                    {projects.map((project, index) => (
                        <div key={project.title} className="w-full shrink-0">
                            <button
                                type="button"
                                onClick={() => handleCardClick(project)}
                                className="w-full text-left relative rounded-[2px] border border-[#4DBC1B]/45 bg-[#111312] p-5 flex flex-col overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#4DBC1B]"
                                />

                                <div className="flex items-center justify-between mb-4">
                                    <span className="inline-block text-[10px] font-mono font-semibold tracking-wider uppercase rounded-[2px] px-2.5 py-0.5 text-[#4DBC1B] border border-[#4DBC1B]/40 bg-[#4DBC1B]/10">
                                        {project.tag}
                                    </span>
                                    <span className="text-xs font-mono font-bold tracking-widest tabular-nums text-[#4DBC1B]">
                                        #{String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold tracking-[-0.025em] text-[#f4f4f5] mb-2">
                                    {project.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-[#a1a1aa]">
                                    {project.description}
                                </p>

                                <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[11px] w-full">
                                    <span className="text-[#a1a1aa] font-mono truncate">
                                        {project.author}
                                    </span>
                                    <span className="font-mono font-semibold uppercase tracking-wider shrink-0 text-[#4DBC1B]">
                                        View Details &rarr;
                                    </span>
                                </div>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Desktop 3D Carousel (md+) */}
            <motion.div
                ref={containerRef}
                className="hidden md:block relative max-w-6xl mx-auto"
                style={{
                    perspective: "1200px",
                    perspectiveOrigin: "50% 50%",
                    height: "360px",
                    y: reducedMotion ? undefined : carouselY,
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
            >
                <div className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
                    {projects.map((project, i) => (
                        <CarouselCard
                            key={project.title}
                            project={project}
                            index={i}
                            activeIndex={activeIndex}
                            total={total}
                            rotation={currentRotation}
                            reducedMotion={reducedMotion}
                            onCardClick={() => handleCardClick(project)}
                        />
                    ))}
                </div>
            </motion.div>

            {/* Controls */}
            <div className="flex items-center justify-between max-w-md mx-auto mt-6 md:mt-10 gap-2">
                {/* Counter */}
                <div className="flex items-center gap-1.5 font-mono tabular-nums shrink-0">
                    <span className="text-[#4DBC1B] font-bold text-base md:text-lg">
                        {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[#a1a1aa] text-xs md:text-sm">/ {String(total).padStart(2, "0")}</span>
                </div>

                {/* Dot indicators */}
                <div className="flex items-center gap-1.5">
                    {projects.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            aria-label={`Go to project ${i + 1}`}
                            className={`rounded-[2px] transition-all duration-200 cursor-pointer ${
                                i === activeIndex
                                    ? "w-5 h-1.5 bg-[#4DBC1B]"
                                    : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                            }`}
                        />
                    ))}
                </div>

                {/* Arrows */}
                <div className="flex items-center gap-2 shrink-0">
                    <button
                        onClick={goPrev}
                        aria-label="Previous project"
                        className="w-9 h-9 rounded-[2px] border border-white/[0.12] bg-[#111312] flex items-center justify-center text-[#f4f4f5] hover:bg-[#181b19] hover:border-white/25 active:scale-[0.95] transition-all cursor-pointer"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        onClick={goNext}
                        aria-label="Next project"
                        className="w-9 h-9 rounded-[2px] border border-white/[0.12] bg-[#111312] flex items-center justify-center text-[#f4f4f5] hover:bg-[#181b19] hover:border-white/25 active:scale-[0.95] transition-all cursor-pointer"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* ─── PROJECT MODAL ─── */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#09090b]/90"
                    >
                        <motion.div
                            initial={{ scale: 0.96, opacity: 0, y: 12 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.96, opacity: 0, y: 12 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-2xl rounded-2xl bg-[#111312] border border-white/[0.12] p-6 md:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden"
                        >
                            {/* Close button */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                aria-label="Close modal"
                                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#09090b] border border-white/[0.12] hover:border-white/30 flex items-center justify-center text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Modal Header */}
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold tracking-widest uppercase rounded-full px-3.5 py-1 text-[#4DBC1B] border border-[#4DBC1B]/40 bg-[#4DBC1B]/10">
                                    {selectedProject.tag}
                                </span>
                            </div>

                            {/* Title */}
                            <h2 className="text-3xl md:text-4xl font-black text-[#f4f4f5] tracking-[-0.03em] mb-3">
                                {selectedProject.title}
                            </h2>

                            {/* Author / Creator Badge */}
                            <div className="flex items-center gap-2 text-sm text-[#a1a1aa] mb-6 bg-[#09090b] border border-white/[0.08] px-4 py-2 rounded-xl w-fit">
                                <User className="w-4 h-4 text-[#4DBC1B]" />
                                <span>Author / Team:</span>
                                <span className="text-[#f4f4f5] font-semibold">{selectedProject.author}</span>
                            </div>

                            {/* Extended Description */}
                            <div className="space-y-3 mb-8">
                                <h4 className="text-xs font-mono font-bold tracking-wider text-[#a1a1aa] uppercase">Project Overview</h4>
                                <p className="text-[#f4f4f5]/90 text-sm md:text-base leading-relaxed">
                                    {selectedProject.longDescription || selectedProject.description}
                                </p>
                            </div>

                            {/* Footer Actions */}
                            <div className="flex flex-wrap items-center justify-end gap-4 pt-6 border-t border-white/[0.08]">
                                {selectedProject.github && (
                                    <a
                                        href={selectedProject.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mr-auto inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#4DBC1B] text-[#09090b] font-semibold text-xs tracking-wider uppercase hover:bg-[#5cd126] active:scale-[0.98] transition-all"
                                    >
                                        <Github className="w-4 h-4" />
                                        <span>View Repository</span>
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                )}

                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="px-5 py-3 rounded-md bg-[#09090b] border border-white/[0.12] text-[#a1a1aa] hover:text-[#f4f4f5] hover:border-white/25 text-xs font-semibold transition-colors"
                                >
                                    Close Window
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}