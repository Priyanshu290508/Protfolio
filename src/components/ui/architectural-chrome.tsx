import React, { useCallback, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  BookOpen,
  Code2,
  Cpu,
  Layers,
  Navigation,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SECTION_DOCK_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------------------------------------------
 * Subtle Web Audio API UI Micro-Click Sound Helper (User-toggled)
 * ------------------------------------------------------------------------------------------------------------- */
export function useUiSound() {
  const [soundOn, setSoundOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  const playClick = useCallback(
    (freq = 640) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!ctxRef.current) ctxRef.current = new AudioCtx();
        const ctx = ctxRef.current;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 0.035);
        gain.gain.setValueAtTime(0.035, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.045);
      } catch {
        // Ignore audio restrictions silently
      }
    },
    [soundOn]
  );

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => !prev);
  }, []);

  return { soundOn, toggleSound, playClick };
}

/* ---------------------------------------------------------------------------------------------------------------
 * Signature Burnt Orange Squircle Emblem
 * ------------------------------------------------------------------------------------------------------------- */
export function BrandSquircle({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "sm"
      ? "h-7 w-7 rounded-[8px]"
      : size === "lg"
        ? "h-20 w-20 rounded-[22px]"
        : "h-11 w-11 rounded-[12px] sm:h-12 sm:w-12 sm:rounded-[14px]";

  const plusSize =
    size === "sm"
      ? "h-3.5 w-3.5"
      : size === "lg"
        ? "h-10 w-10"
        : "h-6 w-6";

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center bg-gradient-to-br from-[#ea6730] via-[#D9541E] to-[#b33e11] shadow-[0_10px_28px_rgba(217,84,30,0.36),inset_0_1px_1px_rgba(255,255,255,0.4)] ring-1 ring-black/10",
        sizeClass,
        className
      )}
    >
      {/* White geometric + emblem */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={plusSize}
      >
        <path
          d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Dot-Matrix Pixel Arrow Box (Exact reference button emblem)
 * ------------------------------------------------------------------------------------------------------------- */
export function DotMatrixArrow({
  variant = "right",
  tone = "dark",
  className,
}: {
  variant?: "right" | "up-right";
  tone?: "dark" | "light";
  className?: string;
}) {
  // 5x5 dot grid coordinates (0..4) forming right or up-right pixel arrow
  const activeCoords =
    variant === "up-right"
      ? new Set([
          "1,0",
          "2,0",
          "3,0",
          "4,0",
          "4,1",
          "4,2",
          "4,3",
          "3,1",
          "2,2",
          "1,3",
          "0,4",
        ])
      : new Set([
          "2,0",
          "3,1",
          "0,2",
          "1,2",
          "2,2",
          "3,2",
          "4,2",
          "3,3",
          "2,4",
        ]);

  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn(
        "h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5",
        variant === "up-right" && "group-hover:-translate-y-0.5",
        className
      )}
    >
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((__, col) => {
          const isActive = activeCoords.has(`${col},${row}`);
          return (
            <rect
              key={`${col}-${row}`}
              x={col * 4 + 0.6}
              y={row * 4 + 0.6}
              width="2.4"
              height="2.4"
              rx="0.6"
              fill={
                isActive
                  ? tone === "dark"
                    ? "#F3EEE3"
                    : "#111111"
                  : tone === "dark"
                    ? "rgba(243,238,227,0.16)"
                    : "rgba(17,17,17,0.14)"
              }
            />
          );
        })
      )}
    </svg>
  );
}

interface CtaButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  variant?: "dark" | "light";
  arrow?: "right" | "up-right";
  className?: string;
}

/**
 * Primary Dark Pill CTA (`#111111`) or Elevated Light Card CTA (`#FAF7F2`)
 * paired with the signature square dot-matrix arrow box.
 */
export function ArchitecturalButton({
  children,
  variant = "dark",
  arrow = "right",
  className,
  ...props
}: CtaButtonProps) {
  const isDark = variant === "dark";

  return (
    <a
      className={cn(
        "group inline-flex min-h-[44px] items-center gap-3 rounded-xl p-1.5 pl-4 text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E]",
        isDark
          ? "bg-[#111111] text-[#F3EEE3] shadow-[0_12px_28px_rgba(17,17,17,0.22)] hover:-translate-y-0.5 hover:bg-[#1b1b1b]"
          : "border border-[#111111]/12 bg-[#FAF7F2] text-[#111111] shadow-[0_4px_14px_rgba(17,17,17,0.05)] hover:-translate-y-0.5 hover:border-[#D9541E]/50 hover:shadow-[0_10px_24px_rgba(217,84,30,0.12)]",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200",
          isDark
            ? "bg-[#242424] group-hover:bg-[#D9541E]"
            : "border border-[#111111]/8 bg-[#F3EEE3] group-hover:border-[#D9541E]/30 group-hover:bg-[#D9541E]/12"
        )}
      >
        <DotMatrixArrow variant={arrow} tone={isDark ? "dark" : "light"} />
      </span>
    </a>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Top Architectural Header + Interactive Breadcrumb Bar
 * ------------------------------------------------------------------------------------------------------------- */
export interface BreadcrumbActiveState {
  sectionId: string;
  sectionLabel: string;
  projectTitle?: string | null;
}

export function TopBreadcrumbBar({
  active,
  onNavigate,
  onClearProject,
}: {
  active: BreadcrumbActiveState;
  onNavigate: (id: string) => void;
  onClearProject?: () => void;
}) {
  const handleCrumbClick = (targetId: string) => {
    onClearProject?.();
    onNavigate(targetId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#111111]/8 bg-[#F3EEE3]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-12">
        {/* Left Identity */}
        <a
          href="#hey"
          onClick={(e) => {
            e.preventDefault();
            handleCrumbClick("hey");
          }}
          className="inline-flex min-h-[44px] shrink-0 items-center text-sm font-semibold tracking-tight text-[#111111] transition-colors hover:text-[#D9541E]"
        >
          Priyanshu
        </a>

        {/* Center/Right Interactive Breadcrumb Bar (JetBrains Mono 12px) */}
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center justify-end gap-1.5 font-mono text-[11px] sm:justify-center sm:gap-2 sm:text-[12px]"
        >
          <button
            type="button"
            onClick={() => handleCrumbClick("hey")}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center text-[#5C554C] transition-colors hover:text-[#111111]"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#5C554C]/45">
            /
          </span>
          <button
            type="button"
            onClick={() => handleCrumbClick("projects")}
            aria-label="Portfolio"
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center text-[#5C554C] transition-colors hover:text-[#111111]"
          >
            <span className="sm:hidden">…</span>
            <span className="hidden sm:inline">Portfolio</span>
          </button>
          <span aria-hidden="true" className="text-[#5C554C]/45">
            /
          </span>
          <button
            type="button"
            onClick={() => handleCrumbClick(active.sectionId)}
            className={cn(
              "inline-flex min-h-[44px] min-w-0 cursor-pointer items-center gap-1.5 truncate font-medium transition-colors",
              active.projectTitle
                ? "text-[#5C554C] hover:text-[#111111]"
                : "text-[#D9541E]"
            )}
          >
            {!active.projectTitle && (
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9541E] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#D9541E]" />
              </span>
            )}
            <span className="truncate">{active.sectionLabel}</span>
          </button>

          {active.projectTitle ? (
            <>
              <span aria-hidden="true" className="shrink-0 text-[#5C554C]/45">
                /
              </span>
              <span className="inline-flex min-w-0 max-w-[115px] items-center gap-1.5 truncate font-semibold text-[#D9541E] sm:max-w-[200px]">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9541E] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#D9541E]" />
                </span>
                <span className="truncate">{active.projectTitle}</span>
              </span>
            </>
          ) : null}
        </nav>

        {/* Right Role Title (Hidden on phones so nothing wraps or collides) */}
        <span className="hidden shrink-0 text-xs font-medium tracking-tight text-[#5C554C] md:inline">
          Full-Stack Developer &amp; CSE Builder
        </span>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Persistent Floating Bottom Dock (Exact Reference Mechanic)
 * ------------------------------------------------------------------------------------------------------------- */
const DOCK_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  hey: Sparkles,
  intro: BookOpen,
  projects: Layers,
  "how-i-work": Cpu,
  skills: Code2,
  journey: Navigation,
};

const TICK_COUNT = 44;

export function FloatingBottomDock({
  activeId,
  activeIndexDisplay,
  scrollProgress,
  soundOn,
  onToggleSound,
  onNavigate,
  onPlayClick,
}: {
  activeId: string;
  activeIndexDisplay: string;
  scrollProgress: number;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (id: string) => void;
  onPlayClick: (freq?: number) => void;
}) {
  const pct = Math.min(100, Math.max(0, Math.round(scrollProgress * 100)));
  const activeTicks = Math.round((pct / 100) * TICK_COUNT);

  return (
    <aside
      aria-label="Floating navigation dock"
      className="fixed bottom-3 left-1/2 z-50 w-[min(calc(100vw-24px),660px)] -translate-x-1/2 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="rounded-2xl border border-[#F3EEE3]/14 bg-[#111111]/95 px-2 pb-2 pt-2 text-[#F3EEE3] shadow-[0_24px_60px_rgba(0,0,0,0.52)] backdrop-blur-md sm:px-2.5">
        {/* Top Row: Scrollable Section Nav Tabs + White "Get In Touch" CTA */}
        <div className="flex items-center justify-between gap-2">
          <nav
            aria-label="Dock sections"
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto py-0.5 sm:gap-1"
          >
            {SECTION_DOCK_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              const Icon = DOCK_ICONS[item.id] ?? Sparkles;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onPlayClick(720);
                    onNavigate(item.id);
                  }}
                  className={cn(
                    "relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-3",
                    isActive
                      ? "text-[#FFFFFF]"
                      : "text-[#9C968D] hover:text-[#F3EEE3]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dock-active-squircle"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#D9541E] text-white shadow-[0_4px_14px_rgba(217,84,30,0.5)]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </motion.span>
                  )}
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              onPlayClick(880);
              onNavigate("contact");
            }}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-xl bg-[#FFFFFF] px-3 py-2 text-xs font-semibold tracking-tight text-[#111111] transition-all duration-150 hover:bg-[#F3EEE3] active:scale-[0.98] sm:px-3.5"
          >
            Get In Touch
          </button>
        </div>

        {/* Bottom Row: Index + Tick-Mark Scroll Progress Bar + Percentage + Sound Toggle */}
        <div className="mt-1.5 flex items-center gap-2 border-t border-[#F3EEE3]/10 px-1.5 pt-1.5 font-mono text-[10px] text-[#9C968D] sm:gap-3">
          <span className="w-5 shrink-0 tabular-nums text-[#F3EEE3]/75">
            {activeIndexDisplay}
          </span>

          {/* Vertical Tick-Mark Progress Meter */}
          <div
            aria-label={`Page scroll progress ${pct}%`}
            className="flex min-w-0 flex-1 items-center justify-between gap-[1.5px] overflow-hidden sm:gap-[2px]"
          >
            {Array.from({ length: TICK_COUNT }).map((_, idx) => {
              const filled = idx < activeTicks;
              const isHead = idx === Math.max(0, activeTicks - 1) && activeTicks > 0;
              return (
                <span
                  key={idx}
                  className={cn(
                    "block h-2.5 w-[2px] shrink-0 rounded-full transition-colors duration-150",
                    isHead
                      ? "h-3 bg-[#ff753d]"
                      : filled
                        ? "bg-[#D9541E]"
                        : "bg-[#F3EEE3]/16"
                  )}
                />
              );
            })}
          </div>

          <span className="w-8 shrink-0 text-right tabular-nums text-[#F3EEE3]/75">
            {pct}%
          </span>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
            title={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#9C968D] transition-colors hover:text-[#FFFFFF]"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#D9541E]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
