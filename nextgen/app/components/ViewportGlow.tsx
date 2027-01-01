"use client";

export default function ViewportGlow() {
    return (
        <div
            className="fixed inset-x-0 top-0 h-px pointer-events-none z-[9990]"
            style={{
                background:
                    "linear-gradient(90deg, transparent 0%, rgba(77,188,27,0.35) 50%, transparent 100%)",
            }}
        />
    );
}
