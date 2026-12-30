"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, User } from "lucide-react";
import Image from "next/image";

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
    delay?: number;
}

export default function TeamMemberCard({ name, role, image, bio, socials, delay = 0 }: TeamMemberProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(delay, 0.24) }}
            viewport={{ once: true }}
            className="group relative w-full h-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 md:p-6 overflow-hidden hover:border-[#4DBC1B]/50 transition-colors duration-300 flex flex-col"
        >
            {/* Subtle Hover Tint */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#4DBC1B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center flex-1">
                {/* Image Container */}
                <div className="relative w-20 h-20 md:w-28 md:h-28 mb-3 md:mb-5 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-[#4DBC1B]/80 transition-colors duration-300 bg-zinc-900 shrink-0">
                    {image ? (
                        <Image
                            src={image}
                            alt={name}
                            fill
                            sizes="112px"
                            loading="lazy"
                            className="object-cover"
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-gray-600 group-hover:text-[#4DBC1B] transition-colors">
                            <User className="w-10 h-10 md:w-12 md:h-12" />
                        </div>
                    )}
                </div>

                <h3 className="text-sm md:text-lg font-bold text-white mb-1 group-hover:text-[#4DBC1B] transition-colors leading-snug">
                    {name}
                </h3>
                <p className="text-[11px] md:text-xs text-[#4DBC1B] mb-2.5 md:mb-3 font-semibold tracking-wider uppercase">
                    {role}
                </p>
                <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-3 md:line-clamp-none">
                    {bio}
                </p>

                {/* Social Links pinned to bottom for uniform row alignment */}
                <div className="mt-auto pt-2 flex items-center justify-center gap-3">
                    {socials?.github && (
                        <a
                            href={socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} GitHub`}
                            className="text-gray-500 hover:text-white transition-colors"
                        >
                            <Github className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {socials?.linkedin && (
                        <a
                            href={socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} LinkedIn`}
                            className="text-gray-500 hover:text-[#0077b5] transition-colors"
                        >
                            <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                    {socials?.twitter && (
                        <a
                            href={socials.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} Twitter`}
                            className="text-gray-500 hover:text-[#1DA1F2] transition-colors"
                        >
                            <Twitter className="w-4 h-4 md:w-5 md:h-5" />
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
