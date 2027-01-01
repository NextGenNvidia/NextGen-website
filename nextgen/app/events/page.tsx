"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EventCard from "../components/EventCard";
import InteractiveDotGrid from "../components/InteractiveDotGrid";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronUp, ChevronLeft, ChevronRight, X, Calendar, Clock, MapPin, ArrowUpRight } from "lucide-react";
import { useScrollContext } from "../components/SmoothScrollProvider";
import Image, { type StaticImageData } from "next/image";
import AIArena from "./Assets/AIArena.png";
import AIArena2 from "./Assets/AIArena2.jpg";
import AIArena3 from "./Assets/AIArena3.jpeg";
import AISummit from "./Assets/AISummit.png";
import AISummit2 from "./Assets/AISummit2.jpg";
import AISummit3 from "./Assets/AISummit3.jpg";
import DomainIntro1 from "./Assets/DomainIntro1.jpg";
import DomainIntro2 from "./Assets/DomainIntro2.jpg";
import Recruitment1 from "./Assets/Recruitment1.jpg";
import Recruitment2 from "./Assets/Recruitment2.jpg";
import NextGenInauguration from "./Assets/NextGenInauguration.png";
import NextGenInauguration2 from "./Assets/NextGenInauguration2.jpg";
import NextGenInauguration3 from "./Assets/NextGenInauguration3.jpg";

interface EventItem {
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    image?: StaticImageData;
    images?: StaticImageData[];
    imageFit?: "cover" | "contain";
    placeholderEyebrow?: string;
    placeholderLabel?: string;
    placeholderSublabel?: string;
    status: "upcoming" | "past";
    registrationLink?: string;
}

const upcomingEvents: EventItem[] = [
    {
        title: "AI Arena Hackathon 2027",
        date: "Coming Soon (2027)",
        time: "TBA",
        location: "KIET Campus (TBA)",
        description: "The next edition of our 24-hour National Level Machine Learning Hackathon. Details, tracks, and schedule will be updated soon.",
        placeholderEyebrow: "NEXT EDITION // 2027",
        placeholderLabel: "AI ARENA",
        placeholderSublabel: "VISUAL TBA",
        status: "upcoming",
        registrationLink: "https://hackathon.nextgen-supercomputing.in/"
    },
];

const pastEvents: EventItem[] = [
    {
        title: "AI Arena Hackathon 2026",
        date: "March 19-20, 2026",
        time: "11:00 AM - 11:00 AM (24H)",
        location: "Central Library",
        description: "The AI Arena: Gotham Edition is a 24-hour National Level Machine Learning Hackathon followed by an exclusive AI Summit featuring industry leaders and innovators.",
        image: AIArena,
        images: [AIArena, AIArena2, AIArena3],
        imageFit: "contain",
        status: "past",
        registrationLink: "https://hackathon.nextgen-supercomputing.in/"
    },
    {
        title: "AI Summit 2026",
        date: "March 20, 2026",
        time: "11:00 AM - 5:00 PM",
        location: "Auditorium",
        description: "AI Summit 2026 explored Responsible AI and digital transformation. Through expert panels and power talks, the event fostered industry-academia connections and prepared attendees for an AI-driven future.",
        image: AISummit,
        images: [AISummit, AISummit2, AISummit3],
        imageFit: "contain",
        status: "past",
        registrationLink: "https://aisummit.kiet.edu/"
    },
    {
        title: "NextGen Supercomputing Inauguration",
        date: "November 6, 2025",
        time: "11:00 AM ",
        location: "NextGen Supercomputing Lab",
        description: "The Department of CSE (AI & AIML) launched the NextGen Supercomputing Club on 6th November 2025 with the motto \"Building Production Brains\". Powered by the NVIDIA DGX A100 Supercomputer, the club supports student research in AI, ML, Generative AI, and High-Performance Computing.",
        image: NextGenInauguration,
        images: [NextGenInauguration, NextGenInauguration2, NextGenInauguration3],
        imageFit: "cover",
        status: "past",
        registrationLink: "https://lnkd.in/p/g9vUaWiP"
    },
    {
        title: "First Year Domain Intro",
        date: "2026",
        time: "TBA",
        location: "KIET Campus",
        description: "An introductory session for first-year students covering NextGen Supercomputing's technical, creative, and management domains.",
        image: DomainIntro1,
        images: [DomainIntro1, DomainIntro2],
        imageFit: "cover",
        status: "past",
    },
    {
        title: "Club Recruitment",
        date: "September 2026",
        time: "TBA",
        location: "KIET Campus",
        description: "NextGen Supercomputing recruitment drive welcoming new members across AIML, DSA/CP, Development, Open Source, Creatives, PR, and Events.",
        image: Recruitment1,
        images: [Recruitment1, Recruitment2],
        imageFit: "cover",
        status: "past",
    },
];

export default function EventsPage() {
    const { scrollTo } = useScrollContext();
    const [showTop, setShowTop] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const totalEventsCount = upcomingEvents.length + pastEvents.length;

    const modalImages: StaticImageData[] = selectedEvent
        ? selectedEvent.images && selectedEvent.images.length > 0
            ? selectedEvent.images
            : selectedEvent.image
            ? [selectedEvent.image]
            : []
        : [];

    const openEventModal = (event: EventItem) => {
        setSelectedEvent(event);
        setActiveImageIndex(0);
    };

    useEffect(() => {
        if (!selectedEvent) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSelectedEvent(null);
            } else if (e.key === "ArrowRight" && modalImages.length > 1) {
                setActiveImageIndex((prev) => (prev + 1) % modalImages.length);
            } else if (e.key === "ArrowLeft" && modalImages.length > 1) {
                setActiveImageIndex((prev) => (prev - 1 + modalImages.length) % modalImages.length);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedEvent, modalImages.length]);

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 300);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <main className="min-h-screen bg-[#09090b] text-[#f4f4f5] relative">
            <Navbar />

            {/* Background */}
            <div className="fixed inset-0 z-0 opacity-25 pointer-events-none">
                <InteractiveDotGrid startAnimation={true} />
            </div>

            {/* Hero Section */}
            <section className="relative z-10 pt-36 pb-12 px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[1.05] mb-5">
                        Events & <span className="text-[#4DBC1B]">Workshops</span>
                    </h1>
                    <p className="text-[#a1a1aa] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed text-balance">
                        Hackathons, technical summits, and lab sessions hosted by NextGen Supercomputing.
                    </p>
                    <p className="mt-5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#a1a1aa] tabular-nums">
                        ARCHIVE // {totalEventsCount} EVENTS &nbsp;·&nbsp; {upcomingEvents.length} UPCOMING &nbsp;·&nbsp; {pastEvents.length} PAST
                    </p>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="relative z-10 px-4 md:px-12 pb-16 max-w-7xl mx-auto">
                <div className="flex items-center justify-between pb-4 mb-8 border-b border-white/[0.08]">
                    <h2 className="text-xs sm:text-sm font-mono font-semibold text-[#f4f4f5] tracking-[0.18em] uppercase tabular-nums">
                        Upcoming ({upcomingEvents.length})
                    </h2>
                    <span className="text-[11px] font-mono text-[#a1a1aa] tracking-widest uppercase">
                        Schedule
                    </span>
                </div>

                {upcomingEvents.length === 1 ? (
                    <EventCard
                        {...upcomingEvents[0]}
                        variant="featured"
                        indexLabel="EVT // UPCOMING"
                        onOpenModal={() => openEventModal(upcomingEvents[0])}
                    />
                ) : upcomingEvents.length > 1 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/[0.08] rounded-[2px] overflow-hidden">
                        {upcomingEvents.map((event, index) => (
                            <EventCard
                                key={event.title}
                                {...event}
                                variant="archive"
                                indexLabel={`UP // ${String(index + 1).padStart(2, "0")}`}
                                onOpenModal={() => openEventModal(event)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 px-6 rounded-[2px] border border-white/[0.08] bg-[#111312] max-w-md mx-auto">
                        <p className="text-[#f4f4f5] text-base font-medium">No upcoming events right now</p>
                        <p className="text-[#a1a1aa] text-sm mt-1">Check back soon for new announcements and workshops.</p>
                    </div>
                )}
            </section>

            {/* Past Events */}
            <section className="relative z-10 px-4 md:px-12 pb-24 max-w-7xl mx-auto">
                <div className="flex items-center justify-between pb-4 mb-8 border-b border-white/[0.08]">
                    <h2 className="text-xs sm:text-sm font-mono font-semibold text-[#a1a1aa] tracking-[0.18em] uppercase tabular-nums">
                        Past Events ({pastEvents.length})
                    </h2>
                    <span className="text-[11px] font-mono text-[#a1a1aa] tracking-widest uppercase">
                        Archive
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/[0.08] rounded-[2px] overflow-hidden">
                    {pastEvents.map((event, index) => (
                        <EventCard
                            key={event.title}
                            {...event}
                            variant="archive"
                            indexLabel={`EVT // ${String(pastEvents.length - index).padStart(2, "0")}`}
                            onOpenModal={() => openEventModal(event)}
                        />
                    ))}
                </div>
            </section>

            <Footer />

            {/* Event Popup Modal with Images Carousel */}
            <AnimatePresence>
                {selectedEvent && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedEvent(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#09090b]/90"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: 10 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-label={selectedEvent.title}
                            className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-[2px] bg-[#111312] border border-white/[0.12] overflow-hidden"
                        >
                            {/* Top Modal Header Bar */}
                            <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.08] bg-[#0d0f0e] font-mono">
                                <span className="text-[11px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                                    {selectedEvent.status === "upcoming" ? "EVT // UPCOMING" : "EVT // ARCHIVE"}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setSelectedEvent(null)}
                                    aria-label="Close modal"
                                    className="w-8 h-8 rounded-[2px] border border-white/[0.08] bg-[#111312] hover:border-white/[0.2] flex items-center justify-center text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors cursor-pointer"
                                >
                                    <X className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </div>

                            {/* Scrollable Body */}
                            <div className="flex-1 overflow-y-auto">
                                {/* Images Carousel */}
                                <div className="relative aspect-[16/10] w-full bg-[#0d0f0e] border-b border-white/[0.08] overflow-hidden">
                                    {modalImages.length > 0 ? (
                                        <>
                                            {selectedEvent.imageFit === "contain" && (
                                                <>
                                                    <Image
                                                        src={modalImages[activeImageIndex]}
                                                        alt=""
                                                        aria-hidden="true"
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 768px"
                                                        className="object-cover scale-110 blur-2xl opacity-25 pointer-events-none select-none"
                                                    />
                                                    <div aria-hidden="true" className="absolute inset-0 bg-black/40 pointer-events-none" />
                                                </>
                                            )}
                                            <Image
                                                src={modalImages[activeImageIndex]}
                                                alt={`${selectedEvent.title} image ${activeImageIndex + 1}`}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 768px"
                                                className={`relative z-10 ${
                                                    selectedEvent.imageFit === "contain"
                                                        ? "object-contain p-3"
                                                        : "object-cover object-center"
                                                }`}
                                            />

                                            {/* Carousel Controls */}
                                            {modalImages.length > 1 && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setActiveImageIndex((prev) => (prev - 1 + modalImages.length) % modalImages.length)
                                                        }
                                                        aria-label="Previous image"
                                                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-[2px] border border-white/[0.16] bg-[#09090b]/85 hover:bg-[#181b19] text-[#f4f4f5] flex items-center justify-center transition-colors cursor-pointer"
                                                    >
                                                        <ChevronLeft className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setActiveImageIndex((prev) => (prev + 1) % modalImages.length)
                                                        }
                                                        aria-label="Next image"
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-[2px] border border-white/[0.16] bg-[#09090b]/85 hover:bg-[#181b19] text-[#f4f4f5] flex items-center justify-center transition-colors cursor-pointer"
                                                    >
                                                        <ChevronRight className="w-4 h-4" />
                                                    </button>
                                                </>
                                            )}

                                            {/* Image Counter */}
                                            <div className="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-[2px] border border-white/[0.12] bg-[#09090b]/85 text-[10px] font-mono text-[#f4f4f5] tabular-nums">
                                                {String(activeImageIndex + 1).padStart(2, "0")} / {String(modalImages.length).padStart(2, "0")}
                                            </div>
                                        </>
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                                            {selectedEvent.placeholderEyebrow && (
                                                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#4DBC1B] mb-2">
                                                    {selectedEvent.placeholderEyebrow}
                                                </p>
                                            )}
                                            <p className="text-2xl font-bold text-[#f4f4f5] uppercase">
                                                {selectedEvent.placeholderLabel || selectedEvent.title}
                                            </p>
                                            {selectedEvent.placeholderSublabel && (
                                                <span className="mt-3 inline-block text-[10px] font-mono uppercase tracking-[0.18em] text-[#a1a1aa] border border-white/[0.1] bg-[#111312] px-3 py-1 rounded-[2px]">
                                                    {selectedEvent.placeholderSublabel}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Details */}
                                <div className="p-5 sm:p-7 space-y-5">
                                    <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#f4f4f5]">
                                        {selectedEvent.title}
                                    </h2>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/[0.08] bg-[#0d0f0e] rounded-[2px] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] font-mono tabular-nums">
                                        <div className="p-3">
                                            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#a1a1aa]">
                                                <Calendar className="w-3 h-3 text-[#4DBC1B]" aria-hidden="true" />
                                                <span>Date</span>
                                            </div>
                                            <p className="text-xs text-[#f4f4f5] mt-1">{selectedEvent.date}</p>
                                        </div>
                                        <div className="p-3">
                                            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#a1a1aa]">
                                                <Clock className="w-3 h-3 text-[#4DBC1B]" aria-hidden="true" />
                                                <span>Time</span>
                                            </div>
                                            <p className="text-xs text-[#f4f4f5] mt-1">{selectedEvent.time}</p>
                                        </div>
                                        <div className="p-3">
                                            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#a1a1aa]">
                                                <MapPin className="w-3 h-3 text-[#4DBC1B]" aria-hidden="true" />
                                                <span>Venue</span>
                                            </div>
                                            <p className="text-xs text-[#f4f4f5] mt-1">{selectedEvent.location}</p>
                                        </div>
                                    </div>

                                    <p className="text-sm text-[#a1a1aa] leading-relaxed">
                                        {selectedEvent.description}
                                    </p>
                                </div>
                            </div>

                            {/* Sticky Footer */}
                            <div className="px-5 sm:px-7 py-4 border-t border-white/[0.08] bg-[#0d0f0e] flex flex-wrap items-center justify-between gap-3">
                                {selectedEvent.registrationLink ? (
                                    <a
                                        href={selectedEvent.registrationLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#4DBC1B] text-[#09090b] text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[#5cd126] transition-colors"
                                    >
                                        <span>{selectedEvent.status === "upcoming" ? "Register Now" : "Visit Link"}</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                ) : (
                                    <span />
                                )}

                                <button
                                    type="button"
                                    onClick={() => setSelectedEvent(null)}
                                    className="px-4 py-2.5 rounded-[2px] border border-white/[0.12] bg-[#111312] text-xs font-mono uppercase tracking-wider text-[#a1a1aa] hover:text-[#f4f4f5] hover:border-white/[0.2] transition-colors cursor-pointer"
                                >
                                    Close
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Scroll-to-top button */}
            <AnimatePresence>
                {showTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => scrollTo(0, { duration: 1.4 })}
                        className="fixed bottom-8 right-6 z-50 p-3 rounded-full bg-[#111312] border border-white/[0.16] text-[#f4f4f5] hover:bg-[#181b19] hover:border-white/30 active:scale-[0.95] transition-all cursor-pointer"
                        aria-label="Scroll to top"
                    >
                        <ChevronUp className="w-5 h-5" />
                    </motion.button>
                )}
            </AnimatePresence>
        </main>
    );
}