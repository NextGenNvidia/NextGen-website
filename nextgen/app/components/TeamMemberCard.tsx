"use client";

import { Github, Linkedin, Twitter, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import DotMatrixGlyph from "./DotMatrixGlyph";

interface TeamMemberProps {
    name: string;
    role: string;
    image?: string;
    bio: string;
    socials?: {
        github?: string;
        linkedin?: string;
        twitter?: string;
    };
    variant?: "lead" | "core";
    indexLabel?: string;
}

export default function TeamMemberCard({
    name,
    role,
    image,
    bio,
    socials,
    variant = "core",
    indexLabel,
}: TeamMemberProps) {
    const isLead = variant === "lead";

    return (
        <div
            className={`group relative w-full h-full bg-[#111312] border-r border-b border-white/[0.08] hover:bg-[#181b19] transition-colors duration-150 flex flex-col ${
                isLead ? "sm:col-span-2 p-5 sm:p-6" : "p-5"
            }`}
        >
            {/* Top monospace index */}
            {indexLabel && (
                <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono text-[#a1a1aa] tracking-widest uppercase tabular-nums shrink-0">
                        {indexLabel}
                    </span>
                    <span className="text-[10px] font-mono text-[#4DBC1B] tracking-wider uppercase truncate">
                        {role}
                    </span>
                </div>
            )}

            <div
                className={
                    isLead
                        ? "flex flex-col sm:flex-row items-start sm:items-center gap-5 flex-1"
                        : "flex flex-col flex-1"
                }
            >
                {/* 5x5 Dot-Matrix Glyph / Real Photo */}
                <div
                    className={`relative rounded-[2px] overflow-hidden border border-white/[0.08] bg-[#0d0f0e] group-hover:border-[#4DBC1B]/45 group-hover:bg-[#141815] transition-colors duration-150 shrink-0 flex items-center justify-center ${
                        isLead ? "w-16 h-16 p-2.5" : "w-11 h-11 p-1.5 mb-4"
                    }`}
                >
                    {image ? (
                        <Image
                            src={image}
                            alt={name}
                            fill
                            sizes={isLead ? "64px" : "44px"}
                            loading="lazy"
                            className="object-cover"
                        />
                    ) : (
                        <DotMatrixGlyph name={name} />
                    )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 min-w-0 w-full">
                    <h3
                        className={`font-bold tracking-[-0.02em] text-[#f4f4f5] leading-snug ${
                            isLead ? "text-lg sm:text-xl mb-1" : "text-base mb-1"
                        }`}
                    >
                        {name}
                    </h3>

                    {!indexLabel && (
                        <p className="text-[11px] font-mono font-semibold text-[#4DBC1B] tracking-wider uppercase mb-2">
                            {role}
                        </p>
                    )}

                    <p className="text-[#a1a1aa] text-xs leading-relaxed mb-4">
                        {bio}
                    </p>

                    {/* Social Links pinned to bottom */}
                    <div className="mt-auto pt-3 border-t border-white/[0.06] flex items-center gap-3.5">
                        {socials?.github && (
                            <a
                                href={socials.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} GitHub`}
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                            >
                                <Github className="w-3.5 h-3.5" />
                                <ArrowUpRight className="w-3 h-3 opacity-60" />
                            </a>
                        )}
                        {socials?.linkedin && (
                            <a
                                href={socials.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} LinkedIn`}
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                            >
                                <Linkedin className="w-3.5 h-3.5" />
                                <ArrowUpRight className="w-3 h-3 opacity-60" />
                            </a>
                        )}
                        {socials?.twitter && (
                            <a
                                href={socials.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} Twitter`}
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                            >
                                <Twitter className="w-3.5 h-3.5" />
                                <ArrowUpRight className="w-3 h-3 opacity-60" />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
