"use client";

import { useState, useEffect } from "react";
import LoadingScreen from "./LoadingScreen";
import Navbar from "./Navbar";
import Hero from "./Hero";

// Resets on full page load / hard refresh, persists across client-side route navigation
let hasPlayedLoader = false;

export default function HomeClient({
    children,
}: {
    children: React.ReactNode;
}) {
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!hasPlayedLoader && !prefersReducedMotion) {
            setLoading(true);
        }
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <main className="flex min-h-screen flex-col">
                <Navbar />
                <Hero />
                {children}
            </main>
        );
    }

    return (
        <>
            {loading && (
                <LoadingScreen
                    onComplete={() => {
                        hasPlayedLoader = true;
                        setLoading(false);
                    }}
                />
            )}
            {!loading && (
                <main className="flex min-h-screen flex-col">
                    <Navbar />
                    <Hero />
                    {children}
                </main>
            )}
        </>
    );
}
