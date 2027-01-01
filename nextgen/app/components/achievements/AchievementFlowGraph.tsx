"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { MemberInput, MemberOutput } from "./achievementsData";

interface AchievementFlowGraphProps {
  memberName: string;
  inputs: MemberInput[];
  outputs: MemberOutput[];
}

interface Point {
  x: number;
  y: number;
}

interface MeasuredCoords {
  width: number;
  height: number;
  hub: Point | null;
  hubRadius: number;
  inputs: (Point | null)[];
  outputs: (Point | null)[];
}

const CATEGORY_LABELS: Record<string, string> = {
  opensource: "OPEN SOURCE",
  development: "DEVELOPMENT",
  research: "RESEARCH",
  publication: "PUBLICATION",
  hackathon: "HACKATHON",
  competition: "COMPETITION",
  leadership: "LEADERSHIP",
  mentorship: "MENTORSHIP",
  education: "EDUCATION",
  hpc: "HPC",
  cloud: "CLOUD",
  management: "MANAGEMENT",
  community: "COMMUNITY",
  outreach: "OUTREACH",
};

function formatCategory(cat: string): string {
  return CATEGORY_LABELS[cat.toLowerCase()] ?? cat.toUpperCase();
}

function buildCurvePath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  const cx1 = x1 + dx * 0.55;
  const cx2 = x2 - dx * 0.55;
  return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
}

export default function AchievementFlowGraph({
  memberName,
  inputs,
  outputs,
}: AchievementFlowGraphProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const inputRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const outputRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [coords, setCoords] = useState<MeasuredCoords>({
    width: 0,
    height: 0,
    hub: null,
    hubRadius: 28,
    inputs: [],
    outputs: [],
  });

  const [activeNode, setActiveNode] = useState<{
    side: "input" | "output";
    index: number;
  } | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    const getCenter = (el: HTMLElement | null): Point | null => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2,
      };
    };

    const hubRect = hubRef.current?.getBoundingClientRect();

    setCoords({
      width: stageRect.width,
      height: stageRect.height,
      hub: getCenter(hubRef.current),
      hubRadius: hubRect ? hubRect.width / 2 : 28,
      inputs: inputs.map((_, i) => getCenter(inputRefs.current[i] ?? null)),
      outputs: outputs.map((_, i) => getCenter(outputRefs.current[i] ?? null)),
    });
  }, [inputs, outputs]);

  useEffect(() => {
    measure();
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(stage);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const activeCategories =
    activeNode?.side === "input"
      ? inputs[activeNode.index]?.categories ?? []
      : activeNode?.side === "output"
      ? outputs[activeNode.index]?.categories ?? []
      : [];

  const isInputHighlighted = (i: number) => {
    if (!activeNode) return false;
    if (activeNode.side === "input") return activeNode.index === i;
    return inputs[i].categories.some((c) => activeCategories.includes(c));
  };

  const isOutputHighlighted = (j: number) => {
    if (!activeNode) return false;
    if (activeNode.side === "output") return activeNode.index === j;
    return outputs[j].categories.some((c) => activeCategories.includes(c));
  };

  const minStageHeight = Math.max(280, Math.max(inputs.length, outputs.length) * 48);

  return (
    <div className="flex flex-col flex-1 h-full">
      {/* Panel Header Bar */}
      <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/[0.08] bg-[#0d0f0e]/60 font-mono tabular-nums">
        <span className="text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
          SIGNAL MAP // FOCUS → MILESTONES
        </span>
        <span className="text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
          {inputs.length} IN · {outputs.length} OUT
          <span className="hidden md:inline text-[#52525b]"> · HOVER NODE</span>
        </span>
      </div>

      {/* Hybrid HTML + SVG Stage */}
      <div
        ref={stageRef}
        style={{ minHeight: `${minStageHeight}px` }}
        className="relative flex-1 bg-[#0d0f0e] overflow-hidden flex items-stretch"
      >
        {/* Subtle grid backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* SVG Cubic Bezier Trace Layer */}
        {coords.width > 0 && coords.hub && (
          <svg
            aria-hidden="true"
            width={coords.width}
            height={coords.height}
            viewBox={`0 0 ${coords.width} ${coords.height}`}
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* Input -> Hub */}
            {inputs.map((input, i) => {
              const p = coords.inputs[i];
              if (!p || !coords.hub) return null;
              const pathD = buildCurvePath(
                p.x,
                p.y,
                coords.hub.x - coords.hubRadius,
                coords.hub.y
              );
              const highlighted = isInputHighlighted(i);
              const isDirect =
                activeNode?.side === "input" && activeNode.index === i;
              const opacity = activeNode ? (highlighted ? 1 : 0.18) : 0.32;

              return (
                <g key={`wire-in-${input.id}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#4DBC1B"
                    strokeWidth={highlighted ? 1.75 : 1.25}
                    strokeOpacity={opacity}
                    className="transition-all duration-150"
                  />
                  {!prefersReducedMotion && isDirect && (
                    <circle r="2.5" fill="#4DBC1B">
                      <animateMotion
                        dur="0.9s"
                        repeatCount="indefinite"
                        path={pathD}
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Hub -> Output */}
            {outputs.map((output, j) => {
              const p = coords.outputs[j];
              if (!p || !coords.hub) return null;
              const pathD = buildCurvePath(
                coords.hub.x + coords.hubRadius,
                coords.hub.y,
                p.x,
                p.y
              );
              const highlighted = isOutputHighlighted(j);
              const isDirect =
                activeNode?.side === "output" && activeNode.index === j;
              const opacity = activeNode ? (highlighted ? 1 : 0.18) : 0.32;

              return (
                <g key={`wire-out-${output.id}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#4DBC1B"
                    strokeWidth={highlighted ? 1.75 : 1.25}
                    strokeOpacity={opacity}
                    className="transition-all duration-150"
                  />
                  {!prefersReducedMotion && isDirect && (
                    <circle r="2.5" fill="#4DBC1B">
                      <animateMotion
                        dur="0.9s"
                        repeatCount="indefinite"
                        path={pathD}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>
        )}

        {/* 3-Column HTML Node Layer */}
        <div className="relative z-10 w-full grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-6 lg:gap-10 xl:gap-12 px-5 lg:px-6 py-4">
          {/* Left Column: Inputs */}
          <div className="flex flex-col justify-evenly gap-1">
            {inputs.map((input, i) => {
              const highlighted = isInputHighlighted(i);
              const dimmed = activeNode !== null && !highlighted;
              return (
                <button
                  key={input.id}
                  type="button"
                  onMouseEnter={() => setActiveNode({ side: "input", index: i })}
                  onMouseLeave={() => setActiveNode(null)}
                  onFocus={() => setActiveNode({ side: "input", index: i })}
                  onBlur={() => setActiveNode(null)}
                  className="group/node flex items-center justify-end gap-2.5 text-right py-1 px-1.5 rounded-[2px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B] cursor-default"
                >
                  <span
                    className={`text-[11px] font-mono leading-tight transition-colors ${
                      highlighted
                        ? "text-[#f4f4f5]"
                        : dimmed
                        ? "text-[#a1a1aa]/70"
                        : "text-[#a1a1aa]"
                    }`}
                  >
                    {input.label}
                  </span>
                  <span
                    ref={(el) => {
                      inputRefs.current[i] = el;
                    }}
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 rounded-full border-[1.5px] border-[#4DBC1B] shrink-0 transition-colors ${
                      highlighted
                        ? "bg-[#4DBC1B]/15 ring-1 ring-[#4DBC1B]/35"
                        : "bg-[#0d0f0e]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Center Hub */}
          <div className="flex flex-col items-center justify-center px-1">
            <div className="relative z-10 w-20 h-20 rounded-full border border-dashed border-white/[0.1] bg-[#0d0f0e]/80 flex items-center justify-center">
              <div
                ref={hubRef}
                className={`w-14 h-14 rounded-full border bg-[#0d0f0e] flex items-center justify-center transition-colors duration-150 ${
                  activeNode ? "border-[#4DBC1B]" : "border-[#4DBC1B]/70"
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#4DBC1B]" />
              </div>
            </div>
            <span className="relative z-20 mt-2.5 bg-[#0d0f0e] px-2 py-0.5 rounded-[2px] border border-white/[0.06] text-[10px] font-mono uppercase tracking-[0.14em] text-[#4DBC1B] text-center whitespace-nowrap leading-tight">
              {memberName}
            </span>
          </div>

          {/* Right Column: Outputs */}
          <div className="flex flex-col justify-evenly gap-1">
            {outputs.map((output, j) => {
              const highlighted = isOutputHighlighted(j);
              const dimmed = activeNode !== null && !highlighted;
              return (
                <button
                  key={output.id}
                  type="button"
                  onMouseEnter={() => setActiveNode({ side: "output", index: j })}
                  onMouseLeave={() => setActiveNode(null)}
                  onFocus={() => setActiveNode({ side: "output", index: j })}
                  onBlur={() => setActiveNode(null)}
                  className="group/node flex items-center justify-start gap-2.5 text-left py-1 px-1.5 rounded-[2px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4DBC1B] cursor-default"
                >
                  <span
                    ref={(el) => {
                      outputRefs.current[j] = el;
                    }}
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 rounded-full border-[1.5px] border-[#4DBC1B] shrink-0 transition-colors ${
                      highlighted
                        ? "bg-[#4DBC1B]/15 ring-1 ring-[#4DBC1B]/35"
                        : "bg-[#0d0f0e]"
                    }`}
                  />
                  <span className="relative min-w-0">
                    <span
                      className={`block text-xs font-medium leading-tight transition-colors ${
                        highlighted
                          ? "text-[#4DBC1B]"
                          : dimmed
                          ? "text-[#a1a1aa]/70"
                          : "text-[#e4e4e7]"
                      }`}
                    >
                      {output.label}
                    </span>
                    {output.categories[0] && (
                      <span
                        className={`pointer-events-none absolute top-full left-0 mt-0.5 whitespace-nowrap text-[9px] font-mono uppercase tracking-[0.12em] text-[#4DBC1B]/90 transition-opacity duration-150 ${
                          highlighted ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {formatCategory(output.categories[0])}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
