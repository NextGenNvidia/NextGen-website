"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useScrollContext } from "./SmoothScrollProvider";

const bootStepCommands = [
  { cmd: "ssh research@nextgen-cluster", text: "Authenticating...\nPassword: ********\nAuthentication successful.\nConnecting to gpu-node-01...\n\nWelcome to NextGen Research Cluster\nLast login: Today 10:24 AM" },
  { cmd: "module load cuda/12.2", text: "[00:00:01] Loaded CUDA 12.2 successfully." },
  { cmd: "module load pytorch", text: "[00:00:02] Loaded PyTorch 2.3.0 successfully." },
  { cmd: "module load opencv", text: "[00:00:03] Loaded OpenCV 4.9.0 successfully." },
  { cmd: "module load transformers", text: "[00:00:04] Loaded HuggingFace Transformers successfully." },
  { cmd: "module load nccl", text: "[00:00:05] Loaded NVIDIA NCCL 2.20 successfully." },
];

const interactiveDirectories = [
  { name: "projects/", target: "#projects" },
  { name: "journey/", target: "#riva" },
  { name: "riva/", target: "#riva" },
  { name: "team/", target: "/team" },
  { name: "events/", target: "#events" },
  { name: "contact/", target: "/contact" },
];

const logMessages = [
  "[INFO] Workspace synchronized.",
  "[INFO] New compute node available.",
  "[INFO] GPU utilization stable.",
  "[INFO] Training queue updated.",
  "[INFO] NCCL ring connection healthy.",
];

export default function AboutUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const terminalY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const aboutY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const { scrollTo } = useScrollContext();

  const [bootStep, setBootStep] = useState<number>(0);
  const [showNvidiaSmi, setShowNvidiaSmi] = useState<boolean>(false);
  const [showLsPrompt, setShowLsPrompt] = useState<boolean>(false);
  const [commandInput, setCommandInput] = useState<string>("");

  const metrics = {
    gpu: 84,
    cpu: 31,
    ram: 58,
    nodes: "64 / 64",
    latency: "2 ms",
    queue: "4 Jobs",
  };

  // Boot sequence step controller
  useEffect(() => {
    if (!isInView) return;

    if (bootStep < bootStepCommands.length) {
      const timer = setTimeout(() => {
        setBootStep((prev) => prev + 1);
      }, 250);
      return () => clearTimeout(timer);
    } else if (!showNvidiaSmi) {
      const timer = setTimeout(() => setShowNvidiaSmi(true), 300);
      return () => clearTimeout(timer);
    } else if (!showLsPrompt) {
      const timer = setTimeout(() => setShowLsPrompt(true), 300);
      return () => clearTimeout(timer);
    }
  }, [isInView, bootStep, showNvidiaSmi, showLsPrompt]);

  // Handle directory click (simulates `cd <dir>`)
  const handleDirectoryClick = useCallback(
    (dir: (typeof interactiveDirectories)[0]) => {
      setCommandInput(`cd ${dir.name}`);

      setTimeout(() => {
        if (dir.target.startsWith("#")) {
          scrollTo(dir.target, { offset: -80 });
        } else {
          window.location.href = dir.target;
        }
        setTimeout(() => setCommandInput(""), 500);
      }, 350);
    },
    [scrollTo]
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#09090b] py-20 md:py-28 px-4 md:px-8 text-[#f4f4f5] border-t border-white/[0.08] select-none overflow-hidden"
    >
      {/* ─── 1. COMPACT TERMINAL WINDOW ────────────────────────────────────────── */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.15 }}
        style={shouldReduceMotion ? undefined : { y: terminalY, willChange: "transform" }}
        className="max-w-5xl mx-auto mb-20 md:mb-28"
      >
        <div
          className="relative z-10 w-full rounded-2xl bg-[#111312] border border-white/[0.08] shadow-[0_24px_60px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col font-mono"
        >
          {/* Terminal Header Bar (macOS-style centered titlebar) */}
          <div className="grid grid-cols-3 items-center px-4 sm:px-5 py-3 bg-[#181b19] border-b border-white/[0.08] text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block" />
            </div>

            <div className="text-center text-[#f4f4f5] font-semibold tracking-wider text-[10px] sm:text-[11px] uppercase truncate">
              <span className="text-[#4DBC1B]">NEXTGEN</span> HPC RESEARCH TERMINAL
            </div>

            <div className="flex items-center justify-end">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#4DBC1B]/10 border border-[#4DBC1B]/30 text-[10px] tracking-wider text-[#4DBC1B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4DBC1B]" />
                <span>ONLINE</span>
              </span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 p-4 sm:p-6 gap-6 text-[11px] sm:text-xs leading-relaxed">
            <div className="lg:col-span-3 space-y-3">
              {/* Boot Command Logs */}
              {bootStepCommands.slice(0, bootStep).map((step, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#a1a1aa]">
                    <span className="text-[#4DBC1B] font-bold">research@gpu-node-01:~$</span>
                    <span className="text-[#f4f4f5] font-semibold">{step.cmd}</span>
                  </div>
                  <div className="text-[#a1a1aa] pl-3 whitespace-pre-line text-[11px]">{step.text}</div>
                </div>
              ))}

              {/* NVIDIA-SMI Table Output */}
              {showNvidiaSmi && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center gap-1.5 text-[#a1a1aa]">
                    <span className="text-[#4DBC1B] font-bold">research@gpu-node-01:~$</span>
                    <span className="text-[#f4f4f5] font-semibold">nvidia-smi</span>
                  </div>

                  <div className="text-[10px] sm:text-[11px] text-[#f4f4f5]/90 overflow-x-auto font-mono bg-[#09090b] p-3 rounded-lg border border-white/[0.08] leading-snug tabular-nums">
                    <pre>{`+-----------------------------------------------------------------------------+
| NVIDIA-SMI 560.35.02    Driver Version: 560.35.02    CUDA Version: 12.2     |
|-------------------------------+----------------------+----------------------+
| GPU  Name        Persistence-M| Bus-Id        Disp.A | Volatile Uncorr. ECC |
|===============================+======================+======================|
|   0  NVIDIA H100 80GB    On   | 00000000:00:04.0 Off |                  0%  |
|   1  NVIDIA H100 80GB    On   | 00000000:00:05.0 Off |                  0%  |
|   2  NVIDIA H100 80GB    On   | 00000000:00:06.0 Off |                  0%  |
|   3  NVIDIA H100 80GB    On   | 00000000:00:07.0 Off |                  0%  |
+-------------------------------+----------------------+----------------------+
Memory: 640 GB | CUDA: 12.2 | Driver: 560.xx`}</pre>
                  </div>
                </div>
              )}

              {/* Interactive LS Directory Listing Prompt */}
              {showLsPrompt && (
                <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[#a1a1aa]">
                    <span className="text-[#4DBC1B] font-bold">research@gpu-node-01:~$</span>
                    <span className="text-[#f4f4f5] font-semibold">ls -la</span>
                  </div>

                  <div className="text-[11px] text-[#a1a1aa] space-y-2">
                    <p className="text-[10px] text-[#a1a1aa]">{"// Click directory to navigate:"}</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-md">
                      {interactiveDirectories.map((dir) => (
                        <button
                          key={dir.name}
                          onClick={() => handleDirectoryClick(dir)}
                          className="text-left px-2.5 py-1.5 rounded-md bg-[#09090b] border border-white/[0.08] text-[#f4f4f5] font-semibold text-[11px] hover:border-[#4DBC1B] hover:text-[#4DBC1B] active:scale-[0.98] transition-all duration-150"
                        >
                          {dir.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Input Prompt */}
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs pt-1">
                    <span className="text-[#4DBC1B] font-bold">research@gpu-node-01:~$</span>
                    {commandInput ? (
                      <span className="text-[#f4f4f5] font-semibold">{commandInput}</span>
                    ) : (
                      <span className="w-1.5 h-3.5 bg-[#4DBC1B] inline-block" />
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Live System Telemetry Monitor */}
            <div className="lg:col-span-1 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-4 lg:pt-0 lg:pl-5 space-y-3 text-[11px] font-mono tabular-nums">
              <div className="text-[#f4f4f5] font-semibold tracking-widest text-[10px] uppercase border-b border-white/[0.08] pb-2">
                {"// SYSTEM MONITOR"}
              </div>

              <div className="space-y-2.5 text-[#a1a1aa]">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="uppercase">GPU UTILIZATION</span>
                    <span className="text-[#f4f4f5] font-bold">{metrics.gpu}%</span>
                  </div>
                  <div className="w-full bg-[#09090b] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#4DBC1B] h-full rounded-full" style={{ width: `${metrics.gpu}%` }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="uppercase">CPU UTILIZATION</span>
                    <span className="text-[#f4f4f5] font-bold">{metrics.cpu}%</span>
                  </div>
                  <div className="w-full bg-[#09090b] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#4DBC1B] h-full rounded-full" style={{ width: `${metrics.cpu}%` }} />
                  </div>
                </div>

                <div className="flex justify-between border-t border-white/[0.08] pt-2.5 text-[11px]">
                  <span>RAM USAGE</span>
                  <span className="text-[#f4f4f5] font-bold">{metrics.ram} GB</span>
                </div>

                <div className="flex justify-between text-[11px]">
                  <span>NODE STATUS</span>
                  <span className="text-[#4DBC1B] font-bold">{metrics.nodes}</span>
                </div>

                <div className="flex justify-between text-[11px]">
                  <span>LATENCY</span>
                  <span className="text-[#f4f4f5] font-bold">{metrics.latency}</span>
                </div>

                <div className="flex justify-between text-[11px]">
                  <span>QUEUE</span>
                  <span className="text-[#f4f4f5] font-bold">{metrics.queue}</span>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/[0.08] space-y-1">
                <div className="text-[10px] text-[#a1a1aa] uppercase">CLUSTER LOGS</div>
                <div className="text-[11px] text-[#4DBC1B] font-semibold truncate">
                  {logMessages[0]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── 2. ABOUT US HEADING & DESCRIPTION SECTION ───────────────────────── */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
        style={shouldReduceMotion ? undefined : { y: aboutY, willChange: "transform" }}
        className="relative z-10 max-w-4xl mx-auto text-center px-4"
      >
        <div className="mb-10 md:mb-14">
          <h2 className="text-5xl sm:text-7xl md:text-[7.5rem] font-black tracking-[-0.04em] leading-none text-center">
            <span className="text-[#f4f4f5]">ABOUT </span>
            <span className="text-[#4DBC1B]">US</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-[#f4f4f5]/90 text-base sm:text-lg md:text-xl leading-relaxed font-sans font-normal">
            We’re a group of curious minds who don’t just learn AI from slides. We experiment with it. We train models on high-performance computing systems. We explore Artificial Intelligence, Machine Learning, Deep Learning and GenAI through hands-on projects, research ideas, and real-world challenges.
          </p>

          <p className="text-[#a1a1aa] text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-sans">
            This is where curiosity turns into capability. Where ideas become projects. And where students grow into engineers who can actually build what they imagine. If you’ve ever wondered what it’s like to work with real supercomputing power, WELCOME!
          </p>
        </div>
      </motion.div>
    </section>
  );
}
