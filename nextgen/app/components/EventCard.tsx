"use client";

import { Calendar, MapPin, Clock, ArrowUpRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

interface EventProps {
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    image?: string | StaticImageData;
    imageFit?: "cover" | "contain";
    placeholderEyebrow?: string;
    placeholderLabel?: string;
    placeholderSublabel?: string;
    status: "upcoming" | "past";
    registrationLink?: string;
    variant?: "featured" | "archive";
    indexLabel?: string;
    onOpenModal?: () => void;
    delay?: number;
}

function getHostname(url?: string): string | null {
    if (!url) return null;
    try {
        return new URL(url).hostname;
    } catch {
        return null;
    }
}

export default function EventCard({
    title,
    date,
    time,
    location,
    description,
    image,
    imageFit = "cover",
    placeholderEyebrow,
    placeholderLabel,
    placeholderSublabel,
    status,
    registrationLink,
    variant = "archive",
    indexLabel,
    onOpenModal,
}: EventProps) {
    const isUpcoming = status === "upcoming";
    const archivalFilter = !isUpcoming
        ? "brightness-[0.88] saturate-[0.75] group-hover:brightness-100 group-hover:saturate-100"
        : "";
    const imageFitClass =
        imageFit === "contain"
            ? `object-contain p-2 transition duration-300 group-hover:scale-[1.02] ${archivalFilter}`
            : `object-cover object-center transition duration-300 group-hover:scale-[1.02] ${archivalFilter}`;
    const registrationHost = getHostname(registrationLink);
    const derivedYear = (placeholderEyebrow || date).match(/\b(20\d{2})\b/)?.[1];

    if (variant === "featured") {
        return (
            <article className="group relative bg-[#111312] border border-white/[0.08] rounded-[2px] overflow-hidden hover:bg-[#181b19] hover:border-white/[0.16] transition-colors duration-150 grid grid-cols-1 lg:grid-cols-12 css-scroll-reveal">
                {/* Left hover accent bar */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[#4DBC1B] opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10"
                />

                {/* Left Poster / Blueprint Placeholder Slot */}
                <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[320px] bg-[#0d0f0e] border-b lg:border-b-0 lg:border-r border-white/[0.08] overflow-hidden flex items-center justify-center">
                    {image ? (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className={imageFitClass}
                        />
                    ) : (
                        <div className="relative w-full h-full min-h-[240px] flex flex-col items-center justify-center p-8 text-center">
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)",
                                    backgroundSize: "24px 24px",
                                }}
                            />
                            {derivedYear && (
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none select-none absolute inset-0 flex items-center justify-center text-7xl sm:text-8xl font-black tracking-tighter text-white/[0.04] tabular-nums"
                                >
                                    {derivedYear}
                                </span>
                            )}
                            {/* Corner L-brackets */}
                            <span aria-hidden="true" className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#4DBC1B]/45" />
                            <span aria-hidden="true" className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-[#4DBC1B]/45" />
                            <span aria-hidden="true" className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-[#4DBC1B]/45" />
                            <span aria-hidden="true" className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-[#4DBC1B]/45" />

                            <div className="relative z-10 space-y-3">
                                {placeholderEyebrow && (
                                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#4DBC1B] tabular-nums">
                                        {placeholderEyebrow}
                                    </p>
                                )}
                                <p className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#f4f4f5] uppercase">
                                    {placeholderLabel || title}
                                </p>
                                {placeholderSublabel && (
                                    <span className="inline-block text-[10px] font-mono uppercase tracking-[0.18em] text-[#a1a1aa] border border-white/[0.1] bg-[#111312] px-3 py-1 rounded-[2px]">
                                        {placeholderSublabel}
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Structured Content */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#f4f4f5] tabular-nums">
                                <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[#4DBC1B]"
                                />
                                {indexLabel || "EVT // UPCOMING"}
                            </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-[1.15] text-[#f4f4f5] group-hover:text-[#4DBC1B] transition-colors mb-3">
                            {title}
                        </h3>

                        <p className="text-[#a1a1aa] text-sm sm:text-[15px] leading-relaxed mb-6">
                            {description}
                        </p>

                        {/* Hairline-separated Metadata Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_0.6fr_1.2fr] border border-white/[0.08] bg-[#0d0f0e] rounded-[2px] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] mb-6 font-mono tabular-nums">
                            <div className="p-3.5">
                                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#a1a1aa]">
                                    <Calendar className="w-3 h-3 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                                    <span>Date</span>
                                </div>
                                <p className="text-xs text-[#f4f4f5] mt-1.5">{date}</p>
                            </div>
                            <div className="p-3.5">
                                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#a1a1aa]">
                                    <Clock className="w-3 h-3 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                                    <span>Time</span>
                                </div>
                                <p className="text-xs text-[#f4f4f5] mt-1.5">{time}</p>
                            </div>
                            <div className="p-3.5">
                                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#a1a1aa]">
                                    <MapPin className="w-3 h-3 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                                    <span>Venue</span>
                                </div>
                                <p className="text-xs text-[#f4f4f5] mt-1.5">{location}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                        {onOpenModal ? (
                            <>
                                <button
                                    type="button"
                                    onClick={onOpenModal}
                                    aria-label={`View details for ${title}`}
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#09090b] bg-[#4DBC1B] rounded-[2px] hover:bg-[#5cd126] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                                >
                                    <span>View Details</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                {registrationHost && (
                                    <span className="text-[11px] font-mono text-[#a1a1aa] tracking-wide truncate">
                                        {registrationHost}
                                    </span>
                                )}
                            </>
                        ) : registrationLink ? (
                            <>
                                <a
                                    href={registrationLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Register now for ${title}`}
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#09090b] bg-[#4DBC1B] rounded-[2px] hover:bg-[#5cd126] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                                >
                                    <span>Register Now</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                                {registrationHost && (
                                    <span className="text-[11px] font-mono text-[#a1a1aa] tracking-wide truncate">
                                        {registrationHost}
                                    </span>
                                )}
                            </>
                        ) : (
                            <span className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#a1a1aa] bg-[#0d0f0e] border border-white/[0.08] rounded-[2px]">
                                Details TBA
                            </span>
                        )}
                    </div>
                </div>
            </article>
        );
    }

    return (
        <article className="group relative bg-[#111312] border-r border-b border-white/[0.08] hover:bg-[#181b19] transition-colors duration-150 flex flex-col h-full css-scroll-reveal">
            {/* Top hover accent bar */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#4DBC1B] opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10"
            />

            {/* Monospace Card Header Bar */}
            <div className="flex items-center justify-between gap-2 px-5 py-3 border-b border-white/[0.08]">
                <span className="text-[11px] font-mono text-[#a1a1aa] tracking-[0.14em] uppercase tabular-nums">
                    {indexLabel || (isUpcoming ? "EVT // UPCOMING" : "EVT // ARCHIVE")}
                </span>
                <span
                    className={`text-[10px] font-mono tracking-[0.14em] uppercase ${
                        isUpcoming ? "text-[#4DBC1B]" : "text-[#a1a1aa]"
                    }`}
                >
                    {isUpcoming ? "Upcoming" : "Concluded"}
                </span>
            </div>

            {/* Poster / Photo Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0f0e] border-b border-white/[0.08]">
                {image && (
                    <>
                        {imageFit === "contain" && (
                            <>
                                <Image
                                    src={image}
                                    alt=""
                                    aria-hidden="true"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    loading="lazy"
                                    className="object-cover scale-110 blur-2xl opacity-25 pointer-events-none select-none"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-black/40 pointer-events-none"
                                />
                            </>
                        )}
                        <Image
                            src={image}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            loading="lazy"
                            className={`relative z-10 ${imageFitClass}`}
                        />
                    </>
                )}
            </div>

            {/* Content Section */}
            <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold tracking-[-0.02em] leading-snug text-[#f4f4f5] mb-3 group-hover:text-[#4DBC1B] transition-colors">
                    {title}
                </h3>

                <div className="space-y-1.5 pb-4 mb-4 border-b border-white/[0.06] font-mono tabular-nums">
                    <div className="flex items-center text-[#a1a1aa] text-xs">
                        <Calendar className="w-3.5 h-3.5 mr-2 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center text-[#a1a1aa] text-xs">
                        <Clock className="w-3.5 h-3.5 mr-2 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                        <span>{time}</span>
                    </div>
                    <div className="flex items-center text-[#a1a1aa] text-xs">
                        <MapPin className="w-3.5 h-3.5 mr-2 text-[#4DBC1B] shrink-0" aria-hidden="true" />
                        <span>{location}</span>
                    </div>
                </div>

                <p className="text-[#a1a1aa] text-sm leading-relaxed pb-6 flex-1">
                    {description}
                </p>

                {/* Footer / Action */}
                <div className="mt-auto pt-4 border-t border-white/[0.08]">
                    {onOpenModal ? (
                        <button
                            type="button"
                            onClick={onOpenModal}
                            aria-label={`View details for ${title}`}
                            className="group/link inline-flex items-center justify-between w-full py-1 text-xs font-mono uppercase tracking-[0.12em] text-[#f4f4f5] hover:text-[#4DBC1B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded-[2px]"
                        >
                            <span>View Details</span>
                            <ArrowUpRight
                                className="w-3.5 h-3.5 text-[#a1a1aa] group-hover/link:text-[#4DBC1B] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
                                aria-hidden="true"
                            />
                        </button>
                    ) : isUpcoming ? (
                        registrationLink ? (
                            <a
                                href={registrationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Register now for ${title}`}
                                className="inline-flex items-center justify-center gap-2 w-full py-2.5 text-center text-xs font-mono font-semibold uppercase tracking-wider text-[#09090b] bg-[#4DBC1B] rounded-[2px] hover:bg-[#5cd126] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                            >
                                <span>Register Now</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                        ) : (
                            <span className="block w-full py-2.5 text-center text-xs font-mono uppercase tracking-wider text-[#a1a1aa] bg-[#0d0f0e] border border-white/[0.08] rounded-[2px]">
                                Details TBA
                            </span>
                        )
                    ) : registrationLink ? (
                        <a
                            href={registrationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View details for ${title}`}
                            className="group/link inline-flex items-center justify-between w-full py-1 text-xs font-mono uppercase tracking-[0.12em] text-[#f4f4f5] hover:text-[#4DBC1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B] rounded-[2px]"
                        >
                            <span>View Details</span>
                            <ArrowUpRight
                                className="w-3.5 h-3.5 text-[#a1a1aa] group-hover/link:text-[#4DBC1B] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
                                aria-hidden="true"
                            />
                        </a>
                    ) : (
                        <span className="block text-xs font-mono uppercase tracking-[0.12em] text-[#a1a1aa]">
                            Archived
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}
