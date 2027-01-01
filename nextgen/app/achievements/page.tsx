"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import InteractiveDotGrid from "../components/InteractiveDotGrid";
import AchievementHero from "../components/achievements/AchievementHero";
import AchievementCard from "../components/achievements/AchievementCard";
import { achievementsData } from "../components/achievements/achievementsData";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useScrollContext } from "../components/SmoothScrollProvider";

export default function AchievementsPage() {
  const { scrollTo } = useScrollContext();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#09090b] text-[#f4f4f5] relative">
      <Navbar />

      {/* Background: Interactive dot grid */}
      <div className="fixed inset-0 z-0 opacity-25 pointer-events-none">
        <InteractiveDotGrid startAnimation={true} />
      </div>

      {/* Hero Section */}
      <AchievementHero />

      {/* Achievement Dossiers */}
      <section className="relative z-10 px-4 md:px-8 pb-24 max-w-[1400px] mx-auto space-y-6">
        {achievementsData.map((member, index) => (
          <AchievementCard key={member.id} member={member} index={index} />
        ))}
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
