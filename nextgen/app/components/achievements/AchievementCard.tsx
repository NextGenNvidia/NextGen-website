"use client";

import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  BookOpen,
  FileText,
  Users,
  Mic,
  Cpu,
  Trophy,
  Award,
  GitBranch,
  Cloud,
  Star,
  Crown,
  Calendar,
  Handshake,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import DotMatrixGlyph from "../DotMatrixGlyph";
import AchievementFlowGraph from "./AchievementFlowGraph";
import type { MemberAchievement } from "./achievementsData";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  BookOpen,
  FileText,
  Users,
  Mic,
  Cpu,
  Trophy,
  Award,
  GitBranch,
  Cloud,
  Star,
  Crown,
  Calendar,
  Handshake,
};

function toTitleCase(name: string): string {
  return name
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

interface AchievementCardProps {
  member: MemberAchievement;
  index: number;
}

export default function AchievementCard({ member, index }: AchievementCardProps) {
  const [hoveredCategories, setHoveredCategories] = useState<string[]>([]);
  const paddedIndex = String(index + 1).padStart(2, "0");
  const displayName = toTitleCase(member.name);
  const useTwoColLedger = member.outputs.length > 6;

  return (
    <article
      id={`achiever-${paddedIndex}`}
      className="scroll-mt-24 w-full max-w-[1400px] mx-auto rounded-[2px] border border-white/[0.08] bg-[#111312] hover:border-white/[0.16] transition-colors duration-150 overflow-hidden css-scroll-reveal"
    >
      {/* Top Hairline Bar */}
      <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3 border-b border-white/[0.08] bg-[#0d0f0e] font-mono tabular-nums">
        <span className="text-[11px] text-[#a1a1aa] tracking-[0.16em] uppercase">
          ACH // {paddedIndex}
        </span>
        <span className="text-[11px] text-[#4DBC1B] tracking-[0.14em] uppercase">
          {member.outputs.length} MILESTONES
        </span>
      </div>

      {/* 2-Column Architectural Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Member Identity (~5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            {/* Identity Header: 5x5 Dot-Matrix Glyph + Name + Role */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 p-2 rounded-[2px] border border-white/[0.08] bg-[#0d0f0e] shrink-0 flex items-center justify-center">
                <DotMatrixGlyph name={displayName} />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#f4f4f5] leading-tight">
                  {displayName}
                </h2>
                <p className="text-[11px] font-mono font-semibold text-[#4DBC1B] tracking-[0.14em] uppercase mt-1">
                  {member.role}
                </p>
              </div>
            </div>

            {/* Bio */}
            <p className="text-sm text-[#a1a1aa] leading-relaxed">
              {member.description}
            </p>

            {/* Skills Chips */}
            <div className="border-t border-white/[0.06] pt-4">
              <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#a1a1aa]/70 mb-2">
                Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 text-[11px] font-mono text-[#c4c4cc] bg-[#161917] border border-white/[0.08] rounded-[2px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Focus Tracks (mobile only — shown in Signal Map on md+) */}
            <div className="md:hidden">
              <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#a1a1aa]/70 mb-2">
                Focus Tracks
              </span>
              <div className="flex flex-wrap gap-1.5">
                {member.inputs.map((input) => (
                  <span
                    key={input.id}
                    onMouseEnter={() => setHoveredCategories(input.categories)}
                    onMouseLeave={() => setHoveredCategories([])}
                    className="inline-flex items-center px-2.5 py-1 rounded-[2px] border border-white/[0.08] bg-[#0d0f0e] hover:border-[#4DBC1B]/45 hover:text-[#f4f4f5] text-[11px] font-mono text-[#a1a1aa] transition-colors cursor-default"
                  >
                    {input.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Social / Verification Links */}
          <div className="mt-auto pt-5 border-t border-white/[0.06] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {member.socials.github && (
                <a
                  href={member.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${displayName} GitHub`}
                  className="p-2 rounded-[2px] bg-[#0d0f0e] border border-white/[0.08] text-[#a1a1aa] hover:text-[#f4f4f5] hover:border-white/[0.16] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {member.socials.linkedin && (
                <a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${displayName} LinkedIn`}
                  className="p-2 rounded-[2px] bg-[#0d0f0e] border border-white/[0.08] text-[#a1a1aa] hover:text-[#f4f4f5] hover:border-white/[0.16] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {member.socials.email && (
                <a
                  href={member.socials.email}
                  aria-label={`${displayName} Email`}
                  className="p-2 rounded-[2px] bg-[#0d0f0e] border border-white/[0.08] text-[#a1a1aa] hover:text-[#f4f4f5] hover:border-white/[0.16] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#52525b] tabular-nums">
              NODE // {paddedIndex}
            </span>
          </div>
        </div>

        {/* Right Column: Flow Graph on md+, Hairline Ledger on < md */}
        <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/[0.08] flex flex-col">
          {/* Desktop Schematic Flow Graph */}
          <div className="hidden md:flex flex-col flex-1">
            <AchievementFlowGraph
              memberName={displayName}
              inputs={member.inputs}
              outputs={member.outputs}
            />
          </div>

          {/* Mobile Hairline Milestone Ledger */}
          <div className="md:hidden flex flex-col flex-1">
            <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/[0.08] bg-[#0d0f0e]/60">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#a1a1aa]">
                Milestone Ledger
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#a1a1aa]/70">
                Verified Records
              </span>
            </div>

            <div
              className={
                useTwoColLedger
                  ? "grid grid-cols-1 sm:grid-cols-2 divide-y divide-white/[0.06] flex-1"
                  : "divide-y divide-white/[0.06] flex-1 flex flex-col justify-center"
              }
            >
              {member.outputs.map((output, idx) => {
                const IconComponent = iconMap[output.icon] || Award;
                const isHighlighted =
                  hoveredCategories.length > 0 &&
                  output.categories.some((c) => hoveredCategories.includes(c));
                const isDimmed = hoveredCategories.length > 0 && !isHighlighted;

                return (
                  <div
                    key={output.id}
                    className={`flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-l-2 transition-colors duration-150 ${
                      isHighlighted
                        ? "border-[#4DBC1B] bg-[#181b19]"
                        : "border-transparent hover:border-[#4DBC1B] hover:bg-[#181b19]"
                    } ${isDimmed ? "opacity-45" : "opacity-100"}`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 bg-[#4DBC1B] shrink-0"
                      />
                      <span className="text-[11px] font-mono text-[#a1a1aa] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <IconComponent
                        className="w-4 h-4 text-[#4DBC1B] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-[#e4e4e7] truncate">
                        {output.label}
                      </span>
                    </div>

                    <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.12em] text-[#a1a1aa] shrink-0">
                      {output.categories[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
