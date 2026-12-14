import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { HOW_I_WORK_QUADRANTS } from "@/data/portfolio";
import { cn, useCanHover } from "@/lib/utils";

/* ---------------------------------------------------------------------------------------------------------------
 * Central Interactive 3D Isometric Stacked Wireframe SVG
 * Expands layers smoothly on scroll and responds to pointer hover / quadrant selection.
 * ------------------------------------------------------------------------------------------------------------- */

function IsometricStackWireframe({
  activeLayer,
  sectionRef,
  canHover,
}: {
  activeLayer: number;
  sectionRef: React.RefObject<HTMLElement | null>;
  canHover: boolean;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const enableTilt = canHover && !reduce;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const topLayerLift = useTransform(scrollYProgress, [0.15, 0.85], [-10, -34]);
  const bottomLayerDrop = useTransform(scrollYProgress, [0.15, 0.85], [10, 32]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      onMouseEnter={() => canHover && setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-[250px] w-full max-w-[280px] items-center justify-center sm:h-[310px] lg:h-[450px] lg:max-w-[340px]"
    >
      {/* Outer delicate architectural bracket frame */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-3 rounded-3xl border transition-colors duration-300 sm:inset-4",
          hovered ? "border-[#D9541E]/35" : "border-[#F3EEE3]/10"
        )}
      />

      <motion.div
        style={
          !enableTilt
            ? undefined
            : {
                rotateX,
                rotateY,
                transformPerspective: 900,
              }
        }
        className="relative flex h-full w-full items-center justify-center"
      >
        <svg
          viewBox="0 0 280 340"
          className="h-full w-full overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* Vertical dashed alignment guide lines */}
          <g
            stroke="rgba(243,238,227,0.18)"
            strokeWidth="1"
            strokeDasharray="3 4"
          >
            <line x1="56" y1="88" x2="56" y2="262" />
            <line x1="224" y1="88" x2="224" y2="262" />
            <line x1="140" y1="42" x2="140" y2="306" />
          </g>

          {/* Bottom Layer (Layer 2: System Fluency / Foundations) */}
          <motion.g
            style={reduce ? undefined : { y: bottomLayerDrop }}
            animate={{
              opacity: activeLayer === 2 || hovered ? 1 : 0.72,
            }}
          >
            <path
              d="M140 198 L224 236 L140 274 L56 236 Z"
              fill={
                activeLayer === 2
                  ? "rgba(217,84,30,0.12)"
                  : "rgba(26,26,26,0.9)"
              }
              stroke={
                activeLayer === 2 ? "#D9541E" : "rgba(243,238,227,0.35)"
              }
              strokeWidth="1.35"
            />
            <path
              d="M56 236 L140 274 L140 286 L56 248 Z"
              fill="rgba(17,17,17,0.95)"
              stroke="rgba(243,238,227,0.22)"
              strokeWidth="1"
            />
            <path
              d="M224 236 L140 274 L140 286 L224 248 Z"
              fill="rgba(26,26,26,0.95)"
              stroke="rgba(243,238,227,0.22)"
              strokeWidth="1"
            />
            {/* Corner dots */}
            <circle cx="140" cy="208" r="2" fill="#D9541E" />
            <circle cx="140" cy="264" r="2" fill="#D9541E" />
          </motion.g>

          {/* Middle Layer (Layer 1: Full-Stack Ownership / APIs) */}
          <motion.g
            animate={{
              scale: hovered ? 1.02 : 1,
              opacity: activeLayer === 1 || hovered ? 1 : 0.85,
            }}
            transition={{ duration: 0.25 }}
          >
            <path
              d="M140 132 L224 170 L140 208 L56 170 Z"
              fill={
                activeLayer === 1
                  ? "rgba(217,84,30,0.16)"
                  : "rgba(26,26,26,0.92)"
              }
              stroke={
                activeLayer === 1 ? "#D9541E" : "rgba(243,238,227,0.45)"
              }
              strokeWidth="1.4"
            />
            <path
              d="M56 170 L140 208 L140 220 L56 182 Z"
              fill="rgba(17,17,17,0.95)"
              stroke="rgba(243,238,227,0.26)"
              strokeWidth="1"
            />
            <path
              d="M224 170 L140 208 L140 220 L224 182 Z"
              fill="rgba(26,26,26,0.95)"
              stroke="rgba(243,238,227,0.26)"
              strokeWidth="1"
            />
          </motion.g>

          {/* Top Layer (Layer 0: AI-Native Speed & Shipped UI + Burnt Orange Plus) */}
          <motion.g style={reduce ? undefined : { y: topLayerLift }}>
            <path
              d="M140 66 L224 104 L140 142 L56 104 Z"
              fill={
                activeLayer === 0 || hovered
                  ? "rgba(217,84,30,0.22)"
                  : "rgba(30,30,30,0.96)"
              }
              stroke={
                activeLayer === 0 || hovered
                  ? "#D9541E"
                  : "rgba(243,238,227,0.65)"
              }
              strokeWidth="1.6"
            />
            <path
              d="M56 104 L140 142 L140 156 L56 118 Z"
              fill="rgba(17,17,17,0.98)"
              stroke="rgba(243,238,227,0.35)"
              strokeWidth="1"
            />
            <path
              d="M224 104 L140 142 L140 156 L224 118 Z"
              fill="rgba(28,28,28,0.98)"
              stroke="rgba(243,238,227,0.35)"
              strokeWidth="1"
            />

            {/* Isometric Burnt Orange + Emblem on Top Plate */}
            <path
              d="M132 92 L148 99 L160 94 L172 99 L160 105 L176 112 L164 118 L148 110 L136 116 L124 110 L136 104 L120 97 Z"
              fill="rgba(217,84,30,0.28)"
              stroke="#D9541E"
              strokeWidth="1.5"
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Section 4: HowIWorkSection (`#how-i-work`, Dark Rounded Band `#111111`)
 * ------------------------------------------------------------------------------------------------------------- */

export function HowIWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const [activeId, setActiveId] = useState<string>(HOW_I_WORK_QUADRANTS[1].id);

  const activeQuadrant =
    HOW_I_WORK_QUADRANTS.find((q) => q.id === activeId) ??
    HOW_I_WORK_QUADRANTS[0];

  const leftQuadrants = [HOW_I_WORK_QUADRANTS[0], HOW_I_WORK_QUADRANTS[2]];
  const rightQuadrants = [HOW_I_WORK_QUADRANTS[1], HOW_I_WORK_QUADRANTS[3]];

  const renderQuadrant = (
    item: (typeof HOW_I_WORK_QUADRANTS)[number],
    layoutGroupPrefix: string
  ) => {
    const isActive = activeId === item.id;
    return (
      <div
        key={`${layoutGroupPrefix}-${item.id}`}
        role="button"
        tabIndex={0}
        onMouseEnter={() => canHover && setActiveId(item.id)}
        onClick={() => setActiveId(item.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActiveId(item.id);
          }
        }}
        className={cn(
          "relative min-h-[44px] cursor-pointer p-4 transition-colors duration-200 sm:p-6",
          isActive ? "bg-[#1A1A1A]/75" : "hover:bg-[#1A1A1A]/40"
        )}
      >
        {/* Active Burnt Orange vertical accent bar */}
        {isActive && (
          <motion.span
            layoutId={`how-active-bar-${layoutGroupPrefix}`}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute bottom-4 left-0 top-4 w-[3px] rounded-full bg-[#D9541E] sm:bottom-5 sm:top-5"
          />
        )}

        <div className="mb-1.5 font-mono text-[10.5px] font-semibold tracking-wider uppercase">
          <span
            className={cn(
              "transition-colors",
              isActive ? "text-[#D9541E]" : "text-[#9C968D]"
            )}
          >
            {item.number}
          </span>
        </div>

        <h3 className="text-base font-semibold tracking-tight text-[#F3EEE3] sm:text-lg">
          {item.title}
        </h3>
        <p className="mt-1 text-xs leading-snug text-[#9C968D] sm:text-[13px]">
          {item.description}
        </p>
      </div>
    );
  };

  return (
    <section
      id="how-i-work"
      ref={sectionRef}
      aria-label="How I work"
      className="overflow-x-clip bg-[#F3EEE3] px-2 py-4 sm:px-4"
    >
      <div className="arch-grid-dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[20px] border border-[#F3EEE3]/10 bg-[#111111] px-4 py-12 text-[#F3EEE3] sm:rounded-[28px] sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Corner & Grid Crosshairs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <span className="absolute left-4 top-4 font-mono text-xs text-[#F3EEE3]/25 sm:left-6 sm:top-6">
            +
          </span>
          <span className="absolute right-4 top-4 font-mono text-xs text-[#F3EEE3]/25 sm:right-6 sm:top-6">
            +
          </span>
          <span className="absolute bottom-4 left-4 font-mono text-xs text-[#F3EEE3]/25 sm:bottom-6 sm:left-6">
            +
          </span>
          <span className="absolute bottom-4 right-4 font-mono text-xs text-[#F3EEE3]/25 sm:bottom-6 sm:right-6">
            +
          </span>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9C968D] uppercase">
            03 HOW I WORK
          </div>
          <h2 className="mt-3 max-w-2xl text-[clamp(1.75rem,6.5vw,3rem)] font-semibold tracking-[-0.03em] text-[#F3EEE3]">
            How I build from zero to live URL
          </h2>
        </motion.div>

        {/* Mobile & Tablet Stacked Layout (< lg): 3D Wireframe on top, 1-col / 2-col quadrants below */}
        <div className="mt-8 border border-[#F3EEE3]/12 bg-[#111111]/65 lg:hidden">
          <div className="flex items-center justify-center border-b border-[#F3EEE3]/10 p-6">
            <IsometricStackWireframe
              activeLayer={activeQuadrant.layerIndex}
              sectionRef={sectionRef}
              canHover={canHover}
            />
          </div>
          <div className="grid grid-cols-1 divide-y divide-[#F3EEE3]/10 sm:grid-cols-2 sm:divide-x">
            {HOW_I_WORK_QUADRANTS.map((item) => renderQuadrant(item, "mobile"))}
          </div>
        </div>

        {/* Desktop 3-Column Layout (lg+): Compact Side Quadrants Flanking Center 3D Wireframe */}
        <div className="mt-10 hidden border border-[#F3EEE3]/12 bg-[#111111]/65 lg:grid lg:grid-cols-[minmax(220px,0.82fr)_minmax(0,1.36fr)_minmax(220px,0.82fr)] lg:items-center lg:divide-x lg:divide-[#F3EEE3]/10">
          <div className="flex h-full flex-col justify-center divide-y divide-[#F3EEE3]/10">
            {leftQuadrants.map((item) => renderQuadrant(item, "desktop"))}
          </div>

          <div className="flex items-center justify-center p-6">
            <IsometricStackWireframe
              activeLayer={activeQuadrant.layerIndex}
              sectionRef={sectionRef}
              canHover={canHover}
            />
          </div>

          <div className="flex h-full flex-col justify-center divide-y divide-[#F3EEE3]/10">
            {rightQuadrants.map((item) => renderQuadrant(item, "desktop"))}
          </div>
        </div>
      </div>
    </section>
  );
}
