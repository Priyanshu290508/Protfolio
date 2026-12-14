import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { JOURNEY_MILESTONES, MARQUEE_BADGES } from "@/data/portfolio";
import { ArchitecturalButton } from "@/components/ui/architectural-chrome";
import { cn, useCanHover } from "@/lib/utils";

function FemalePortraitFallback() {
  return (
    <svg
      viewBox="0 0 360 460"
      className="h-full w-full bg-[#ECE7DD]"
      fill="none"
      aria-label="Editorial illustration of Priyanshu, female software developer"
    >
      <rect width="360" height="460" fill="#ECE7DD" />
      <circle cx="180" cy="148" r="76" fill="#231D1A" />
      <path
        d="M84 460c6-72 44-114 96-114s90 42 96 114"
        fill="#111111"
      />
      <ellipse cx="180" cy="164" rx="52" ry="62" fill="#D49A74" />
      <path
        d="M128 156c6-42 30-60 52-60s46 18 52 60c-12-22-32-30-52-30s-40 8-52 30z"
        fill="#231D1A"
      />
      <circle cx="158" cy="166" r="17" stroke="#111111" strokeWidth="2.4" />
      <circle cx="202" cy="166" r="17" stroke="#111111" strokeWidth="2.4" />
      <line
        x1="175"
        y1="166"
        x2="185"
        y2="166"
        stroke="#111111"
        strokeWidth="2.4"
      />
      <circle cx="158" cy="166" r="3" fill="#111111" />
      <circle cx="202" cy="166" r="3" fill="#111111" />
      <path
        d="M167 194c8 8 18 8 26 0"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function JourneySection({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const enableTilt = canHover && !reduce;
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    JOURNEY_MILESTONES[0].id
  );

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 170, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 170, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="journey"
      aria-label="Journey and beyond code"
      className="overflow-x-clip bg-[#F3EEE3] pb-28 pt-16 sm:pb-32 sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="mb-8 font-mono text-xs font-semibold tracking-[0.16em] text-[#5C554C] uppercase">
          05 JOURNEY &amp; BEYOND CODE
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Headline, Interactive 4-Milestone Timeline & CTA */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="text-[clamp(1.75rem,6.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#111111]">
              Hackathons, first principles, and{" "}
              <span className="text-[#D9541E]">building in public.*</span>
            </h2>

            {/* Interactive 4-Item Single-Line Timeline / Milestone List */}
            <div className="mt-8 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
              {JOURNEY_MILESTONES.map((milestone) => {
                const isActive = activeMilestoneId === milestone.id;
                return (
                  <div
                    key={milestone.id}
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() =>
                      canHover && setActiveMilestoneId(milestone.id)
                    }
                    onClick={() => setActiveMilestoneId(milestone.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveMilestoneId(milestone.id);
                      }
                    }}
                    className={cn(
                      "group relative flex min-h-[48px] cursor-pointer items-center py-3.5 pl-4 pr-2 transition-colors duration-200 sm:py-4 sm:pl-5",
                      isActive
                        ? "bg-[#FAF7F2]/85"
                        : "hover:bg-[#FAF7F2]/45"
                    )}
                  >
                    {/* Subtle Burnt Orange left accent bar */}
                    {isActive && (
                      <motion.span
                        layoutId="journey-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute bottom-2.5 left-0 top-2.5 w-[3px] rounded-full bg-[#D9541E]"
                      />
                    )}

                    <div
                      className={cn(
                        "flex min-w-0 flex-1 flex-col gap-1 transition-transform duration-200 sm:flex-row sm:items-center sm:gap-4",
                        isActive
                          ? "translate-x-1.5"
                          : "group-hover:translate-x-1.5"
                      )}
                    >
                      <span
                        className={cn(
                          "w-fit shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors sm:min-w-[88px] sm:text-center",
                          isActive
                            ? "border-[#D9541E]/35 bg-[#D9541E]/10 text-[#D9541E]"
                            : "border-[#111111]/10 bg-[#FAF7F2] text-[#5C554C]"
                        )}
                      >
                        {milestone.period}
                      </span>

                      <div className="min-w-0 flex-1 text-sm leading-snug">
                        <span className="font-semibold text-[#111111]">
                          {milestone.title}
                        </span>
                        <span className="text-[#5C554C]">
                          {" "}
                          — {milestone.description}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <ArchitecturalButton
                href="#contact"
                variant="light"
                arrow="right"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("contact");
                }}
              >
                Let’s build together
              </ArchitecturalButton>
            </div>
          </motion.div>

          {/* Right Column: Tall Portrait Framed by 4 Interactive Curved Corner Brackets */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-6 lg:justify-end"
          >
            <div
              onMouseEnter={() => canHover && setHovered(true)}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="relative mx-auto w-full max-w-[320px] px-4 py-3 sm:max-w-[380px] sm:p-4 lg:mx-0 lg:max-w-[440px]"
            >
              {/* 4 Thin Outer Curved Corner Brackets */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute left-1 top-0 h-6 w-6 rounded-tl-3xl border-l-[1.5px] border-t-[1.5px] transition-all duration-300 sm:left-0 sm:h-7 sm:w-7",
                  hovered
                    ? "-translate-x-1 -translate-y-1 border-[#D9541E] sm:-translate-x-1.5 sm:-translate-y-1.5"
                    : "border-[#111111]/45"
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute right-1 top-0 h-6 w-6 rounded-tr-3xl border-r-[1.5px] border-t-[1.5px] transition-all duration-300 sm:right-0 sm:h-7 sm:w-7",
                  hovered
                    ? "translate-x-1 -translate-y-1 border-[#D9541E] sm:translate-x-1.5 sm:-translate-y-1.5"
                    : "border-[#111111]/45"
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute bottom-0 left-1 h-6 w-6 rounded-bl-3xl border-b-[1.5px] border-l-[1.5px] transition-all duration-300 sm:left-0 sm:h-7 sm:w-7",
                  hovered
                    ? "-translate-x-1 translate-y-1 border-[#D9541E] sm:-translate-x-1.5 sm:translate-y-1.5"
                    : "border-[#111111]/45"
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute bottom-0 right-1 h-6 w-6 rounded-br-3xl border-b-[1.5px] border-r-[1.5px] transition-all duration-300 sm:right-0 sm:h-7 sm:w-7",
                  hovered
                    ? "translate-x-1 translate-y-1 border-[#D9541E] sm:translate-x-1.5 sm:translate-y-1.5"
                    : "border-[#111111]/45"
                )}
              />

              {/* Portrait Card with 3D Tilt + Bottom-Left Floating Availability Pill */}
              <motion.div
                style={
                  !enableTilt
                    ? undefined
                    : { rotateX, rotateY, transformPerspective: 950 }
                }
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] border border-[#111111]/10 bg-[radial-gradient(circle_at_50%_32%,#FAF7F2_0%,#ECE7DD_72%,#E2DACE_100%)] shadow-[0_20px_50px_rgba(17,17,17,0.1)]"
              >
                {!imgFailed ? (
                  <img
                    src="/girl-portrait.png"
                    alt="Portrait of Priyanshu, B.Tech CSE undergraduate at Haldia Institute of Technology"
                    onError={() => setImgFailed(true)}
                    draggable={false}
                    className="h-full w-full origin-bottom object-contain object-bottom pt-6 transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <FemalePortraitFallback />
                )}

                {/* Minimal Floating Dark Status Pill Inside Frame */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-start sm:bottom-4 sm:left-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#F3EEE3]/15 bg-[#111111]/85 px-3.5 py-1.5 font-mono text-[10.5px] font-medium text-[#F3EEE3] shadow-lg backdrop-blur-md sm:text-[11px]">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5A9A4E] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5A9A4E]" />
                    </span>
                    <span className="truncate">
                      B.Tech CSE · India · Open to Internships
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Infinite Horizontal Marquee Strip */}
        <div className="mt-20 border-t border-[#111111]/8 pt-12">
          <div className="mb-7 text-center font-mono text-[11px] font-semibold tracking-[0.18em] text-[#5C554C] uppercase">
            COMMUNITIES, HACKATHONS &amp; STACK
          </div>

          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="animate-arch-marquee flex w-max items-center gap-10 py-2 sm:gap-14">
              {[...MARQUEE_BADGES, ...MARQUEE_BADGES].map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[#5C554C] transition-colors hover:text-[#111111] sm:text-base"
                >
                  <span className="h-2 w-2 rounded-[2px] bg-[#111111]/30" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
