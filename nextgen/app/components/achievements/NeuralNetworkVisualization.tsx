"use client";

import { useState, useRef, useEffect, useCallback, useId, memo } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { MemberInput, MemberOutput } from "./achievementsData";

interface NeuralNetworkVisualizationProps {
  memberName: string;
  inputs: MemberInput[];
  outputs: MemberOutput[];
  onHoverCategories: (categories: string[]) => void;
}

// Layout constants — wide enough for full, untruncated labels on both sides
const SVG_WIDTH = 560;
const SVG_HEIGHT = 420;
const INPUT_X = 148;
const HIDDEN_X = SVG_WIDTH / 2;
const OUTPUT_X = SVG_WIDTH - 148;
const NODE_RADIUS = 8;
const HIDDEN_RADIUS = 24;

function getNodeY(index: number, total: number, height: number): number {
  const padding = 48;
  const usable = height - padding * 2;
  if (total === 1) return height / 2;
  return padding + (usable / (total - 1)) * index;
}

function buildCurvePath(x1: number, y1: number, x2: number, y2: number): string {
  const cx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
}

function NeuralNetworkVisualizationInner({
  memberName,
  inputs,
  outputs,
  onHoverCategories,
}: NeuralNetworkVisualizationProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const nodeGlowId = `nodeGlow-${uid}`;
  const centerGlowId = `centerGlow-${uid}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [animationPhase, setAnimationPhase] = useState(shouldReduceMotion ? 4 : 0);
  const [hoveredInputId, setHoveredInputId] = useState<string | null>(null);
  const animStarted = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setAnimationPhase(4);
      return;
    }
    if (!isInView || animStarted.current) return;
    animStarted.current = true;

    const t1 = setTimeout(() => setAnimationPhase(1), 0);
    const t2 = setTimeout(() => setAnimationPhase(2), 250);
    const t3 = setTimeout(() => setAnimationPhase(3), 550);
    const t4 = setTimeout(() => setAnimationPhase(4), 850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isInView, shouldReduceMotion]);

  const handleInputHover = useCallback(
    (input: MemberInput | null) => {
      if (input) {
        setHoveredInputId(input.id);
        onHoverCategories(input.categories);
      } else {
        setHoveredInputId(null);
        onHoverCategories([]);
      }
    },
    [onHoverCategories]
  );

  const inputPositions = inputs.map((_, i) => ({
    x: INPUT_X,
    y: getNodeY(i, inputs.length, SVG_HEIGHT),
  }));

  const outputPositions = outputs.map((_, i) => ({
    x: OUTPUT_X,
    y: getNodeY(i, outputs.length, SVG_HEIGHT),
  }));

  const hiddenPos = { x: HIDDEN_X, y: SVG_HEIGHT / 2 };

  const hoveredInput = inputs.find((inp) => inp.id === hoveredInputId);
  const highlightedOutputIds = hoveredInput
    ? outputs
        .filter((out) =>
          out.categories.some((c) => hoveredInput.categories.includes(c))
        )
        .map((out) => out.id)
    : [];

  const hasHover = hoveredInputId !== null;

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[340px] md:min-h-[420px] flex items-center">
      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        className="w-full h-auto max-h-[420px]"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id={nodeGlowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={centerGlowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── Curved Connections: Input → Hidden ── */}
        {inputs.map((input, i) => {
          const start = inputPositions[i];
          const pathD = buildCurvePath(start.x, start.y, hiddenPos.x, hiddenPos.y);
          const isThisHovered = hoveredInputId === input.id;
          const lineOpacity =
            animationPhase >= 2
              ? hasHover
                ? isThisHovered
                  ? 0.85
                  : 0.08
                : 0.25
              : 0;

          return (
            <g key={`conn-in-${input.id}`}>
              <path
                d={pathD}
                fill="none"
                stroke="#4DBC1B"
                strokeWidth={isThisHovered ? 2 : 1.25}
                strokeOpacity={lineOpacity}
                className="transition-all duration-300"
              />
              {!shouldReduceMotion && animationPhase >= 2 && animationPhase < 4 && (
                <circle r="2.5" fill="#4DBC1B" opacity="0.9">
                  <animateMotion
                    path={pathD}
                    dur={`${0.7 + i * 0.1}s`}
                    begin={`${i * 0.08}s`}
                    repeatCount="1"
                    fill="freeze"
                  />
                </circle>
              )}
            </g>
          );
        })}

        {/* ── Curved Connections: Hidden → Output ── */}
        {outputs.map((output, i) => {
          const end = outputPositions[i];
          const pathD = buildCurvePath(hiddenPos.x, hiddenPos.y, end.x, end.y);
          const isHighlighted = highlightedOutputIds.includes(output.id);
          const lineOpacity =
            animationPhase >= 3
              ? hasHover
                ? isHighlighted
                  ? 0.85
                  : 0.08
                : 0.25
              : 0;

          return (
            <g key={`conn-out-${output.id}`}>
              <path
                d={pathD}
                fill="none"
                stroke="#4DBC1B"
                strokeWidth={isHighlighted ? 2 : 1.25}
                strokeOpacity={lineOpacity}
                className="transition-all duration-300"
              />
              {!shouldReduceMotion && animationPhase >= 3 && animationPhase < 4 && (
                <circle r="2.5" fill="#4DBC1B" opacity="0.9">
                  <animateMotion
                    path={pathD}
                    dur={`${0.6 + i * 0.1}s`}
                    begin={`${i * 0.06}s`}
                    repeatCount="1"
                    fill="freeze"
                  />
                </circle>
              )}
            </g>
          );
        })}

        {/* ── Input Nodes + Right-Aligned Full Labels ── */}
        {inputs.map((input, i) => {
          const pos = inputPositions[i];
          const isThisHovered = hoveredInputId === input.id;
          const nodeOpacity =
            animationPhase >= 1
              ? hasHover
                ? isThisHovered
                  ? 1
                  : 0.3
                : 1
              : 0;

          return (
            <g
              key={`input-${input.id}`}
              className="cursor-pointer"
              onMouseEnter={() => handleInputHover(input)}
              onMouseLeave={() => handleInputHover(null)}
              style={{
                opacity: nodeOpacity,
                transition: "opacity 0.3s ease",
              }}
            >
              {/* Invisible hit area covering label + node */}
              <rect
                x={0}
                y={pos.y - 16}
                width={INPUT_X + 14}
                height={32}
                fill="transparent"
              />

              <circle
                cx={pos.x}
                cy={pos.y}
                r={NODE_RADIUS}
                fill={isThisHovered ? "#4DBC1B" : "#070b07"}
                stroke="#4DBC1B"
                strokeWidth={isThisHovered ? 2 : 1.5}
                filter={isThisHovered ? `url(#${nodeGlowId})` : undefined}
                className="transition-all duration-200"
              />

              <text
                x={pos.x - 16}
                y={pos.y}
                textAnchor="end"
                dominantBaseline="central"
                fill={isThisHovered ? "#4DBC1B" : "#d1d5db"}
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
                className="select-none pointer-events-none transition-colors duration-200"
              >
                {input.label}
              </text>
            </g>
          );
        })}

        {/* ── Hidden (Center) Node ── */}
        <g
          style={{
            opacity: animationPhase >= 3 ? 1 : 0,
            transition: "opacity 0.45s ease",
          }}
        >
          <circle
            cx={hiddenPos.x}
            cy={hiddenPos.y}
            r={HIDDEN_RADIUS + 6}
            fill="none"
            stroke="#4DBC1B"
            strokeWidth="1"
            strokeOpacity="0.25"
          />

          <circle
            cx={hiddenPos.x}
            cy={hiddenPos.y}
            r={HIDDEN_RADIUS}
            fill="rgba(77,188,27,0.14)"
            stroke="#4DBC1B"
            strokeWidth="2"
            filter={`url(#${centerGlowId})`}
          />

          <circle cx={hiddenPos.x} cy={hiddenPos.y} r="4.5" fill="#4DBC1B" />

          <text
            x={hiddenPos.x}
            y={hiddenPos.y + HIDDEN_RADIUS + 20}
            textAnchor="middle"
            fill="#4DBC1B"
            fontSize="10"
            fontWeight="800"
            fontFamily="monospace"
            className="select-none uppercase"
            style={{ letterSpacing: "0.08em" }}
          >
            {memberName}
          </text>
        </g>

        {/* ── Output Nodes + Left-Aligned Full Labels ── */}
        {outputs.map((output, i) => {
          const pos = outputPositions[i];
          const isHighlighted = highlightedOutputIds.includes(output.id);
          const nodeOpacity =
            animationPhase >= 4
              ? hasHover
                ? isHighlighted
                  ? 1
                  : 0.25
                : 1
              : 0;

          return (
            <g
              key={`output-${output.id}`}
              style={{
                opacity: nodeOpacity,
                transition: "opacity 0.3s ease",
                transitionDelay:
                  animationPhase === 4 && !hasHover ? `${i * 0.06}s` : "0s",
              }}
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r={NODE_RADIUS}
                fill={isHighlighted ? "#4DBC1B" : "#070b07"}
                stroke="#4DBC1B"
                strokeWidth={isHighlighted ? 2 : 1.5}
                filter={isHighlighted ? `url(#${nodeGlowId})` : undefined}
                className="transition-all duration-200"
              />

              <text
                x={pos.x + 16}
                y={pos.y}
                textAnchor="start"
                dominantBaseline="central"
                fill={isHighlighted ? "#4DBC1B" : "#d1d5db"}
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
                className="select-none pointer-events-none transition-colors duration-200"
              >
                {output.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const NeuralNetworkVisualization = memo(NeuralNetworkVisualizationInner);
export default NeuralNetworkVisualization;
