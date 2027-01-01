"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Mobile Loading Screen (Two-Stage Preloader) ──────────────────────────────
function MobileLoader({ onComplete }: { onComplete: () => void }) {
    const [phase, setPhase] = useState<"ng" | "nextgen" | "done">("ng");

    useEffect(() => {
        const t1 = setTimeout(() => setPhase("nextgen"), 3000);
        const t2 = setTimeout(() => {
            setPhase("done");
            setTimeout(onComplete, 600);
        }, 7000);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {phase !== "done" && (
                <motion.div
                    key="mobile-loader"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="fixed inset-0 z-[100] bg-[#09090b] flex flex-col items-center justify-center gap-6"
                >
                    <AnimatePresence mode="wait">
                        {phase === "ng" ? (
                            <motion.p
                                key="ng"
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.04 }}
                                transition={{ duration: 0.5 }}
                                className="font-black tracking-[-0.04em] leading-none text-[#4DBC1B]"
                                style={{ fontSize: "clamp(5rem, 30vw, 10rem)" }}
                            >
                                NG
                            </motion.p>
                        ) : (
                            <motion.div
                                key="nextgen"
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="text-center px-8"
                            >
                                <p
                                    className="font-black tracking-[-0.03em] leading-none text-[#f4f4f5]"
                                    style={{ fontSize: "clamp(2.5rem, 16vw, 5rem)" }}
                                >
                                    Next<span className="text-[#4DBC1B]">Gen</span>
                                </p>
                                <p className="text-[#a1a1aa] font-mono text-xs tracking-[0.3em] uppercase mt-3">
                                    SuperComputing
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="w-32 h-px bg-white/10 relative overflow-hidden rounded-full">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-[#4DBC1B] rounded-full"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 7, ease: "linear" }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// ─── Desktop Loading Screen (Two-Stage Preloader) ─────────────────────────────
function DesktopLoader({ onComplete }: { onComplete: () => void }) {
    const [phase, setPhase] = useState<"ng" | "nextgen" | "done">("ng");

    useEffect(() => {
        const t1 = setTimeout(() => setPhase("nextgen"), 4000);
        const t2 = setTimeout(() => {
            setPhase("done");
            setTimeout(onComplete, 800);
        }, 9000);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {phase !== "done" && (
                <motion.div
                    key="desktop-loader"
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="fixed inset-0 z-[100] bg-[#09090b] flex flex-col items-center justify-center gap-8 overflow-hidden"
                >
                    <AnimatePresence mode="wait">
                        {phase === "ng" ? (
                            <motion.div
                                key="ng"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -14, scale: 1.03 }}
                                transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className="text-center relative"
                            >
                                <p
                                    className="font-black tracking-[-0.04em] leading-none select-none text-[#4DBC1B]"
                                    style={{ fontSize: "clamp(8rem, 18vw, 18rem)" }}
                                >
                                    NG
                                </p>
                                <motion.p
                                    className="text-[#a1a1aa] font-mono text-xs tracking-[0.45em] uppercase mt-3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    Initializing
                                </motion.p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="nextgen"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className="text-center relative"
                            >
                                <p
                                    className="font-black tracking-[-0.035em] leading-none select-none text-[#f4f4f5]"
                                    style={{ fontSize: "clamp(4rem, 10vw, 9rem)" }}
                                >
                                    Next<span className="text-[#4DBC1B]">Gen</span>
                                </p>
                                <motion.p
                                    className="text-[#a1a1aa] font-mono text-xs tracking-[0.4em] uppercase mt-4"
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.25 }}
                                >
                                    SuperComputing
                                </motion.p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Progress bar */}
                    <div className="w-48 h-px bg-white/10 relative overflow-hidden rounded-full">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-[#4DBC1B] rounded-full"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 6.5, ease: "linear" }}
                        />
                    </div>

                    {/* Subtle corner framing */}
                    {[
                        "top-8 left-8 border-t border-l",
                        "top-8 right-8 border-t border-r",
                        "bottom-8 left-8 border-b border-l",
                        "bottom-8 right-8 border-b border-r",
                    ].map((cls, i) => (
                        <div
                            key={i}
                            className={`absolute w-6 h-6 border-white/15 ${cls}`}
                        />
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    );
}

const emptySubscribe = () => () => {};

// ─── Main export ──────────────────────────────────────────────────────────────
export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
    const isMobile = mounted && window.innerWidth < 768;

    if (!mounted) return <div className="fixed inset-0 z-[100] bg-[#09090b]" />;

    return isMobile
        ? <MobileLoader onComplete={onComplete} />
        : <DesktopLoader onComplete={onComplete} />;
}
