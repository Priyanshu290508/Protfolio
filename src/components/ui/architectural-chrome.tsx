import React, { useCallback, useEffect, useRef, useState } from "react";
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
import { cn, useCanHover } from "@/lib/utils";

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
    <header className="sticky top-0 z-40 border-b border-[#111111]/[0.05] bg-[#F3EEE3]/70 backdrop-blur-md">
      <div className="mx-auto flex h-11 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-12 sm:px-6 lg:px-12">
        {/* Left Identity */}
        <a
          href="#hey"
          onClick={(e) => {
            e.preventDefault();
            handleCrumbClick("hey");
          }}
          className="inline-flex min-h-[44px] shrink-0 items-center text-[13px] font-medium tracking-tight text-[#111111]/70 transition-colors hover:text-[#111111]"
        >
          Priyanshu
        </a>

        {/* Center/Right Interactive Breadcrumb Bar (Lightweight Low-Contrast Mono) */}
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center justify-end gap-1.5 font-mono text-[10.5px] sm:justify-center sm:gap-2 sm:text-[11px]"
        >
          <button
            type="button"
            onClick={() => handleCrumbClick("hey")}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center text-[#5C554C]/60 transition-colors hover:text-[#111111]"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#5C554C]/30">
            /
          </span>
          <button
            type="button"
            onClick={() => handleCrumbClick("projects")}
            aria-label="Portfolio"
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center text-[#5C554C]/60 transition-colors hover:text-[#111111]"
          >
            <span className="sm:hidden">…</span>
            <span className="hidden sm:inline">Portfolio</span>
          </button>
          <span aria-hidden="true" className="text-[#5C554C]/30">
            /
          </span>
          <button
            type="button"
            onClick={() => handleCrumbClick(active.sectionId)}
            className={cn(
              "inline-flex min-h-[44px] min-w-0 cursor-pointer items-center gap-1.5 truncate font-medium transition-colors",
              active.projectTitle
                ? "text-[#5C554C]/65 hover:text-[#111111]"
                : "text-[#D9541E]/85"
            )}
          >
            {!active.projectTitle && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9541E]/80"
              />
            )}
            <span className="truncate">{active.sectionLabel}</span>
          </button>

          {active.projectTitle ? (
            <>
              <span aria-hidden="true" className="shrink-0 text-[#5C554C]/30">
                /
              </span>
              <span className="inline-flex min-w-0 max-w-[115px] items-center gap-1.5 truncate font-medium text-[#D9541E]/90 sm:max-w-[200px]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9541E]/80"
                />
                <span className="truncate">{active.projectTitle}</span>
              </span>
            </>
          ) : null}
        </nav>

        {/* Right Role Title (Subtle & Hidden on phones) */}
        <span className="hidden shrink-0 text-[11px] font-normal tracking-tight text-[#5C554C]/55 md:inline">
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

const DARK_BACKDROP_SECTION_IDS = ["how-i-work", "contact"] as const;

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
  const canHover = useCanHover();
  const shellRef = useRef<HTMLDivElement>(null);
  const [isDarkGlass, setIsDarkGlass] = useState(false);
  const [isPointerHovering, setIsPointerHovering] = useState(false);

  // Adaptive Light / Dark Liquid Glass detection based on dark backdrop behind the dock + .dark theme
  useEffect(() => {
    let rafId = 0;

    const evaluateGlassMode = () => {
      rafId = 0;
      const globalDark =
        document.documentElement.classList.contains("dark") ||
        document.body.classList.contains("dark");

      if (globalDark) {
        setIsDarkGlass(true);
        return;
      }

      const probeY = window.innerHeight - 50;
      let overDarkSurface = false;

      for (const id of DARK_BACKDROP_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        // Measure inner dark container if wrapped by cream outer padding
        const surfaceEl =
          el.firstElementChild instanceof HTMLElement
            ? el.firstElementChild
            : el;
        const rect = surfaceEl.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDarkSurface = true;
          break;
        }
      }

      setIsDarkGlass(overDarkSurface);
    };

    const scheduleEvaluation = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluateGlassMode);
    };

    evaluateGlassMode();
    window.addEventListener("scroll", scheduleEvaluation, { passive: true });
    window.addEventListener("resize", scheduleEvaluation);

    const observer = new MutationObserver(scheduleEvaluation);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEvaluation);
      window.removeEventListener("resize", scheduleEvaluation);
      observer.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHover || !shellRef.current) return;
    const rect = shellRef.current.getBoundingClientRect();
    const xPct = (((e.clientX - rect.left) / rect.width) * 100).toFixed(2);
    const yPct = (((e.clientY - rect.top) / rect.height) * 100).toFixed(2);
    shellRef.current.style.setProperty("--glint-x", `${xPct}%`);
    shellRef.current.style.setProperty("--glint-y", `${yPct}%`);
  };

  const pct = Math.min(100, Math.max(0, Math.round(scrollProgress * 100)));
  const activeTicks = Math.round((pct / 100) * TICK_COUNT);

  return (
    <aside
      aria-label="Floating navigation dock"
      className="fixed bottom-3 left-1/2 z-50 w-[min(calc(100vw-24px),660px)] -translate-x-1/2 pb-[env(safe-area-inset-bottom)]"
    >
      <div
        ref={shellRef}
        onPointerEnter={() => canHover && setIsPointerHovering(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setIsPointerHovering(false)}
        className={cn(
          "liquid-glass-dock rounded-[28px] px-2.5 pb-2 pt-2 transition-all duration-500 ease-out sm:px-3",
          isDarkGlass
            ? "liquid-glass-dark text-white"
            : "liquid-glass-light text-[#111111]"
        )}
      >
        {/* Subtle Pointer-Following Radial Specular Rim Glint (Desktop Pointer Only) */}
        {canHover && (
          <div
            aria-hidden="true"
            style={{
              background: isDarkGlass
                ? "radial-gradient(170px circle at var(--glint-x, 50%) var(--glint-y, 20%), rgba(255, 255, 255, 0.14), transparent 72%)"
                : "radial-gradient(170px circle at var(--glint-x, 50%) var(--glint-y, 20%), rgba(255, 255, 255, 0.42), transparent 72%)",
            }}
            className={cn(
              "pointer-events-none absolute inset-0 z-0 transition-opacity duration-300",
              isPointerHovering ? "opacity-100" : "opacity-0"
            )}
          />
        )}

        {/* Dock Interactive Content Layer */}
        <div className="relative z-10">
          {/* Top Row: Scrollable Section Nav Tabs + Adaptive "Get In Touch" CTA */}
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
                      "relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs transition-colors duration-300 sm:px-3",
                      isActive
                        ? isDarkGlass
                          ? "font-semibold text-[#FFFFFF]"
                          : "font-semibold text-[#111111]"
                        : isDarkGlass
                          ? "font-medium text-white/65 hover:text-[#FFFFFF]"
                          : "font-medium text-[#4A453E] hover:text-[#111111]"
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
                        className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#D9541E] text-white shadow-[0_4px_14px_rgba(217,84,30,0.52)]"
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
              className={cn(
                "inline-flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-full px-3.5 py-2 text-xs font-semibold tracking-tight transition-all duration-300 active:scale-[0.98] sm:px-4",
                isDarkGlass
                  ? "bg-white/[0.94] text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.28)] hover:bg-white"
                  : "bg-[#111111] text-[#FAF7F2] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_4px_14px_rgba(17,17,17,0.18)] hover:bg-[#1a1a1a] hover:shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.42),0_6px_18px_rgba(17,17,17,0.24)]"
              )}
            >
              Get In Touch
            </button>
          </div>

          {/* Bottom Row: Index + Tick-Mark Scroll Progress Bar + Percentage + Sound Toggle */}
          <div
            className={cn(
              "mt-1.5 flex items-center gap-2 border-t px-1.5 pt-1.5 font-mono text-[10px] transition-colors duration-300 sm:gap-3",
              isDarkGlass
                ? "border-[rgba(255,255,255,0.12)] text-[rgba(255,255,255,0.72)]"
                : "border-[rgba(17,17,17,0.10)] text-[#3A3630]"
            )}
          >
            <span className="w-5 shrink-0 font-medium tabular-nums">
              {activeIndexDisplay}
            </span>

            {/* Vertical Tick-Mark Progress Meter */}
            <div
              aria-label={`Page scroll progress ${pct}%`}
              className="flex min-w-0 flex-1 items-center justify-between gap-[1.5px] overflow-hidden sm:gap-[2px]"
            >
              {Array.from({ length: TICK_COUNT }).map((_, idx) => {
                const filled = idx < activeTicks;
                const isHead =
                  idx === Math.max(0, activeTicks - 1) && activeTicks > 0;
                return (
                  <span
                    key={idx}
                    className={cn(
                      "block h-2.5 w-[2px] shrink-0 rounded-full transition-colors duration-150",
                      isHead
                        ? "h-3 bg-[#ff753d]"
                        : filled
                          ? "bg-[#D9541E]"
                          : isDarkGlass
                            ? "bg-[rgba(255,255,255,0.22)]"
                            : "bg-[rgba(17,17,17,0.22)]"
                    )}
                  />
                );
              })}
            </div>

            <span className="w-8 shrink-0 text-right font-medium tabular-nums">
              {pct}%
            </span>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
              title={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
              className={cn(
                "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors",
                isDarkGlass
                  ? "text-[rgba(255,255,255,0.72)] hover:text-[#FFFFFF]"
                  : "text-[#3A3630] hover:text-[#111111]"
              )}
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-[#D9541E]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
