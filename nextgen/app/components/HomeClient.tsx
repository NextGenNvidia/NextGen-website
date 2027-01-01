"use client";

import { useState, useSyncExternalStore } from "react";
import LoadingScreen from "./LoadingScreen";
import Navbar from "./Navbar";
import Hero from "./Hero";

// Resets on full page load / hard refresh, persists across client-side route navigation
let hasPlayedLoader = false;
const emptySubscribe = () => () => {};

export default function HomeClient({
    children,
}: {
    children: React.ReactNode;
}) {
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
    const [dismissed, setDismissed] = useState(false);

    const prefersReducedMotion =
        mounted && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loading = mounted && !dismissed && !hasPlayedLoader && !prefersReducedMotion;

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
                        setDismissed(true);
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
