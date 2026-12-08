import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CAPABILITIES, SKILL_LIST, type CapabilityItem } from "@/data/portfolio";
import { cn, useCanHover } from "@/lib/utils";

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
          <span>UI + REST</span>
          <span
            className={cn(
              "h-2 w-2 rounded-full transition-colors",
              highlighted ? "bg-[#D9541E]" : "bg-[#5A9A4E]"
            )}
          />
        </div>
        <div className="rounded-xl border border-[#111111]/10 bg-white p-3 shadow-xs">
          <div className="font-mono text-[9px] text-[#5C554C]">
            FASTAPI • SUPABASE
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-xl font-bold tabular-nums">99.4%</span>
            <span className="font-mono text-[9px] text-[#5A9A4E]">200 OK</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F3EEE3]">
            <motion.div
              animate={{ width: highlighted ? "92%" : "72%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-[#D9541E]"
            />
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-[#5C554C]">
          <span>React + Tailwind</span>
          <span>Deployed</span>
        </div>
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#111111] p-4 text-[#F3EEE3]">
        <div className="flex items-center justify-between font-mono text-[9px] text-[#9C968D]">
          <span>GEMINI + META API</span>
          <span className="rounded bg-[#D9541E] px-1.5 py-0.5 text-[8px] text-white">
            LIVE
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="rounded-lg border border-white/10 bg-[#1B1B1B] px-2.5 py-1.5 font-mono text-[9.5px] text-[#F3EEE3]/90">
            POST /webhook/whatsapp
          </div>
          <motion.div
            animate={{ x: highlighted ? 3 : 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="rounded-lg border border-[#D9541E]/50 bg-[#D9541E]/18 px-2.5 py-1.5 font-mono text-[9.5px] text-white"
          >
            → Gemini Reply + Alert
          </motion.div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-[#9C968D]">
          <span>Auto-Broadcasts</span>
          <span className="text-[#77d98e]">Active</span>
        </div>
      </div>
    );
  }

  // Core CS & Problem Solving
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#191919] p-4 text-[#F3EEE3]">
      <div className="flex items-center justify-between font-mono text-[9px] text-[#9C968D]">
        <span>CORE CS // DSA</span>
        <span className="text-[#D9541E]">JAVA / C</span>
      </div>
      <div className="relative flex flex-1 items-center justify-center py-2">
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
        <span>Striver A2Z • CTFs</span>
        <span>COA</span>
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
          {/* Left Column: 3 Interactive Visual Capability Cards */}
          <div className="space-y-5 lg:col-span-7">
            {CAPABILITIES.map((cap, idx) => {
              const isHighlighted = hoveredCapabilityId === cap.id;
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
                    "grid grid-cols-1 gap-4 rounded-[20px] border bg-[#FAF7F2] p-4 transition-all duration-200 sm:grid-cols-12 sm:items-center sm:gap-5 sm:rounded-[24px] sm:p-5",
                    isHighlighted
                      ? "-translate-y-0.5 border-[#D9541E]/65 shadow-[0_18px_42px_rgba(217,84,30,0.14)]"
                      : "border-[#111111]/10 shadow-[0_6px_22px_rgba(17,17,17,0.03)]"
                  )}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#111111]/10 sm:col-span-5 sm:aspect-square">
                    <CapabilityVisual
                      type={cap.visualType}
                      highlighted={isHighlighted}
                    />
                  </div>

                  <div className="px-1 py-1 sm:col-span-7 sm:px-2">
                    <div className="font-mono text-[10.5px] font-semibold tracking-wider text-[#D9541E] uppercase">
                      0{idx + 1} // CAPABILITY
                    </div>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl">
                      {cap.title}
                    </h3>
                    <div className="mt-1 text-xs font-medium text-[#111111]/75">
                      {cap.subtitle}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C554C]">
                      {cap.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right Column: Sticky only on Desktop (lg+) so mobile never overlaps */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] border border-[#111111]/10 bg-[#FAF7F2] shadow-[0_8px_28px_rgba(17,17,17,0.03)] sm:rounded-[24px]">
              <div className="flex items-center justify-between border-b border-[#111111]/10 px-4 py-3.5 font-mono text-[11px] font-semibold tracking-wider text-[#5C554C] uppercase sm:px-5">
                <span>TECHNICAL STACK</span>
                <span>{SKILL_LIST.length} ITEMS</span>
              </div>

              <ul className="divide-y divide-[#111111]/8">
                {SKILL_LIST.map((skill) => {
                  const isLinked =
                    hoveredCapabilityId === skill.capabilityId ||
                    hoveredSkillName === skill.name;

                  return (
                    <li key={skill.name}>
                      <button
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
                          "flex min-h-[48px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm font-medium transition-colors duration-150 sm:px-5 sm:py-3.5",
                          isLinked
                            ? "bg-[#F3EEE3] text-[#111111]"
                            : "text-[#5C554C] hover:text-[#111111]"
                        )}
                      >
                        <span
                          className={cn(
                            "transition-transform duration-150",
                            isLinked && "translate-x-1 font-semibold"
                          )}
                        >
                          {skill.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-2 w-2 rounded-full transition-all duration-200",
                            isLinked
                              ? "scale-100 bg-[#D9541E]"
                              : "scale-75 bg-[#111111]/12"
                          )}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
