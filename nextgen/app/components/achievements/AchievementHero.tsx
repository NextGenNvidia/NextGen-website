"use client";

import { useEffect, useState } from "react";
import { achievementsData } from "./achievementsData";

function toTitleCase(name: string): string {
  return name
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function AchievementHero() {
  const [activeId, setActiveId] = useState("achiever-01");
  const memberCount = achievementsData.length;
  const totalMilestones = achievementsData.reduce(
    (sum, member) => sum + member.outputs.length,
    0
  );

  useEffect(() => {
    const ids = achievementsData.map(
      (_, i) => `achiever-${String(i + 1).padStart(2, "0")}`
    );
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative z-10 pt-36 pb-12 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[1.05] mb-5">
          <span className="text-[#f4f4f5]">Member </span>
          <span className="text-[#4DBC1B]">Achievements</span>
        </h1>
        <p className="text-[#a1a1aa] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed text-balance">
          Recognizing students building in Artificial Intelligence, High Performance Computing, Open Source, and Research.
        </p>
        <p className="mt-5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#a1a1aa] tabular-nums">
          ARCHIVE // {memberCount} MEMBERS &nbsp;·&nbsp; {totalMilestones} MILESTONES
        </p>

        {/* Quick-Jump Index Bar */}
        <nav
          aria-label="Member achievements quick jump"
          className="mt-8 inline-flex flex-wrap items-center justify-center border border-white/[0.08] bg-[#111312] rounded-[2px] divide-x divide-y sm:divide-y-0 divide-white/[0.08] max-w-full overflow-x-auto"
        >
          {achievementsData.map((member, index) => {
            const num = String(index + 1).padStart(2, "0");
            const targetId = `achiever-${num}`;
            const isActive = activeId === targetId;
            return (
              <a
                key={member.id}
                href={`#${targetId}`}
                onClick={() => setActiveId(targetId)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] border-b-2 ${
                  isActive
                    ? "text-[#f4f4f5] bg-[#181b19] border-b-[#4DBC1B]"
                    : "text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#181b19] border-b-transparent"
                }`}
              >
                <span className="text-[#4DBC1B] tabular-nums">{num}</span>
                <span>{toTitleCase(member.name)}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
