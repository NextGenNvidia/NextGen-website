"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EventCard from "../components/EventCard";
import InteractiveDotGrid from "../components/InteractiveDotGrid";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { useScrollContext } from "../components/SmoothScrollProvider";
import type { StaticImageData } from "next/image";
import AIArena from "./Assets/AIArena.png";
import AISummit from "./Assets/AISummit.png";
import NextGenInauguration from "./Assets/NextGenInauguration.png";

interface EventItem {
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    image?: StaticImageData;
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
        imageFit: "cover",
        status: "past",
        registrationLink: "https://lnkd.in/p/g9vUaWiP"
    },
];

export default function EventsPage() {
    const { scrollTo } = useScrollContext();
    const [showTop, setShowTop] = useState(false);
    const totalEventsCount = upcomingEvents.length + pastEvents.length;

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
                    />
                ) : upcomingEvents.length > 1 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/[0.08] rounded-[2px] overflow-hidden">
                        {upcomingEvents.map((event, index) => (
                            <EventCard
                                key={event.title}
                                {...event}
                                variant="archive"
                                indexLabel={`UP // ${String(index + 1).padStart(2, "0")}`}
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
                        />
                    ))}
                </div>
            </section>

            <Footer />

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