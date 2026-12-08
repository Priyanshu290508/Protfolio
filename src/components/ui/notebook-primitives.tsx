import React, { useId, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Full-page dual-layer SVG fractal-noise paper grain overlay.
 */
export function PaperGrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="nb-grain-layer pointer-events-none fixed inset-0 z-50"
    />
  );
}

/**
 * Organic marker stroke SVG with streaked ink grain & subtle edge wobble.
 */
export function MarkerStroke({
  className,
  ...props
}: React.SVGProps<SVGSVGElement>) {
  const filterId = `nb-ink${useId().replace(/[^\w-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 300 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <filter
          id={filterId}
          x="-3%"
          y="-15%"
          width="106%"
          height="130%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.004 0.35"
            numOctaves={2}
            seed={4}
            result="streaks"
          />
          <feColorMatrix
            in="streaks"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.4"
            result="grain"
          />
          <feComposite
            in="SourceGraphic"
            in2="grain"
            operator="in"
            result="inked"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04 0.08"
            numOctaves={2}
            seed={9}
            result="wobble"
          />
          <feDisplacementMap
            in="inked"
            in2="wobble"
            scale={4}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
      <path
        d="M14 5 C 90 3, 200 2, 297 4 L 289 56 C 190 58, 90 58, 3 56 Z"
        fill="currentColor"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}

interface MarkerHighlightProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  inView?: boolean;
}

/**
 * Animated highlighter pen dragged across the target word.
 * In hero mode (`inView={false}`), follows the CSS `[data-docked]` choreography;
 * in below-the-fold mode (`inView={true}`), sweeps once scrolled into view.
 */
export function MarkerHighlight({
  children,
  className,
  inView = false,
}: MarkerHighlightProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.55 });

  return (
    <span ref={ref} className={cn("relative isolate inline-block", className)}>
      <span
        aria-hidden="true"
        data-visible={inView ? String(visible) : undefined}
        className={cn(
          "nb-marker",
          inView ? "nb-marker-inview" : "nb-marker-hero"
        )}
      >
        <MarkerStroke className="block size-full overflow-visible" />
      </span>
      {children}
    </span>
  );
}

/**
 * Hand-drawn two-stroke fountain pen underline SVG.
 */
export function PenUnderline({
  className,
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 10"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M2 5.5 C 30 3.2, 70 3.4, 118 4.6"
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8 8.2 C 40 6.8, 80 7, 112 7.6"
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

interface PenUnderlineLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  className?: string;
  isCta?: boolean;
}

/**
 * Tactile link featuring the animated double-stroke hand-drawn pen underline on hover.
 */
export function PenUnderlineLink({
  children,
  className,
  isCta = false,
  ...props
}: PenUnderlineLinkProps) {
  return (
    <a
      data-cursor={isCta ? "cta" : "pointer"}
      className={cn(
        "nb-link group relative inline-flex items-center gap-1.5 text-nb-ink transition-colors hover:text-nb-ink",
        className
      )}
      {...props}
    >
      {children}
      <PenUnderline className="nb-underline" />
    </a>
  );
}

interface RuledSectionHeaderProps {
  label: string;
  index?: string;
  aside?: string;
  className?: string;
}

/**
 * Horizontal ruled separator (#cbc1b2) with brown uppercase margin label (#a27b54).
 */
export function RuledSectionHeader({
  label,
  index,
  aside,
  className,
}: RuledSectionHeaderProps) {
  return (
    <div className={cn("mb-8 sm:mb-10", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold tracking-[0.18em] text-nb-label uppercase">
        <div className="flex items-center gap-2.5">
          {index ? (
            <span className="rounded-[2px] border border-nb-line bg-nb-card px-1.5 py-0.5 text-[11px] tracking-[0.12em] text-nb-muted">
              {index}
            </span>
          ) : null}
          <span>{label}</span>
        </div>
        {aside ? (
          <span className="text-[11px] font-normal tracking-[0.12em] text-nb-muted/80">
            {aside}
          </span>
        ) : null}
      </div>
      <div className="h-px w-full bg-nb-line" />
    </div>
  );
}

/**
 * Faint geometric compass circle and thin pencil construction grid lines
 * sitting behind the portrait sketch with multiply blending.
 */
export function PencilGrid({ className }: { className?: string }) {
  const maskId = `nb-grid-mask${useId().replace(/[^\w-]/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 580"
      className={cn(
        "pointer-events-none select-none mix-blend-multiply",
        className
      )}
    >
      <defs>
        <radialGradient id={maskId} cx="54%" cy="48%" r="52%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="68%" stopColor="white" stopOpacity="0.85" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${maskId}-m`}>
          <rect width="640" height="580" fill={`url(#${maskId})`} />
        </mask>
      </defs>

      <g
        mask={`url(#${maskId}-m)`}
        fill="none"
        stroke="#4b433a"
        strokeLinecap="round"
      >
        {/* Horizontal construction guidelines */}
        <line x1="40" y1="118" x2="610" y2="118" strokeWidth="0.7" opacity="0.22" />
        <line x1="20" y1="214" x2="625" y2="214" strokeWidth="0.8" opacity="0.26" />
        <line x1="65" y1="312" x2="590" y2="312" strokeWidth="0.65" opacity="0.18" />
        <line x1="30" y1="428" x2="615" y2="428" strokeWidth="0.7" opacity="0.22" />

        {/* Vertical construction guidelines */}
        <line x1="196" y1="28" x2="196" y2="548" strokeWidth="0.7" opacity="0.2" />
        <line x1="340" y1="18" x2="340" y2="562" strokeWidth="0.8" opacity="0.24" />
        <line x1="484" y1="36" x2="484" y2="540" strokeWidth="0.7" opacity="0.2" />

        {/* Subtle diagonal drafting tangent lines */}
        <line x1="90" y1="480" x2="545" y2="75" strokeWidth="0.65" opacity="0.16" />
        <line x1="115" y1="78" x2="565" y2="495" strokeWidth="0.6" opacity="0.14" />

        {/* Main geometric compass circles behind portrait */}
        <circle cx="340" cy="248" r="192" strokeWidth="0.9" opacity="0.25" />
        <circle
          cx="340"
          cy="248"
          r="150"
          strokeWidth="0.65"
          strokeDasharray="6 4"
          opacity="0.2"
        />
        <circle cx="340" cy="214" r="96" strokeWidth="0.75" opacity="0.2" />

        {/* Drafting crosshairs & tick marks */}
        <path
          d="M 148 242 v 12 M 532 242 v 12 M 334 56 h 12 M 334 440 h 12"
          strokeWidth="0.85"
          opacity="0.28"
        />
        <path
          d="M 335 214 h 10 M 340 209 v 10"
          strokeWidth="0.9"
          opacity="0.3"
        />
      </g>
    </svg>
  );
}

interface CustomRubberStampProps {
  show: boolean;
  settled?: boolean;
  delay?: number;
  rotate?: number;
  className?: string;
}

/**
 * Circular vintage red/terracotta rubber stamp reading:
 * "PRIYANSHU • Crafting web experiences • FULL-STACK DEV"
 * Lands with a crisp spring press scale `[0.8, 1.04, 1]` at `-10deg`.
 */
export function CustomRubberStamp({
  show,
  settled = false,
  delay = 0,
  rotate = -10,
  className,
}: CustomRubberStampProps) {
  const filterId = `nb-stamp-ink${useId().replace(/[^\w-]/g, "")}`;
  const topArcId = `nb-stamp-top${useId().replace(/[^\w-]/g, "")}`;
  const bottomArcId = `nb-stamp-bot${useId().replace(/[^\w-]/g, "")}`;

  return (
    <motion.div
      aria-label="Rubber stamp: PRIYANSHU • Crafting web experiences • FULL-STACK DEV"
      initial={
        settled ? false : { opacity: 0, scale: 0.8, rotate: rotate - 8 }
      }
      animate={
        show
          ? {
              opacity: 0.9,
              scale: settled ? 1 : [0.8, 1.04, 1],
              rotate,
            }
          : undefined
      }
      transition={{
        delay,
        duration: 0.55,
        ease: "easeOut",
        opacity: { delay, duration: 0.2 },
      }}
      className={cn(
        "nb-stamp-blend pointer-events-none select-none",
        className
      )}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-32 w-32 text-[#b13e31] xl:h-36 xl:w-36"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter
            id={filterId}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.13"
              numOctaves={2}
              seed={5}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.65"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <path id={topArcId} d="M 32,100 A 68,68 0 1,1 168,100" />
          <path id={bottomArcId} d="M 171,103 A 71,71 0 1,1 29,103" />
        </defs>

        <g filter={`url(#${filterId})`} fill="none" stroke="currentColor">
          {/* Concentric stamp rings matching reference stamp */}
          <circle
            cx="100"
            cy="100"
            r="88"
            strokeWidth="2.4"
            strokeDasharray="16 2 28 1.5 19 2"
          />
          <circle cx="100" cy="100" r="82" strokeWidth="1" opacity="0.72" />
          <circle
            cx="100"
            cy="100"
            r="51"
            strokeWidth="1.4"
            strokeDasharray="9 2 22 2"
          />

          {/* Top & bottom circular ink labels */}
          <text
            fill="currentColor"
            stroke="none"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="3.8"
            fontFamily="var(--font-nb-mono)"
          >
            <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
              • PRIYANSHU •
            </textPath>
          </text>

          <text
            fill="currentColor"
            stroke="none"
            fontSize="10.8"
            fontWeight="700"
            letterSpacing="2.4"
            fontFamily="var(--font-nb-mono)"
          >
            <textPath
              href={`#${bottomArcId}`}
              startOffset="50%"
              textAnchor="middle"
            >
              • FULL-STACK DEV •
            </textPath>
          </text>

          {/* Center stamped motto band */}
          <line x1="56" y1="81" x2="144" y2="81" strokeWidth="0.9" opacity="0.55" />
          <text
            x="100"
            y="97"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="10.2"
            fontWeight="700"
            fontStyle="italic"
            letterSpacing="0.4"
            fontFamily="var(--font-nb-mono)"
          >
            Crafting web
          </text>
          <text
            x="100"
            y="112"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="10.2"
            fontWeight="700"
            fontStyle="italic"
            letterSpacing="0.4"
            fontFamily="var(--font-nb-mono)"
          >
            experiences
          </text>
          <line x1="56" y1="119" x2="144" y2="119" strokeWidth="0.9" opacity="0.55" />
        </g>
      </svg>
    </motion.div>
  );
}

/**
 * Three warm-paper female-coded sketch/monogram badges that spread apart, lift,
 * scale, and tilt on hover with spring physics matching the reference hero.
 */
export function AvatarStack() {
  const [spread, setSpread] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const badges = [
    {
      id: "sketch-glasses",
      title: "Priyanshu — CSE Builder",
      bg: "bg-nb-card",
      svg: (
        <svg viewBox="0 0 40 40" className="size-full" fill="none">
          <circle cx="20" cy="9.5" r="4.4" fill="#1f1b16" opacity="0.88" />
          <path
            d="M12 21c0-5.6 3.5-9.5 8-9.5s8 3.9 8 9.5"
            stroke="#1f1b16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle
            cx="20"
            cy="20.5"
            r="6.6"
            fill="#faf6ee"
            stroke="#1f1b16"
            strokeWidth="1.4"
          />
          <circle cx="17.1" cy="20.4" r="2.1" stroke="#1f1b16" strokeWidth="1.15" />
          <circle cx="22.9" cy="20.4" r="2.1" stroke="#1f1b16" strokeWidth="1.15" />
          <line x1="19.2" y1="20.4" x2="20.8" y2="20.4" stroke="#1f1b16" strokeWidth="1" />
          <path
            d="M18.3 23.8c.9.9 2.5.9 3.4 0"
            stroke="#1f1b16"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M10.5 34.5c1.3-4.2 4.9-6.1 9.5-6.1s8.2 1.9 9.5 6.1"
            stroke="#1f1b16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: "monogram-p",
      title: "Full-Stack Code",
      bg: "bg-nb-tag-freelance",
      svg: (
        <svg viewBox="0 0 40 40" className="size-full" fill="none">
          <rect
            x="7"
            y="22.5"
            width="26"
            height="7"
            rx="1.5"
            fill="#ffae21"
            opacity="0.65"
          />
          <text
            x="20"
            y="25"
            textAnchor="middle"
            fill="#1f1b16"
            fontSize="15.5"
            fontWeight="700"
            fontFamily="var(--font-nb-mono)"
          >
            P.
          </text>
          <path
            d="M12.5 11.5l-2.8 2.8 2.8 2.8M27.5 11.5l2.8 2.8-2.8 2.8"
            stroke="#a27b54"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: "sketch-headphones",
      title: "Hackathons & AI Builds",
      bg: "bg-nb-tag-startup",
      svg: (
        <svg viewBox="0 0 40 40" className="size-full" fill="none">
          <path
            d="M11.8 20a8.2 8.2 0 0 1 16.4 0"
            stroke="#1f1b16"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <rect x="9.8" y="18.2" width="3" height="5.6" rx="1.2" fill="#1f1b16" />
          <rect x="27.2" y="18.2" width="3" height="5.6" rx="1.2" fill="#1f1b16" />
          <circle
            cx="20"
            cy="21"
            r="6.1"
            fill="#faf6ee"
            stroke="#1f1b16"
            strokeWidth="1.4"
          />
          <path
            d="M14.5 19c1.5-2.7 4.4-3.6 7.5-3.1 1.6.3 2.8 1.2 3.4 2.4"
            stroke="#1f1b16"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="18" cy="21" r="0.85" fill="#1f1b16" />
          <circle cx="22" cy="21" r="0.85" fill="#1f1b16" />
          <path
            d="M18.4 23.7c.9.8 2.3.8 3.2 0"
            stroke="#1f1b16"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M11.6 34.5c1.2-3.7 4.2-5.3 8.4-5.3s7.2 1.6 8.4 5.3"
            stroke="#1f1b16"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  const middle = (badges.length - 1) / 2;

  return (
    <span
      onPointerEnter={() => setSpread(true)}
      onPointerLeave={() => {
        setSpread(false);
        setActive(null);
      }}
      className="flex items-center"
      aria-label="Builder avatars"
    >
      {badges.map((badge, index) => {
        const lifted = active === index;

        return (
          <motion.span
            key={badge.id}
            title={badge.title}
            onPointerEnter={() => setActive(index)}
            onPointerLeave={() =>
              setActive((current) => (current === index ? null : current))
            }
            animate={{
              x: spread ? (index - middle) * 12 : 0,
              y: lifted ? -4 : 0,
              scale: lifted ? 1.12 : 1,
              rotate: lifted ? (index % 2 ? 4 : -4) : 0,
            }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            style={{ zIndex: lifted ? 10 : undefined }}
            className={cn("nb-avatar", badge.bg)}
          >
            {badge.svg}
          </motion.span>
        );
      })}
    </span>
  );
}
