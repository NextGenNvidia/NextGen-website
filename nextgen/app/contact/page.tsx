"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Mail,
  Linkedin,
  Github,
  Instagram,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Send,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface DirectEndpoint {
  id: string;
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
  icon: typeof Mail;
}

const directEndpoints: DirectEndpoint[] = [
  {
    id: "email",
    label: "Email",
    value: "dgxcoe@kiet.edu",
    href: "mailto:dgxcoe@kiet.edu",
    copyable: true,
    icon: Mail,
  },
  {
    id: "github",
    label: "GitHub",
    value: "nextgen-supercomputing",
    href: "https://github.com",
    icon: Github,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@nextgen.kiet",
    href: "https://www.instagram.com/nextgen.kiet/",
    icon: Instagram,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "NextGen SuperComputing",
    href: "https://www.linkedin.com/company/nextgen-supercomputing/",
    icon: Linkedin,
  },
  {
    id: "location",
    label: "Location",
    value: "KIET Deemed to be University, Ghaziabad",
    copyable: true,
    icon: MapPin,
  },
];

const topicPresets = [
  "Research Collaboration",
  "Industry Partnership",
  "Open Source",
  "Workshops & Training",
  "Sponsorship",
  "Community",
  "General Inquiry",
] as const;

const collaborationTracks = [
  {
    title: "Research Collaboration",
    topic: "Research Collaboration",
    desc: "Co-develop parallel algorithms, CUDA workloads, and machine learning models.",
  },
  {
    title: "Industry Partnership",
    topic: "Industry Partnership",
    desc: "Access student engineering talent and compute infrastructure sponsorships.",
  },
  {
    title: "Open Source Contribution",
    topic: "Open Source",
    desc: "Contribute to NextGen student repositories and community developer tools.",
  },
  {
    title: "General Contact",
    topic: "General Inquiry",
    desc: "Have a general question, feedback, or media inquiry for our executive team?",
  },
];

export default function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard unavailable or permission denied
    }
  }, []);

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    setSubmitted(false);
    setErrorMessage(null);
    setFormData((prev) => ({
      ...prev,
      subject: topic,
    }));
  };

  const handleSelectTrack = (topic: string) => {
    handleSelectTopic(topic);
    const formEl = document.getElementById("contact-form");
    if (formEl) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      formEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
    setTimeout(() => {
      messageInputRef.current?.focus({ preventScroll: true });
    }, 150);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setSelectedTopic("");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        let serverError = "Failed to send message. Please try again or email us directly.";
        try {
          const data = (await response.json()) as { error?: string };
          if (data?.error) serverError = data.error;
        } catch {
          // Non-JSON error response
        }
        setErrorMessage(serverError);
      }
    } catch {
      setErrorMessage("Network error while sending message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="bg-[#09090b] text-[#f4f4f5] min-h-screen relative overflow-x-hidden">
        {/* --- COMPACT LEFT-ALIGNED ARCHITECTURAL HEADER --- */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-black tracking-[-0.04em] leading-[1.05] mb-3">
                Get in <span className="text-[#4DBC1B]">Touch</span>
              </h1>
              <p className="text-sm sm:text-base text-[#a1a1aa] max-w-xl leading-relaxed">
                Reach out about research collaborations, sponsorships, workshops, or general club inquiries.
              </p>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717a] tabular-nums shrink-0 md:pb-1">
              DIRECT // {directEndpoints.length} ENDPOINTS &nbsp;·&nbsp; {collaborationTracks.length} CHANNELS
            </p>
          </div>
        </section>

        {/* --- PRIMARY ABOVE-THE-FOLD SPLIT PANEL --- */}
        <section
          id="contact-form"
          className="scroll-mt-24 relative z-10 max-w-6xl mx-auto px-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[2px] border border-white/[0.08] bg-[#111312] overflow-hidden">
            {/* Left Column: Direct Contact (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <div className="pb-4 border-b border-white/[0.08]">
                <h2 className="text-[11px] font-mono tracking-[0.14em] text-[#71717a] uppercase">
                  Direct Contact
                </h2>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {directEndpoints.map((item) => {
                  const Icon = item.icon;
                  const isExternal = Boolean(item.href?.startsWith("http"));
                  const isCopied = copiedId === item.id;

                  return (
                    <div
                      key={item.id}
                      className="py-4 flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <Icon
                          className="w-4 h-4 text-[#71717a] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono text-[#71717a] uppercase tracking-[0.14em]">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f4f5] hover:text-[#4DBC1B] transition-colors mt-1 break-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B] rounded-[2px]"
                            >
                              <span>{item.value}</span>
                              {isExternal && (
                                <ArrowUpRight
                                  className="w-3.5 h-3.5 text-[#71717a] group-hover/link:text-[#4DBC1B] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-[#f4f4f5] leading-relaxed mt-1">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>

                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.value)}
                          aria-label={`Copy ${item.label}`}
                          className="shrink-0 mt-1 inline-flex items-center gap-1 px-2 py-1 rounded-[2px] border border-white/[0.08] bg-[#0d0f0e] hover:border-white/[0.2] text-[10px] font-mono uppercase tracking-wider text-[#a1a1aa] hover:text-[#f4f4f5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-[#4DBC1B]" aria-hidden="true" />
                              <span className="text-[#4DBC1B]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto pt-6 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-[#71717a]">
                <span>GHAZIABAD, IN</span>
                <span>MAIL // DIRECT</span>
              </div>
            </div>

            {/* Right Column: Send a Message Form (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#f4f4f5] mb-1">
                Send a Message
              </h2>
              <p className="text-sm text-[#a1a1aa] mb-6">
                Send a direct message to our lab administrators.
              </p>

              {/* Integrated Topic Selector */}
              <div className="mb-5">
                <span className="block text-[10px] font-mono font-semibold text-[#71717a] mb-2 uppercase tracking-[0.14em]">
                  Topic
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {topicPresets.map((topic) => {
                    const isSelected = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectTopic(topic)}
                        className={`px-2.5 py-1 rounded-[2px] text-xs font-mono border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B] ${
                          isSelected
                            ? "border-[#4DBC1B]/60 bg-[#4DBC1B]/10 text-[#f4f4f5]"
                            : "border-white/[0.08] bg-[#0d0f0e] text-[#a1a1aa] hover:text-[#f4f4f5] hover:border-white/[0.16]"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-[2px] border border-[#4DBC1B]/35 bg-[#0d0f0e] p-8 text-center"
                >
                  <CheckCircle2
                    className="w-9 h-9 text-[#4DBC1B] mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-[#f4f4f5] mb-1">
                    Message Sent
                  </h3>
                  <p className="text-xs text-[#a1a1aa]">
                    Thank you for reaching out. We will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div
                      role="alert"
                      aria-live="polite"
                      className="flex items-start gap-2.5 p-3.5 rounded-[2px] border border-red-500/40 bg-red-500/10 text-xs text-red-200"
                    >
                      <AlertCircle
                        className="w-4 h-4 text-red-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[10px] font-mono font-semibold text-[#71717a] mb-1.5 uppercase tracking-[0.14em]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0d0f0e] border border-white/[0.08] rounded-[2px] px-3.5 py-2.5 text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:border-[#4DBC1B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B]/40 transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[10px] font-mono font-semibold text-[#71717a] mb-1.5 uppercase tracking-[0.14em]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#0d0f0e] border border-white/[0.08] rounded-[2px] px-3.5 py-2.5 text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:border-[#4DBC1B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B]/40 transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[10px] font-mono font-semibold text-[#71717a] mb-1.5 uppercase tracking-[0.14em]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0d0f0e] border border-white/[0.08] rounded-[2px] px-3.5 py-2.5 text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:border-[#4DBC1B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B]/40 transition-colors"
                      placeholder="How can we collaborate?"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10px] font-mono font-semibold text-[#71717a] mb-1.5 uppercase tracking-[0.14em]"
                    >
                      Message
                    </label>
                    <textarea
                      ref={messageInputRef}
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-[#0d0f0e] border border-white/[0.08] rounded-[2px] px-3.5 py-2.5 text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:border-[#4DBC1B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B]/40 transition-colors resize-y"
                      placeholder="Describe your inquiry or proposal..."
                    />
                  </div>

                  {/* Restrained Submit Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <p className="text-xs text-[#71717a]">
                      Or email{" "}
                      <a
                        href="mailto:dgxcoe@kiet.edu"
                        className="text-[#a1a1aa] hover:text-[#4DBC1B] underline underline-offset-2 transition-colors"
                      >
                        dgxcoe@kiet.edu
                      </a>{" "}
                      directly.
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[2px] bg-[#4DBC1B] text-[#09090b] text-sm font-medium hover:bg-[#5cd126] active:scale-[0.98] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DBC1B]"
                    >
                      <span>{loading ? "Sending..." : "Send Message"}</span>
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* --- QUIET 4-COLUMN COLLABORATION INDEX --- */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 mt-12 pb-24">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.08]">
            <h2 className="text-[11px] font-mono tracking-[0.14em] text-[#71717a] uppercase">
              How We Collaborate
            </h2>
            <span className="text-[11px] font-mono tracking-[0.14em] text-[#71717a] tabular-nums">
              {String(collaborationTracks.length).padStart(2, "0")} TRACKS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.08] rounded-[2px] overflow-hidden">
            {collaborationTracks.map((track, index) => (
              <button
                key={track.title}
                type="button"
                onClick={() => handleSelectTrack(track.topic)}
                className="group text-left bg-[#0d0f0e] hover:bg-[#111312] border-r border-b border-white/[0.08] p-5 flex flex-col h-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4DBC1B]"
              >
                <span className="text-[11px] font-mono text-[#71717a] group-hover:text-[#4DBC1B] tabular-nums transition-colors mb-2.5">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="text-sm font-semibold text-[#f4f4f5] mb-1.5">
                  {track.title}
                </h3>

                <p className="text-xs text-[#a1a1aa] leading-relaxed flex-1">
                  {track.desc}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono text-[#71717a] group-hover:text-[#4DBC1B] transition-colors">
                  <span>Select topic</span>
                  <ArrowUp className="w-3 h-3" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}