"use client";

import Link from "next/link";
import { Mail, Instagram, Linkedin } from "lucide-react";

const footerRoutes = [
    { label: "Home", href: "/" },
    { label: "Team", href: "/team" },
    { label: "Events", href: "/events" },
    { label: "Achievements", href: "/achievements" },
    { label: "Contact", href: "/contact" },
];

const clubSocials = [
    { label: "dgxcoe@kiet.edu", href: "mailto:dgxcoe@kiet.edu", icon: Mail },
    { label: "Instagram", href: "https://www.instagram.com/nextgen.kiet/", icon: Instagram },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nextgen-supercomputing/", icon: Linkedin },
];

export default function Footer() {
    return (
        <footer className="relative bg-[#09090b] pt-16 md:pt-28 pb-8 px-5 md:px-8 border-t border-white/[0.08] overflow-hidden">
            {/* Upper Row: CTA Headline + Structured Quick Links */}
            <div className="max-w-6xl mx-auto mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
                <div className="text-left">
                    <h2 className="text-3xl md:text-5xl font-black tracking-[-0.035em] leading-[1.08]">
                        <span className="text-[#f4f4f5]">Experience power</span>
                        <br />
                        <span className="text-[#f4f4f5]">like </span>
                        <span className="text-[#4DBC1B]">NEVER BEFORE</span>
                    </h2>
                </div>

                {/* Quick Routes & Socials */}
                <div className="grid grid-cols-[0.8fr_1.2fr] gap-6 sm:flex sm:flex-row sm:gap-12 justify-start md:justify-end text-left">
                    <div>
                        <span className="block text-[10px] font-mono font-semibold tracking-[0.2em] text-[#a1a1aa] uppercase mb-3">
                            Navigation
                        </span>
                        <ul className="space-y-2">
                            {footerRoutes.map((route) => (
                                <li key={route.href}>
                                    <Link
                                        href={route.href}
                                        className="text-xs font-mono text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                                    >
                                        {route.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <span className="block text-[10px] font-mono font-semibold tracking-[0.2em] text-[#a1a1aa] uppercase mb-3">
                            Connect
                        </span>
                        <ul className="space-y-2">
                            {clubSocials.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <li key={social.label}>
                                        <a
                                            href={social.href}
                                            target={social.href.startsWith("http") ? "_blank" : undefined}
                                            rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                            className="inline-flex items-center gap-2 text-xs font-mono text-[#a1a1aa] hover:text-[#4DBC1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded"
                                        >
                                            <Icon className="w-3.5 h-3.5" />
                                            <span>{social.label}</span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Large Brand Name */}
            <div className="text-center mb-14">
                <h3 className="text-[clamp(1.35rem,6.6vw,2.25rem)] sm:text-4xl md:text-7xl lg:text-8xl whitespace-nowrap font-black tracking-[-0.04em] leading-none">
                    <span className="text-[#4DBC1B]">NEXTGEN</span>{" "}
                    <span className="text-[#f4f4f5]">SuperComputing</span>
                </h3>
            </div>

            {/* Divider */}
            <div className="max-w-6xl mx-auto">
                <div className="h-px bg-white/[0.08] mb-6" />

                {/* Bottom Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                    <span className="text-xs font-mono text-[#a1a1aa]">
                        <span className="text-[#4DBC1B]">NEXTGEN</span>{" "}
                        <span>SuperComputing</span>
                    </span>

                    <span className="text-xs font-mono text-[#a1a1aa] tabular-nums">
                        © 2027 All rights reserved.
                    </span>
                </div>
            </div>
        </footer>
    );
}
