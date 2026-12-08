import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArchitecturalButton,
  BrandSquircle,
} from "@/components/ui/architectural-chrome";
import { cn, useCanHover } from "@/lib/utils";

interface HeroFloatCard {
  id: string;
  title: string;
  tag: string;
  targetSection: string;
  targetProjectId?: string;
  positionClass: string;
  spreadX: number;
  spreadY: number;
  baseRotate: number;
  preview: React.ReactNode;
}

const HERO_CARDS: HeroFloatCard[] = [
  {
    id: "sih-surveillance",
    title: "Border Surveillance (SIH)",
    tag: "SIH26187",
    targetSection: "projects",
    targetProjectId: "sih-surveillance",
    positionClass: "left-[2%] top-[7%] w-[230px] xl:left-[3.5%] xl:w-[265px]",
    spreadX: -95,
    spreadY: -50,
    baseRotate: -4,
    preview: (
      <div className="space-y-2 bg-[#111111] p-3 text-[#F3EEE3]">
        <div className="flex items-center justify-between text-[9px] font-mono">
          <span className="rounded bg-[#D9541E] px-1.5 py-0.5 font-semibold text-white">
            SIH26187
          </span>
          <span className="text-[#9C968D]">Border CV AI</span>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#1B1B1B] p-2">
          <div className="text-[11px] font-bold text-[#F3EEE3]">
            Automated Border Surveillance
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[8.5px] text-[#9C968D]">
            <span>Explainable Risk Score</span>
            <span className="text-[#77d98e]">Active Scan</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
          <div className="rounded border border-white/10 bg-[#1B1B1B] px-2 py-1 text-[#F3EEE3]">
            Perimeter Feed
          </div>
          <div className="rounded border border-[#D9541E]/40 bg-[#D9541E]/15 px-2 py-1 text-[#F3EEE3]">
            Alert Pipeline
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "schemeflow",
    title: "SchemeFlow",
    tag: "WEB APP",
    targetSection: "projects",
    targetProjectId: "schemeflow",
    positionClass:
      "left-[28%] top-[3%] w-[210px] xl:left-[29%] xl:w-[230px]",
    spreadX: -35,
    spreadY: -80,
    baseRotate: 2.5,
    preview: (
      <div className="space-y-2 p-3">
        <div className="flex items-center justify-between text-[9px] font-mono text-[#5C554C]">
          <span className="rounded bg-[#D9541E]/12 px-1.5 py-0.5 font-semibold text-[#D9541E]">
            LIVE
          </span>
          <span>Web App</span>
        </div>
        <div className="rounded-lg border border-[#111111]/8 bg-[#F3EEE3]/70 p-2">
          <div className="text-[11px] font-bold text-[#111111]">
            SchemeFlow Discovery
          </div>
          <div className="mt-1.5 flex gap-1">
            <span className="h-1.5 w-10 rounded-full bg-[#D9541E]" />
            <span className="h-1.5 w-6 rounded-full bg-[#111111]/15" />
            <span className="h-1.5 w-4 rounded-full bg-[#111111]/10" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono">
          <div className="rounded border border-[#111111]/8 bg-white px-2 py-1 text-[#111111]">
            Student Aid
          </div>
          <div className="rounded border border-[#111111]/8 bg-white px-2 py-1 text-[#5C554C]">
            MSME Grant
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "balancebook",
    title: "BalanceBook",
    tag: "LEDGER",
    targetSection: "projects",
    targetProjectId: "balancebook",
    positionClass:
      "right-[2.5%] top-[6%] w-[245px] xl:right-[4%] xl:w-[275px]",
    spreadX: 95,
    spreadY: -45,
    baseRotate: 3.5,
    preview: (
      <div className="space-y-2 p-3">
        <div className="flex items-center justify-between text-[9px] font-mono text-[#5C554C]">
          <span>BalanceBook</span>
          <span className="rounded bg-[#5A9A4E]/15 px-1.5 py-0.5 font-semibold text-[#5A9A4E]">
            VERCEL LIVE
          </span>
        </div>
        <div className="flex items-baseline justify-between rounded-lg bg-[#111111] px-2.5 py-2 text-[#F3EEE3]">
          <div>
            <div className="text-[8px] font-mono text-[#9C968D]">NET LEDGER</div>
            <div className="text-sm font-bold tabular-nums">₹48,290.00</div>
          </div>
          <span className="font-mono text-[10px] text-[#77d98e]">+14.2%</span>
        </div>
        <div className="flex justify-between text-[9px] font-mono text-[#5C554C]">
          <span>Entries Synced</span>
          <span className="font-semibold text-[#111111]">0ms lag</span>
        </div>
      </div>
    ),
  },
  {
    id: "dsa-card",
    title: "DSA & Problem Solving",
    tag: "JAVA / C",
    targetSection: "skills",
    positionClass:
      "left-[1.5%] top-[44%] hidden w-[200px] xl:block xl:w-[220px]",
    spreadX: -105,
    spreadY: 12,
    baseRotate: 2,
    preview: (
      <div className="bg-[#111111] p-3 font-mono text-[9.5px] text-[#F3EEE3]">
        <div className="mb-1.5 flex items-center justify-between text-[#9C968D]">
          <span>striver_a2z.java</span>
          <span className="text-[#D9541E]">O(log N)</span>
        </div>
        <div className="space-y-0.5 leading-relaxed text-[#F3EEE3]/85">
          <div>
            <span className="text-[#D9541E]">int</span> mid = lo + (hi - lo) / 2;
          </div>
          <div className="text-[#9C968D]">// First-principles CS</div>
        </div>
      </div>
    ),
  },
  {
    id: "retail-po",
    title: "Retail PO Engine",
    tag: "POSTGRESQL",
    targetSection: "projects",
    targetProjectId: "retail-po",
    positionClass:
      "left-[2%] bottom-[11%] w-[210px] xl:left-[3.5%] xl:w-[225px]",
    spreadX: -85,
    spreadY: 60,
    baseRotate: -2.5,
    preview: (
      <div className="space-y-1.5 p-3">
        <div className="flex items-center justify-between font-mono text-[9px] text-[#5C554C]">
          <span>VIRTUAL RESERVE</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#D9541E]" />
        </div>
        <div className="text-[11px] font-bold text-[#111111]">
          1-Click WhatsApp PO
        </div>
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="rounded bg-[#111111] px-2 py-0.5 font-mono text-[8.5px] text-[#F3EEE3]">
            Stock Locked
          </span>
          <span className="rounded border border-[#111111]/15 px-1.5 py-0.5 font-mono text-[8.5px] text-[#5C554C]">
            PostgreSQL
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "mega-store",
    title: "MEGA STORE",
    tag: "E-COMMERCE",
    targetSection: "projects",
    targetProjectId: "mega-store",
    positionClass:
      "right-[26%] bottom-[4.5%] w-[210px] xl:right-[27%] xl:w-[235px]",
    spreadX: 25,
    spreadY: 85,
    baseRotate: 2.2,
    preview: (
      <div className="space-y-2 bg-[#FAF7F2] p-3">
        <div className="flex items-center justify-between font-mono text-[9px]">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#111111]">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#111111] text-[7.5px] text-[#F3EEE3]">
              MS
            </span>
            MEGA STORE
          </span>
          <span className="rounded bg-[#D9541E]/12 px-1.5 py-0.5 font-semibold text-[#D9541E]">
            LIVE
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 font-mono text-[8.5px]">
          <div className="rounded border border-[#D9541E]/30 bg-white px-2 py-1 text-[#111111]">
            Featured Drop
          </div>
          <div className="rounded border border-[#111111]/10 bg-[#F3EEE3] px-2 py-1 text-[#5C554C]">
            Quick Cart
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "chirpdesk",
    title: "Chirpdesk AI",
    tag: "GEMINI + META",
    targetSection: "projects",
    targetProjectId: "chirpdesk",
    positionClass:
      "right-[2%] bottom-[11%] w-[245px] xl:right-[4%] xl:w-[270px]",
    spreadX: 95,
    spreadY: 60,
    baseRotate: -3,
    preview: (
      <div className="space-y-2 p-3">
        <div className="flex items-center justify-between text-[9px] font-mono">
          <span className="font-semibold text-[#111111]">Chirpdesk Inbox</span>
          <span className="rounded bg-[#D9541E]/12 px-1.5 py-0.5 font-semibold text-[#D9541E]">
            24/7 AI
          </span>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-[#111111]/8 bg-[#F3EEE3]/75 p-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#D9541E] bg-white font-mono text-[11px] font-bold text-[#111111]">
            98%
          </div>
          <div className="min-w-0">
            <div className="truncate text-[10.5px] font-bold text-[#111111]">
              WhatsApp Cloud API
            </div>
            <div className="truncate font-mono text-[8.5px] text-[#5C554C]">
              Broadcasts &amp; Rate Alerts
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

function FloatingCursorChip({
  label,
  tone,
  className,
  delay = 0,
}: {
  label: string;
  tone: "accent" | "dark";
  className: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={reduce ? false : { opacity: 0, scale: 0.88 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: reduce ? 0 : [0, -6, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay: 0.35 + delay },
        scale: { duration: 0.5, delay: 0.35 + delay },
        y: {
          duration: 3.6 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className={cn(
        "pointer-events-none absolute z-20 hidden items-center gap-1 lg:inline-flex",
        className
      )}
    >
      {/* Tiny architectural pointer arrow */}
      <svg
        viewBox="0 0 14 14"
        className={cn(
          "h-3.5 w-3.5 -translate-y-2.5",
          tone === "accent" ? "text-[#D9541E]" : "text-[#111111]"
        )}
      >
        <path
          d="M1.5 1.5L12 6.2L7.2 7.8L5.6 12.5L1.5 1.5Z"
          fill="currentColor"
          stroke="#F3EEE3"
          strokeWidth="1"
        />
      </svg>
      <span
        className={cn(
          "rounded-full px-3 py-1 text-[11px] font-semibold tracking-tight shadow-md",
          tone === "accent"
            ? "bg-[#D9541E] text-white shadow-[0_8px_20px_rgba(217,84,30,0.3)]"
            : "bg-[#111111] text-[#F3EEE3] shadow-[0_8px_20px_rgba(17,17,17,0.22)]"
        )}
      >
        {label}
      </span>
    </motion.div>
  );
}

function InteractiveHeroCard({
  card,
  mouseX,
  mouseY,
  scrollProgress,
  canHover,
  onSelect,
}: {
  card: HeroFloatCard;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
  scrollProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  canHover: boolean;
  onSelect: (card: HeroFloatCard) => void;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const parallaxX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(mouseY, [-0.5, 0.5], [-8, 8]);
  const tiltX = useTransform(mouseY, [-0.5, 0.5], [7, -7]);
  const tiltY = useTransform(mouseX, [-0.5, 0.5], [-7, 7]);

  const scrollX = useTransform(scrollProgress, [0, 0.9], [0, card.spreadX]);
  const scrollY = useTransform(scrollProgress, [0, 0.9], [0, card.spreadY]);
  const scrollOpacity = useTransform(scrollProgress, [0, 0.78], [1, 0.08]);

  const enableTilt = canHover && !reduce;

  return (
    <motion.div
      style={
        reduce
          ? undefined
          : {
              x: scrollX,
              y: scrollY,
              opacity: scrollOpacity,
            }
      }
      className={cn("absolute z-10 hidden lg:block", card.positionClass)}
    >
      <motion.button
        type="button"
        onClick={() => onSelect(card)}
        onMouseEnter={() => canHover && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={reduce ? false : { opacity: 0, scale: 0.92, filter: "blur(6px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        style={
          !enableTilt
            ? { rotate: card.baseRotate }
            : {
                x: parallaxX,
                y: parallaxY,
                rotateX: tiltX,
                rotateY: tiltY,
                rotate: hovered ? 0 : card.baseRotate,
                transformPerspective: 900,
              }
        }
        className={cn(
          "w-full cursor-pointer overflow-hidden rounded-2xl border bg-[#FAF7F2] text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E]",
          hovered
            ? "-translate-y-1.5 border-[#D9541E]/75 shadow-[0_22px_45px_rgba(217,84,30,0.22)]"
            : "border-[#111111]/12 shadow-[0_14px_34px_rgba(17,17,17,0.08)]"
        )}
      >
        {card.preview}
      </motion.button>
    </motion.div>
  );
}

export function HeyHeroSection({
  onNavigate,
  onSelectProject,
}: {
  onNavigate: (id: string) => void;
  onSelectProject: (projectId: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const canHover = useCanHover();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 130, damping: 22 });
  const mouseY = useSpring(rawY, { stiffness: 130, damping: 22 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current || reduce || !canHover) return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleCardSelect = (card: HeroFloatCard) => {
    if (card.targetProjectId) {
      onSelectProject(card.targetProjectId);
      return;
    }
    onNavigate(card.targetSection);
  };

  const mobileCards = HERO_CARDS.filter((c) => c.id !== "dsa-card");

  return (
    <section
      id="hey"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Hero introduction"
      className="arch-grid-light relative flex min-h-[calc(100dvh-3.5rem)] w-full flex-col items-center justify-center overflow-x-clip bg-[#F3EEE3] px-4 pb-28 pt-12 sm:px-6 sm:pt-16 lg:px-12 lg:py-24"
    >
      {/* Subtle architectural + crosshair nodes at grid intersections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <span className="absolute left-[18%] top-[24%] font-mono text-xs text-[#111111]/20">
          +
        </span>
        <span className="absolute right-[19%] top-[22%] font-mono text-xs text-[#111111]/20">
          +
        </span>
        <span className="absolute left-[16%] bottom-[26%] font-mono text-xs text-[#111111]/20">
          +
        </span>
        <span className="absolute right-[17%] bottom-[25%] font-mono text-xs text-[#111111]/20">
          +
        </span>
      </div>

      {/* 7 Floating Peripheral Interactive Project Cards (Desktop lg+) */}
      {HERO_CARDS.map((card) => (
        <InteractiveHeroCard
          key={card.id}
          card={card}
          mouseX={mouseX}
          mouseY={mouseY}
          scrollProgress={scrollYProgress}
          canHover={canHover}
          onSelect={handleCardSelect}
        />
      ))}

      {/* 3 Floating Cursor Role Badges (Desktop lg+) */}
      <FloatingCursorChip
        label="User"
        tone="accent"
        className="left-[31%] top-[27%]"
        delay={0}
      />
      <FloatingCursorChip
        label="Builder"
        tone="dark"
        className="left-[29%] bottom-[27%]"
        delay={0.35}
      />
      <FloatingCursorChip
        label="Developer"
        tone="dark"
        className="right-[21%] top-[53%]"
        delay={0.65}
      />

      {/* Center Display Headline & Primary CTA */}
      <motion.div
        initial={
          reduce
            ? false
            : { opacity: 0, scale: 0.96, filter: "blur(8px)", y: 10 }
        }
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto max-w-2xl text-center"
      >
        <h1 className="text-[clamp(2rem,8.2vw,3.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111111]">
          I build web apps that{" "}
          <span className="inline-flex items-center align-middle">
            <BrandSquircle className="mx-1 -translate-y-0.5 sm:mx-1.5" />
          </span>{" "}
          solve real problems
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#5C554C] sm:text-base">
          Turning first-principles computer science and ambitious ideas into
          fast, deployed full-stack products.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <ArchitecturalButton
            href="#contact"
            variant="dark"
            arrow="right"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("contact");
            }}
          >
            Get in Touch
          </ArchitecturalButton>
        </div>
      </motion.div>

      {/* Mobile & Tablet Horizontal Touch-Scrollable Snap Carousel (< lg) */}
      <div className="relative z-20 mt-12 w-full max-w-3xl lg:hidden">
        <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] font-semibold tracking-wider text-[#5C554C] uppercase">
          <span>SHIPPED BUILDS</span>
          <span>SWIPE →</span>
        </div>
        <div className="no-scrollbar flex w-full snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2">
          {mobileCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardSelect(card)}
              className="w-[76vw] max-w-[280px] shrink-0 snap-center overflow-hidden rounded-2xl border border-[#111111]/12 bg-[#FAF7F2] text-left shadow-[0_8px_22px_rgba(17,17,17,0.06)] transition-transform active:scale-[0.98] sm:w-[270px]"
            >
              {card.preview}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
