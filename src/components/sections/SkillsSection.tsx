import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Binary,
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Layout,
  MessageSquare,
  Server,
  ShieldCheck,
  Sparkles,
  Webhook,
} from "lucide-react";
import {
  CAPABILITIES,
  SKILL_LIST,
  type CapabilityItem,
  type SkillItem,
} from "@/data/portfolio";
import { cn, useCanHover } from "@/lib/utils";

const SKILL_ICONS: Record<
  SkillItem["iconKey"],
  React.ComponentType<{ className?: string }>
> = {
  react: Layers,
  ts: Braces,
  fastapi: Server,
  db: Database,
  java: Code2,
  webhook: Webhook,
  whatsapp: MessageSquare,
  gemini: Sparkles,
  git: GitBranch,
  ui: Layout,
  coa: Cpu,
  ctf: ShieldCheck,
};

const CAPABILITY_ICONS: Record<
  CapabilityItem["visualType"],
  React.ComponentType<{ className?: string }>
> = {
  web: Layers,
  ai: Sparkles,
  cs: Binary,
};

function CapabilityVisual({
  type,
  highlighted,
}: {
  type: CapabilityItem["visualType"];
  highlighted: boolean;
}) {
  if (type === "web") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#EEF2EA] p-4 text-[#111111]">
        <div className="flex items-center justify-between font-mono text-[9px] text-[#5C554C]">
          <span>UI + API</span>
          <span
            className={cn(
              "h-2 w-2 rounded-full transition-colors",
              highlighted ? "bg-[#D9541E]" : "bg-[#5A9A4E]"
            )}
          />
        </div>
        <div className="rounded-xl border border-[#111111]/10 bg-white p-3 shadow-xs">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xl font-bold tabular-nums">200 OK</span>
            <span className="font-mono text-[9px] text-[#5A9A4E]">99.4%</span>
          </div>
          <div className="mt-2.5 flex items-end gap-1">
            {[42, 68, 54, 82, 74, 96].map((h, i) => (
              <span
                key={i}
                style={{ height: `${Math.round(h * 0.24)}px` }}
                className={cn(
                  "w-full rounded-xs transition-colors",
                  i === 5 || highlighted ? "bg-[#D9541E]" : "bg-[#111111]/18"
                )}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-[#5C554C]">
          <span>React · FastAPI</span>
          <span>Live</span>
        </div>
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#111111] p-4 text-[#F3EEE3]">
        <div className="flex items-center justify-between font-mono text-[9px] text-[#9C968D]">
          <span>GEMINI + CLOUD</span>
          <span className="h-2 w-2 rounded-full bg-[#D9541E]" />
        </div>
        <div className="space-y-2">
          <div className="h-6 w-4/5 rounded-lg border border-white/10 bg-[#1B1B1B] px-2.5 font-mono text-[9px] leading-6 text-[#F3EEE3]/85">
            /webhook
          </div>
          <motion.div
            animate={{ x: highlighted ? 3 : 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="ml-auto h-6 w-5/6 rounded-lg border border-[#D9541E]/50 bg-[#D9541E]/20 px-2.5 font-mono text-[9px] leading-6 text-white"
          >
            → Gemini AI
          </motion.div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-[#9C968D]">
          <span>24/7 Flows</span>
          <span className="text-[#77d98e]">Active</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#191919] p-4 text-[#F3EEE3]">
      <div className="flex items-center justify-between font-mono text-[9px] text-[#9C968D]">
        <span>DSA TREE</span>
        <span className="text-[#D9541E]">O(log N)</span>
      </div>
      <div className="relative flex flex-1 items-center justify-center py-1">
        <svg viewBox="0 0 140 80" className="h-20 w-full" fill="none">
          <path
            d="M70 12 L34 40 M70 12 L106 40 M34 40 L18 66 M34 40 L50 66 M106 40 L90 66 M106 40 L122 66"
            stroke={highlighted ? "#D9541E" : "rgba(243,238,227,0.35)"}
            strokeWidth="1.4"
          />
          {[
            [70, 12],
            [34, 40],
            [106, 40],
            [18, 66],
            [50, 66],
            [90, 66],
            [122, 66],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="4.5"
              fill={idx === 0 || highlighted ? "#D9541E" : "#111111"}
              stroke="#F3EEE3"
              strokeWidth="1.2"
            />
          ))}
        </svg>
      </div>
      <div className="flex items-center justify-between font-mono text-[9px] text-[#9C968D]">
        <span>Java · C · COA</span>
        <span>CTFs</span>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const [hoveredCapabilityId, setHoveredCapabilityId] = useState<string | null>(
    null
  );
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);

  return (
    <section
      id="skills"
      aria-label="Skills and capabilities"
      className="overflow-x-clip bg-[#F3EEE3] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-12"
        >
          <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[#5C554C] uppercase">
            04 SKILLS
          </div>
          <h2 className="mt-3 text-[clamp(1.75rem,6.5vw,3rem)] font-semibold tracking-[-0.03em] text-[#111111]">
            One developer, the full stack
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: 3 Visual-First Capability Cards with Mini Graphics & Tech Chips */}
          <div className="space-y-4 lg:col-span-7">
            {CAPABILITIES.map((cap, idx) => {
              const isHighlighted = hoveredCapabilityId === cap.id;
              const CapIcon = CAPABILITY_ICONS[cap.visualType];

              return (
                <motion.article
                  key={cap.id}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: reduce ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => canHover && setHoveredCapabilityId(cap.id)}
                  onMouseLeave={() => canHover && setHoveredCapabilityId(null)}
                  onClick={() =>
                    setHoveredCapabilityId((prev) =>
                      prev === cap.id ? null : cap.id
                    )
                  }
                  className={cn(
                    "grid cursor-pointer grid-cols-1 gap-4 rounded-[20px] border bg-[#FAF7F2] p-4 transition-all duration-200 sm:grid-cols-12 sm:items-center sm:gap-5 sm:rounded-[24px] sm:p-5",
                    isHighlighted
                      ? "-translate-y-0.5 border-[#D9541E]/65 shadow-[0_18px_42px_rgba(217,84,30,0.14)]"
                      : "border-[#111111]/10 shadow-[0_6px_22px_rgba(17,17,17,0.03)]"
                  )}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#111111]/10 sm:col-span-5 sm:aspect-[4/3]">
                    <CapabilityVisual
                      type={cap.visualType}
                      highlighted={isHighlighted}
                    />
                  </div>

                  <div className="px-1 py-1 sm:col-span-7 sm:px-2">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-wider text-[#D9541E] uppercase">
                      <CapIcon className="h-3.5 w-3.5" />
                      <span>0{idx + 1}</span>
                    </div>

                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl">
                      {cap.title}
                    </h3>

                    {/* Scannable Tech-Logo Chips */}
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {cap.techChips.map((chip) => (
                        <span
                          key={chip}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                            isHighlighted
                              ? "border-[#D9541E]/35 bg-white text-[#111111]"
                              : "border-[#111111]/10 bg-[#F3EEE3]/80 text-[#5C554C]"
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              isHighlighted ? "bg-[#D9541E]" : "bg-[#111111]/35"
                            )}
                          />
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right Column: Compact Visual Stack Pills with Icons */}
          <div className="lg:sticky lg:top-20 lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] border border-[#111111]/10 bg-[#FAF7F2] shadow-[0_8px_28px_rgba(17,17,17,0.03)] sm:rounded-[24px]">
              <div className="flex items-center justify-between border-b border-[#111111]/10 px-4 py-3.5 font-mono text-[11px] font-semibold tracking-wider text-[#5C554C] uppercase sm:px-5">
                <span>STACK TOOLBOX</span>
                <span>{SKILL_LIST.length} TOOLS</span>
              </div>

              <div className="flex flex-wrap gap-2 p-4 sm:gap-2.5 sm:p-5">
                {SKILL_LIST.map((skill) => {
                  const isLinked =
                    hoveredCapabilityId === skill.capabilityId ||
                    hoveredSkillName === skill.name;
                  const SkillIcon = SKILL_ICONS[skill.iconKey];

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => {
                        if (!canHover) return;
                        setHoveredSkillName(skill.name);
                        setHoveredCapabilityId(skill.capabilityId);
                      }}
                      onMouseLeave={() => {
                        if (!canHover) return;
                        setHoveredSkillName(null);
                        setHoveredCapabilityId(null);
                      }}
                      onClick={() => {
                        setHoveredSkillName((prev) =>
                          prev === skill.name ? null : skill.name
                        );
                        setHoveredCapabilityId((prev) =>
                          prev === skill.capabilityId &&
                          hoveredSkillName === skill.name
                            ? null
                            : skill.capabilityId
                        );
                      }}
                      className={cn(
                        "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-150 sm:text-[13px]",
                        isLinked
                          ? "border-[#D9541E]/60 bg-[#111111] text-[#F3EEE3] shadow-[0_8px_20px_rgba(217,84,30,0.16)]"
                          : "border-[#111111]/10 bg-white text-[#5C554C] hover:border-[#111111]/25 hover:text-[#111111]"
                      )}
                    >
                      <SkillIcon
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 transition-colors",
                          isLinked ? "text-[#D9541E]" : "text-[#5C554C]/75"
                        )}
                      />
                      <span>{skill.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
