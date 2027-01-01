"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import {
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  ArrowUpRight,
  Clock,
  Cpu,
} from "lucide-react";
import AIArena from "../events/Assets/AIArena.png";
import AISummit from "../events/Assets/AISummit.png";
import NextGenInauguration from "../events/Assets/NextGenInauguration.png";

// ─── Event Data Interface ───────────────────────────────────────────────────
interface EventItem {
  id: string;
  title: string;
  category: string;
  date: string;
  time?: string;
  location: string;
  description: string;
  longDescription?: string;
  image: StaticImageData;
  registrationLink?: string;
}

// ─── Event Data ─────────────────────────────────────────────────────────────
const events: EventItem[] = [
  {
    id: "ai-arena-2026",
    title: "AI Arena Hackathon 2026",
    category: "24-HOUR HACKATHON",
    date: "March 19-20, 2026",
    time: "11:00 AM - 11:00 AM",
    location: "Central Library",
    description:
      "The AI Arena: Gotham Edition is a 24-hour National Level Machine Learning Hackathon followed by an exclusive AI Summit featuring industry leaders and practitioners.",
    longDescription:
      "The AI Arena: Gotham Edition is a 24-hour National Level Machine Learning Hackathon followed by an exclusive AI Summit featuring industry leaders and practitioners. Student teams compete in building production ML models and high-performance computing pipelines.",
    image: AIArena,
    registrationLink: "https://hackathon.nextgen-supercomputing.in/",
  },
  {
    id: "ai-summit-2026",
    title: "AI Summit 2026",
    category: "AI & ML SUMMIT",
    date: "March 20, 2026",
    time: "11:00 AM - 5:00 PM",
    location: "Auditorium",
    description:
      "AI Summit 2026 explored Responsible AI and digital transformation. Through expert panels and power talks, the event connected industry and academia around practical AI engineering.",
    longDescription:
      "AI Summit 2026 explored Responsible AI and digital transformation. Through expert panels and power talks, the event connected industry and academia around practical AI engineering.",
    image: AISummit,
    registrationLink: "https://aisummit.kiet.edu/",
  },
  {
    id: "nextgen-inauguration",
    title: "NextGen Supercomputing Inauguration",
    category: "FLAGSHIP LAUNCH",
    date: "November 6, 2025",
    time: "11:00 AM",
    location: "NextGen Supercomputing Lab",
    description:
      "The Department of CSE (AI & AIML) launched the NextGen Supercomputing Club on 6th November 2025 with the motto \"Building Production Brains\". Powered by the NVIDIA DGX A100 Supercomputer, the club supports student research in AI, ML, Generative AI, and High-Performance Computing.",
    longDescription:
      "The Department of CSE (AI & AIML) launched the NextGen Supercomputing Club on 6th November 2025 with the motto \"Building Production Brains\". Powered by the NVIDIA DGX A100 Supercomputer, the club supports student research in AI, ML, Generative AI, and High-Performance Computing.",
    image: NextGenInauguration,
    registrationLink: "https://lnkd.in/p/g9vUaWiP",
  },
];

// ─── 3D Coverflow Card Component ─────────────────────────────────────────────
function CoverflowCard({
  event,
  index,
  activeIndex,
  total,
  reducedMotion,
  onSelect,
  onOpenModal,
}: {
  event: EventItem;
  index: number;
  activeIndex: number;
  total: number;
  reducedMotion: boolean;
  onSelect: (index: number) => void;
  onOpenModal: (event: EventItem) => void;
}) {
  // Compute circular offset (-1, 0, 1) relative to active index
  let offset = (index - activeIndex) % total;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;

  const isActive = offset === 0;
  const absOffset = Math.abs(offset);

  // Depth and Coverflow spacing
  const spacing = 320;
  const x = offset * spacing;
  const z = -absOffset * 180;
  const rotateY = offset * -28;
  const scale = isActive ? 1.05 : Math.max(0.78, 1 - absOffset * 0.15);
  const opacity = Math.max(0.25, 1 - absOffset * 0.4);
  const blur = isActive ? 0 : Math.min(3, absOffset * 2);
  const zIndex = Math.round(100 - absOffset * 10);

  const handleClick = () => {
    if (isActive) {
      onOpenModal(event);
    } else {
      onSelect(index);
    }
  };

  const isInauguration = event.id === "nextgen-inauguration";

  return (
    <motion.div
      className="absolute top-0 left-1/2 cursor-pointer select-none"
      onClick={handleClick}
      style={{
        width: "clamp(300px, 85vw, 380px)",
        zIndex,
        transformStyle: "preserve-3d",
      }}
      animate={{
        x,
        z,
        scale,
        opacity,
        rotateY: reducedMotion ? 0 : rotateY,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 24,
        mass: 0.8,
      }}
    >
      <div className="-translate-x-1/2">
        <div
          className={`group relative rounded-[2px] overflow-hidden transition-all duration-300 ${
            isActive
              ? "bg-[#111312] border border-[#4DBC1B]/55 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
              : "bg-[#111312]/90 border border-white/[0.08] hover:border-white/[0.16]"
          }`}
          style={{
            filter: blur > 0 && !reducedMotion ? `blur(${blur}px)` : undefined,
          }}
        >
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-[#4DBC1B] z-20"
            />
          )}

          {/* Monospace Header Bar Above Image */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-[#111312] font-mono tabular-nums">
            <span className="text-[11px] text-[#a1a1aa]">
              EVT // {String(index + 1).padStart(2, "0")}
            </span>
            <span className={`text-[10px] tracking-wider uppercase ${isActive ? "text-[#4DBC1B]" : "text-[#a1a1aa]"}`}>
              {event.category}
            </span>
          </div>

          {/* ─── Card Image Header ──────────────────────────────────────── */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0f0e] border-b border-white/[0.08]">
            {event.image ? (
              <>
                {!isInauguration && (
                  <>
                    <Image
                      src={event.image}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="380px"
                      loading="lazy"
                      className="object-cover scale-110 blur-2xl opacity-25 pointer-events-none select-none"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-black/40 pointer-events-none" />
                  </>
                )}
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="380px"
                  loading="lazy"
                  className={`relative z-10 transition-transform duration-500 ease-out ${
                    isInauguration
                      ? "object-cover object-center group-hover:scale-[1.02]"
                      : "object-contain p-2 group-hover:scale-[1.02]"
                  } ${isActive ? "opacity-100" : "opacity-80"}`}
                />
              </>
            ) : (
              <div className="w-full h-full bg-[#111312] flex items-center justify-center">
                <Cpu className="w-10 h-10 text-[#a1a1aa]" />
              </div>
            )}
          </div>

          {/* ─── Card Body ──────────────────────────────────────────────── */}
          <div className="p-5 sm:p-6 flex flex-col justify-between" style={{ minHeight: "220px" }}>
            <div>
              <h3
                className={`text-lg sm:text-xl font-bold tracking-[-0.025em] leading-snug mb-3 transition-colors duration-200 ${
                  isActive ? "text-[#f4f4f5] group-hover:text-[#4DBC1B]" : "text-[#f4f4f5]/80"
                }`}
              >
                {event.title}
              </h3>

              {/* Hairline Geist_Mono Metadata Rows */}
              <div className="space-y-1.5 text-[11px] font-mono text-[#a1a1aa] mb-3.5 tabular-nums">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                  <span>{event.location}</span>
                </div>
              </div>

              {/* Description Snippet */}
              <p className="text-xs text-[#a1a1aa] leading-relaxed line-clamp-3 mb-4">
                {event.description}
              </p>
            </div>

            {/* Bottom Action Footer */}
            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
              <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-[#f4f4f5] group-hover:text-[#4DBC1B] flex items-center gap-1 transition-colors">
                <span>{isActive ? "View Details" : "Switch to Event"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function EventsSection() {
  const total = events.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const coverflowY = useTransform(scrollYProgress, [0, 1], [12, -12]);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragDistance = useRef(0);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedEvent(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const normalized = ((index % total) + total) % total;
      setActiveIndex(normalized);
    },
    [total]
  );

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedEvent) return;
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, selectedEvent]);

  // Mouse wheel scroll support with debouncing
  useEffect(() => {
    const el = containerRef.current;
    if (!el || selectedEvent) return;
    let timeout: NodeJS.Timeout;
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > 25 || Math.abs(e.deltaY) > 25) {
        e.preventDefault();
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          if (e.deltaX > 20 || e.deltaY > 20) goNext();
          else if (e.deltaX < -20 || e.deltaY < -20) goPrev();
        }, 60);
      }
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
      clearTimeout(timeout);
    };
  }, [goNext, goPrev, selectedEvent]);

  // Pointer drag gestures
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    dragDistance.current = 0;
    dragStartX.current = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    dragDistance.current = e.clientX - dragStartX.current;
  };

  const handlePointerUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (dragDistance.current < -40) {
      goNext();
    } else if (dragDistance.current > 40) {
      goPrev();
    }
  };

  // Touch gestures for mobile
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const didSwipe = useRef(false);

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

  const handleMobileCardClick = (evt: EventItem) => {
    if (didSwipe.current) {
      didSwipe.current = false;
      return;
    }
    setSelectedEvent(evt);
  };

  return (
    <section ref={sectionRef} id="events" className="relative bg-[#09090b] py-14 md:py-28 px-5 md:px-8 border-t border-white/[0.08] overflow-x-clip select-none">
      {/* Heading */}
      <ScrollReveal className="text-center mb-10 md:mb-16">
        <p className="text-[#4DBC1B] text-[11px] font-mono font-semibold tracking-[0.14em] uppercase mb-2.5">
          Campus Initiatives & Workshops
        </p>
        <h2 className="text-3xl md:text-5xl font-black tracking-[-0.035em] text-[#f4f4f5]">
          Latest <span className="text-[#4DBC1B]">Events</span>
        </h2>
      </ScrollReveal>

      {/* ─── Mobile Full-Width Slide Track (< md) ─────────────────────────── */}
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
          {events.map((event, index) => {
            const isInauguration = event.id === "nextgen-inauguration";
            return (
              <div key={event.id} className="w-full shrink-0">
                <button
                  type="button"
                  onClick={() => handleMobileCardClick(event)}
                  className="w-full text-left relative rounded-[2px] border border-[#4DBC1B]/45 bg-[#111312] overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#4DBC1B] z-20"
                  />

                  {/* Monospace Header Bar Above Image */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-[#111312] font-mono tabular-nums w-full">
                    <span className="text-[11px] text-[#a1a1aa]">
                      EVT // {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] tracking-wider uppercase text-[#4DBC1B]">
                      {event.category}
                    </span>
                  </div>

                  {/* Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0f0e] border-b border-white/[0.08]">
                    {event.image ? (
                      <>
                        {!isInauguration && (
                          <>
                            <Image
                              src={event.image}
                              alt=""
                              aria-hidden="true"
                              fill
                              sizes="100vw"
                              loading="lazy"
                              className="object-cover scale-110 blur-2xl opacity-25 pointer-events-none select-none"
                            />
                            <div aria-hidden="true" className="absolute inset-0 bg-black/40 pointer-events-none" />
                          </>
                        )}
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          sizes="100vw"
                          loading="lazy"
                          className={`relative z-10 ${
                            isInauguration ? "object-cover object-center" : "object-contain p-2"
                          }`}
                        />
                      </>
                    ) : (
                      <div className="w-full h-full bg-[#111312] flex items-center justify-center">
                        <Cpu className="w-10 h-10 text-[#a1a1aa]" />
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col w-full">
                    <h3 className="text-lg font-bold tracking-[-0.02em] leading-snug text-[#f4f4f5] mb-3">
                      {event.title}
                    </h3>

                    <div className="space-y-1.5 text-xs font-mono text-[#a1a1aa] mb-3.5 tabular-nums">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[#a1a1aa] leading-relaxed line-clamp-3 mb-4">
                      {event.description}
                    </p>

                    <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between w-full">
                      <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-[#4DBC1B] flex items-center gap-1">
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── Desktop 3D Coverflow Container (md+) ────────────────────────── */}
      <motion.div
        ref={containerRef}
        className="hidden md:block relative max-w-6xl mx-auto min-h-[540px] lg:min-h-[560px] mb-8 cursor-grab active:cursor-grabbing"
        style={{
          perspective: "1400px",
          perspectiveOrigin: "50% 40%",
          y: reducedMotion ? undefined : coverflowY,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
          {events.map((event, i) => (
            <CoverflowCard
              key={event.id}
              event={event}
              index={i}
              activeIndex={activeIndex}
              total={total}
              reducedMotion={reducedMotion}
              onSelect={(idx) => goTo(idx)}
              onOpenModal={(evt) => setSelectedEvent(evt)}
            />
          ))}
        </div>
      </motion.div>

      {/* ─── Navigation Controls ───────────────────────────────────────────── */}
      <div className="relative z-20 flex items-center justify-between max-w-md mx-auto mt-6 md:mt-8 gap-2">
        {/* Counter */}
        <div className="flex items-center gap-1.5 font-mono tabular-nums shrink-0">
          <span className="text-[#4DBC1B] font-bold text-base md:text-lg">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <span className="text-[#a1a1aa] text-xs md:text-sm">/ {String(total).padStart(2, "0")}</span>
        </div>

        {/* Interactive Segment Bar Indicator */}
        <div className="flex items-center gap-1.5">
          {events.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to event ${i + 1}`}
              className={`h-1.5 rounded-[2px] transition-all duration-200 cursor-pointer ${
                i === activeIndex
                  ? "w-6 bg-[#4DBC1B]"
                  : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Prev / Next Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={goPrev}
            aria-label="Previous event"
            className="w-9 h-9 rounded-[2px] border border-white/[0.12] bg-[#111312] flex items-center justify-center text-[#f4f4f5] hover:bg-[#181b19] hover:border-white/25 active:scale-[0.95] transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={goNext}
            aria-label="Next event"
            className="w-9 h-9 rounded-[2px] border border-white/[0.12] bg-[#111312] flex items-center justify-center text-[#f4f4f5] hover:bg-[#181b19] hover:border-white/25 active:scale-[0.95] transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ─── EVENT MODAL ─── */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-[#09090b]/90"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-[#111312] border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedEvent(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#09090b] border border-white/[0.12] hover:border-white/30 flex items-center justify-center text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors z-40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Scrollable Content Body */}
              <div
                className="flex-1 overflow-y-auto p-5 sm:p-7 md:p-8 overscroll-contain"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {/* Image Banner */}
                {selectedEvent.image ? (
                  <div className="relative w-full h-56 sm:h-72 md:h-80 rounded-2xl overflow-hidden mb-5 border border-white/10 bg-black flex items-center justify-center p-2 shadow-inner">
                    <Image
                      src={selectedEvent.image}
                      alt={selectedEvent.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f0d]/90 via-transparent to-transparent pointer-events-none" />
                  </div>
                ) : null}

                {/* Category Tag */}
                <div className="mb-2.5">
                  <span className="text-[9px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full text-[#4DBC1B] border border-[#4DBC1B]/40 bg-[#4DBC1B]/10">
                    {selectedEvent.category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight mb-3">
                  {selectedEvent.title}
                </h2>

                {/* Metadata Badges */}
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-400 mb-5 bg-white/[0.03] border border-white/5 px-3 py-2 rounded-xl w-fit">
                  <span className="flex items-center gap-1.5 text-gray-200 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#4DBC1B]" />
                    {selectedEvent.date}
                  </span>
                  {selectedEvent.time && (
                    <>
                      <span className="h-2.5 w-px bg-white/20" />
                      <span className="flex items-center gap-1.5 text-gray-200 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#4DBC1B]" />
                        {selectedEvent.time}
                      </span>
                    </>
                  )}
                  <span className="h-2.5 w-px bg-white/20" />
                  <span className="flex items-center gap-1.5 text-gray-200 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#4DBC1B]" />
                    {selectedEvent.location}
                  </span>
                </div>

                {/* Overview Text */}
                <div className="space-y-2 mb-2">
                  <h4 className="text-[10px] font-bold tracking-wider text-gray-500 uppercase">
                    Event Overview
                  </h4>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                    {selectedEvent.longDescription || selectedEvent.description}
                  </p>
                </div>
              </div>

              {/* 📌 Sticky Footer Actions */}
              <div className="relative z-30 px-5 sm:px-7 md:px-8 py-4 bg-[#090b09] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                {selectedEvent.registrationLink ? (
                  <a
                    href={selectedEvent.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#4DBC1B] text-black font-extrabold text-xs tracking-wider uppercase hover:bg-[#5dd420] transition-colors shadow-[0_0_20px_rgba(77,188,27,0.4)] cursor-pointer"
                  >
                    <span>Visit Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span />
                )}

                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 text-xs font-bold transition-colors cursor-pointer"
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