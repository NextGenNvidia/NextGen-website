"use client";

export default function ViewportGlow() {
    return (
        <div
            className="fixed inset-0 pointer-events-none z-[9990] opacity-25"
            style={{
                background: `
                    radial-gradient(circle at 50% 0%, rgba(77,188,27,0.08) 0%, transparent 50%),
                    radial-gradient(circle at 50% 100%, rgba(96,165,250,0.08) 0%, transparent 50%)
                `,
            }}
        />
    );
}
