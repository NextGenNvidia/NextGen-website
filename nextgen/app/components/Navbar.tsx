"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useScrollContext } from "./SmoothScrollProvider";

const navLinks = [
    { name: "Home", href: "/home", id: "home" },
    { name: "Team", href: "/team" },
    { name: "Events", href: "/events" },
    { name: "Achievements", href: "/achievements" },
];

export default function Navbar() {
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const lastScrollY = useRef(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { scrollTo } = useScrollContext();
    const router = useRouter();
    const pathname = usePathname();

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const diff = latest - lastScrollY.current;
        if (diff > 5 && latest > 100) {
            setHidden(true);
            setMobileMenuOpen(false);
        } else if (diff < -5) {
            setHidden(false);
        }
        setScrolled(latest > 50);
        lastScrollY.current = latest;
    });

    const handleAnchorClick = useCallback(
        (e: React.MouseEvent, link: { href: string; id?: string }) => {
            if (!link.id) return;

            e.preventDefault();
            setMobileMenuOpen(false);

            if (pathname === "/") {
                scrollTo(`#${link.id}`, { offset: -80 });
            } else {
                sessionStorage.setItem("pendingScroll", link.id);
                router.push("/");
            }
        },
        [pathname, router, scrollTo]
    );

    return (
        <>
            <motion.nav
                initial={false}
                animate={{
                    y: hidden ? -100 : 0,
                    opacity: hidden ? 0 : 1,
                }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-4 md:px-12 transition-colors duration-300 ${
                    scrolled || mobileMenuOpen
                        ? "bg-[#09090b]/85 backdrop-blur-sm border-b border-white/[0.08]"
                        : "bg-transparent border-b border-transparent"
                }`}
            >
                <Link href="/" className="text-base md:text-lg font-bold tracking-tight z-50 relative">
                    <span className="text-[#4DBC1B]">NEXTGEN</span>{" "}
                    <span className="text-[#f4f4f5] hidden sm:inline">SuperComputing</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => {
                        const isActive =
                            (link.id === "home" && pathname === "/") ||
                            (link.href !== "/home" && pathname === link.href);

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={(e) => (link.id ? handleAnchorClick(e, link) : undefined)}
                                className={`text-sm font-medium transition-colors px-4 py-2 rounded-md ${
                                    isActive
                                        ? "text-[#4DBC1B]"
                                        : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                                }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>

                <div className="hidden md:block">
                    <Link
                        href="/contact"
                        className="px-4 py-2 text-sm font-semibold text-[#09090b] bg-[#4DBC1B] rounded-md hover:bg-[#5cd126] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                    >
                        Contact Us
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden z-50 relative text-[#f4f4f5] p-1"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 bg-[#09090b] md:hidden flex flex-col"
                    >
                        {/* Top Header Bar matching closed rail */}
                        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
                            <Link
                                href="/"
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-base font-bold tracking-tight"
                            >
                                <span className="text-[#4DBC1B]">NEXTGEN</span>{" "}
                                <span className="text-[#f4f4f5]">SuperComputing</span>
                            </Link>

                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(false)}
                                aria-label="Close menu"
                                className="w-9 h-9 rounded-[2px] border border-white/[0.08] bg-[#111312] flex items-center justify-center text-[#f4f4f5] hover:border-white/[0.16] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                            >
                                <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Left-Aligned Hairline Navigation List */}
                        <nav aria-label="Mobile navigation" className="flex-1 flex flex-col">
                            {navLinks.map((link, index) => {
                                const isActive =
                                    (link.id === "home" && pathname === "/") ||
                                    (link.href !== "/home" && pathname === link.href);

                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={(e) => {
                                            if (link.id) {
                                                handleAnchorClick(e, link);
                                            } else {
                                                setMobileMenuOpen(false);
                                            }
                                        }}
                                        className={`flex items-center justify-between px-5 py-4 border-b border-white/[0.06] border-l-2 transition-colors ${
                                            isActive
                                                ? "border-l-[#4DBC1B] bg-[#111312] text-[#f4f4f5]"
                                                : "border-l-transparent text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#111312]/50"
                                        }`}
                                    >
                                        <span className="flex items-center gap-4">
                                            <span
                                                className={`text-xs font-mono tabular-nums ${
                                                    isActive ? "text-[#4DBC1B]" : "text-[#71717a]"
                                                }`}
                                            >
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <span className="text-lg font-medium">{link.name}</span>
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className={`text-sm font-mono ${
                                                isActive ? "text-[#4DBC1B]" : "text-[#71717a]"
                                            }`}
                                        >
                                            &rarr;
                                        </span>
                                    </Link>
                                );
                            })}

                            {/* Sharp Primary CTA */}
                            <div className="px-5 pt-6 pb-8">
                                <Link
                                    href="/contact"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block w-full py-3 text-center text-sm font-medium rounded-[2px] transition-colors ${
                                        pathname === "/contact"
                                            ? "border border-[#4DBC1B] text-[#4DBC1B] bg-[#111312]"
                                            : "bg-[#4DBC1B] text-[#09090b] hover:bg-[#5cd126] active:scale-[0.98]"
                                    }`}
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
