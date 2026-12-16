import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Eye,
  GitBranch,
  MessageSquareCode,
  PackageCheck,
  ShieldAlert,
  ShoppingBag,
  X,
} from "lucide-react";
import { PORTFOLIO_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ArchitecturalButton } from "@/components/ui/architectural-chrome";
import { cn, useCanHover } from "@/lib/utils";
import { AVAILABLE_LOGOS } from "virtual:project-logos";

/* ---------------------------------------------------------------------------------------------------------------
 * Production Project Logo Renderer (`/logos/<stem>.png|.svg|.webp` + Sleek Lucide Squircle Fallback)
 * ------------------------------------------------------------------------------------------------------------- */

const PROJECT_LOGO_META: Record<
  string,
  {
    stem: string;
    label: string;
    Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }
> = {
  "sih-surveillance": {
    stem: "sih",
    label: "Smart India Hackathon AI Surveillance logo",
    Icon: ShieldAlert,
  },
  schemeflow: {
    stem: "schemeflow",
    label: "SchemeFlow logo",
    Icon: GitBranch,
  },
  balancebook: {
    stem: "balancebook",
    label: "BalanceBook logo",
    Icon: BookOpen,
  },
  chirpdesk: {
    stem: "chirpdesk",
    label: "Chirpdesk logo",
    Icon: MessageSquareCode,
  },
  "retail-po": {
    stem: "inventory",
    label: "Retail Inventory & PO Engine logo",
    Icon: PackageCheck,
  },
  "mega-store": {
    stem: "megastore",
    label: "MEGA STORE logo",
    Icon: ShoppingBag,
  },
};

function ProjectLogo({
  projectId,
  size = "md",
  interactive = false,
  className,
}: {
  projectId: string;
  size?: "sm" | "md";
  interactive?: boolean;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [projectId]);

  const meta = PROJECT_LOGO_META[projectId] ?? {
    stem: projectId,
    label: "Project logo",
    Icon: ShieldAlert,
  };

  const candidates = [
    `/logos/${meta.stem}.png`,
    `/logos/${meta.stem}.svg`,
    `/logos/${meta.stem}.webp`,
    `/logos/${meta.stem}.png.png`,
  ];
  const resolvedSrc = candidates.find((p) => AVAILABLE_LOGOS.has(p)) ?? null;
  const FallbackIcon = meta.Icon;
  const isSmall = size === "sm";

  if (resolvedSrc && !imgFailed) {
    return (
      <span
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden border border-[#111111]/10 bg-white transition-all duration-200",
          isSmall
            ? "h-[18px] w-[18px] rounded-[5px] p-[1.5px]"
            : "h-11 w-11 rounded-xl p-1.5 shadow-xs",
          interactive &&
            "group-hover/card:scale-105 group-hover/card:border-[#D9541E]/55 group-hover/card:shadow-[0_6px_18px_rgba(217,84,30,0.16)]",
          className
        )}
      >
        <img
          src={resolvedSrc}
          alt={meta.label}
          onError={() => setImgFailed(true)}
          className="size-full object-contain"
        />
      </span>
    );
  }

  if (isSmall) {
    return (
      <FallbackIcon
        strokeWidth={1.75}
        className={cn("h-3.5 w-3.5 shrink-0 text-[#D9541E]", className)}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#111111]/15 bg-[#111111] text-[#F3EEE3] shadow-xs transition-all duration-200",
        interactive &&
          "group-hover/card:scale-105 group-hover/card:border-[#D9541E]/60 group-hover/card:shadow-[0_6px_18px_rgba(217,84,30,0.18)]",
        className
      )}
    >
      <FallbackIcon
        strokeWidth={1.75}
        className={cn(
          "h-5 w-5 transition-colors duration-200",
          interactive && "group-hover/card:text-[#D9541E]"
        )}
      />
    </span>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Bespoke Interactive Project UI Mockups (100% Priyanshu's Real Projects)
 * ------------------------------------------------------------------------------------------------------------- */

function ProjectUiPreview({ projectId }: { projectId: string }) {
  if (projectId === "sih-surveillance") {
    return (
      <div className="flex h-full flex-col justify-between bg-[#FAF7F2] p-4 text-[#111111] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/10 pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <ProjectLogo projectId="sih-surveillance" size="sm" />
            <span className="truncate font-mono text-[11px] font-semibold">
              github.com/MNGLM01/sih-surveillance
            </span>
          </div>
          <span className="shrink-0 rounded-md bg-[#D9541E]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#D9541E]">
            SIH26187
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          <div className="text-sm font-bold tracking-tight">
            Automated Border Monitoring &amp; Risk Scoring
          </div>
          <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
            {[
              { name: "Perimeter Feed", sub: "Active Scan" },
              { name: "Risk Engine", sub: "Explainable AI" },
              { name: "Alert Pipeline", sub: "Real-Time CV" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-[#111111]/10 bg-white p-2.5 shadow-2xs"
              >
                <div className="text-[11px] font-semibold text-[#111111]">
                  {item.name}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#D9541E]">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#111111]/8 bg-white px-3.5 py-2.5 text-xs">
          <span className="font-mono text-[11px] text-[#5C554C]">
            Detection • Risk Score • Triage
          </span>
          <span className="rounded-lg bg-[#111111] px-2.5 py-1 text-[10px] font-semibold text-[#F3EEE3]">
            Border Surveillance Ready
          </span>
        </div>
      </div>
    );
  }

  if (projectId === "schemeflow") {
    return (
      <div className="flex h-full flex-col justify-between bg-[#FAF7F2] p-4 text-[#111111] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/10 pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <ProjectLogo projectId="schemeflow" size="sm" />
            <span className="truncate font-mono text-[11px] font-semibold">
              schemeflow-frontend.onrender.com
            </span>
          </div>
          <span className="shrink-0 rounded-md bg-[#D9541E]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#D9541E]">
            LIVE
          </span>
        </div>

        <div className="my-4 space-y-2.5">
          <div className="text-sm font-bold tracking-tight">
            Government Scheme Discovery &amp; Eligibility Flow
          </div>
          <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
            {[
              { name: "Student Aid", pct: "96% match" },
              { name: "MSME Grant", pct: "88% match" },
              { name: "Agri Tech", pct: "82% match" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-[#111111]/10 bg-white p-2.5 shadow-2xs"
              >
                <div className="text-[11px] font-semibold text-[#111111]">
                  {item.name}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#D9541E]">
                  {item.pct}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#111111]/8 bg-white px-3.5 py-2.5 text-xs">
          <span className="font-mono text-[11px] text-[#5C554C]">
            Filter: Age • State • Category
          </span>
          <span className="rounded-lg bg-[#111111] px-2.5 py-1 text-[10px] font-semibold text-[#F3EEE3]">
            32 Schemes Ready
          </span>
        </div>
      </div>
    );
  }

  if (projectId === "balancebook") {
    return (
      <div className="flex h-full flex-col justify-between bg-[#FFFFFF] p-4 text-[#111111] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/10 pb-3">
          <div className="flex min-w-0 items-center gap-2">
            <ProjectLogo projectId="balancebook" size="sm" />
            <span className="truncate font-mono text-[11px] font-semibold text-[#111111]">
              BalanceBook // Daily Ledger
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5A9A4E]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#5A9A4E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5A9A4E]" />
            VERCEL LIVE
          </span>
        </div>

        <div className="my-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl bg-[#111111] p-3.5 text-[#F3EEE3] sm:col-span-2">
            <div className="font-mono text-[10px] text-[#9C968D]">
              CLOSING BALANCE
            </div>
            <div className="mt-1 text-xl font-bold tabular-nums">
              ₹1,24,850.00
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-3/4 rounded-full bg-[#5A9A4E]" />
            </div>
          </div>
          <div className="flex flex-row items-center justify-between rounded-xl border border-[#111111]/10 bg-[#FAF7F2] p-3 sm:flex-col sm:items-start">
            <div className="font-mono text-[10px] text-[#5C554C]">ENTRIES</div>
            <div className="text-lg font-bold tabular-nums">148</div>
            <div className="font-mono text-[10px] text-[#5A9A4E]">Reconciled</div>
          </div>
        </div>

        <div className="space-y-1.5 font-mono text-[11px]">
          <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F3EEE3]/70 px-3 py-1.5">
            <span className="truncate">Client Milestone #04</span>
            <span className="shrink-0 font-semibold text-[#5A9A4E]">+₹24,000</span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F3EEE3]/45 px-3 py-1.5">
            <span className="truncate">Cloud Hosting &amp; DNS</span>
            <span className="shrink-0 font-semibold text-[#D9541E]">-₹1,450</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "chirpdesk") {
    return (
      <div className="flex h-full flex-col justify-between bg-[#141414] p-4 text-[#F3EEE3] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
            <ProjectLogo projectId="chirpdesk" size="sm" />
            <span className="truncate">Chirpdesk // WhatsApp Cloud + Gemini</span>
          </div>
          <span className="shrink-0 rounded bg-[#D9541E] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
            FASTAPI + SUPABASE
          </span>
        </div>

        <div className="my-4 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
          <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#1D1D1D] p-2.5 sm:col-span-2">
            <div className="font-mono text-[9px] text-[#9C968D]">LIVE INBOX</div>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-1">
              {["Aarav S.", "Meera K.", "Rohan P."].map((name, i) => (
                <div
                  key={name}
                  className={cn(
                    "truncate rounded-lg px-2 py-1.5 text-[10px]",
                    i === 0
                      ? "border border-[#D9541E]/50 bg-[#D9541E]/15 text-white"
                      : "bg-white/5 text-[#9C968D]"
                  )}
                >
                  {name}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1D1D1D] p-3 sm:col-span-3">
            <div className="space-y-2 text-[10.5px]">
              <div className="w-4/5 rounded-lg bg-white/10 px-2.5 py-1.5 text-[#F3EEE3]">
                Can I get today’s wholesale rate sheet?
              </div>
              <div className="ml-auto w-5/6 rounded-lg bg-[#D9541E] px-2.5 py-1.5 text-white">
                Gemini AI: Sent updated Q4 rates + alert subscription!
              </div>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2 font-mono text-[9px] text-[#9C968D]">
              <span>Broadcast Queue: Ready</span>
              <span className="text-[#77d98e]">Webhook 200 OK</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#9C968D]">
          <span>Rate Alerts • Auto-Replies • Broadcasts</span>
          <span className="text-[#F3EEE3]">24/7 Pipeline</span>
        </div>
      </div>
    );
  }

  // MEGA STORE
  return (
    <div className="flex h-full flex-col justify-between bg-[#F3EEE3] p-4 text-[#111111] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/10 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <ProjectLogo projectId="mega-store" size="sm" />
          <span className="truncate font-mono text-[11px] font-semibold">
            megastore-flame.vercel.app
          </span>
        </div>
        <span className="shrink-0 rounded-md bg-[#D9541E]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#D9541E]">
          LIVE
        </span>
      </div>

      <div className="my-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#111111] font-mono text-[10px] font-bold text-[#F3EEE3]">
              MS
            </span>
            <span className="text-sm font-bold tracking-[0.06em] uppercase">
              MEGA STORE
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold text-[#D9541E]">
            COLLECTION 26
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
          {[
            { name: "Featured Drop", tag: "Curated" },
            { name: "New Arrivals", tag: "24 Items" },
            { name: "Quick Cart", tag: "Instant UI" },
          ].map((item, idx) => (
            <div
              key={item.name}
              className={cn(
                "rounded-xl border p-2.5 shadow-2xs",
                idx === 0
                  ? "border-[#D9541E]/35 bg-[#FFFFFF]"
                  : "border-[#111111]/10 bg-[#FAF7F2]"
              )}
            >
              <div className="text-[11px] font-semibold text-[#111111]">
                {item.name}
              </div>
              <div className="mt-1 font-mono text-[10px] text-[#D9541E]">
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#111111]/10 bg-[#FAF7F2] px-3.5 py-2.5 text-xs">
        <span className="font-mono text-[10.5px] text-[#5C554C]">
          Browse Catalog • Responsive Storefront
        </span>
        <span className="rounded-lg bg-[#111111] px-2.5 py-1 text-[10px] font-semibold text-[#F3EEE3]">
          Shop Live →
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Bento Project Row with 3D Cursor Tilt Mockup Container
 * ------------------------------------------------------------------------------------------------------------- */

function ProjectBentoRow({
  project,
  index,
  isFocused,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  isFocused?: boolean;
  onInspect: (project: ProjectItem) => void;
}) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const enableTilt = canHover && !reduce;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 24 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handleFrameMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleFrameLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const externalHref = project.liveUrl ?? project.githubUrl;

  const renderActions = () => (
    <div className="flex flex-wrap items-center gap-3">
      {externalHref ? (
        <ArchitecturalButton
          href={externalHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="light"
          arrow="up-right"
        >
          {project.actionLabel}
        </ArchitecturalButton>
      ) : (
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="group inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-[#111111]/12 bg-[#FFFFFF] p-1.5 pl-4 text-sm font-semibold tracking-tight text-[#111111] shadow-[0_4px_14px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/50"
        >
          <span>{project.actionLabel}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#111111]/8 bg-[#F3EEE3] group-hover:bg-[#D9541E]/15">
            <Eye className="h-3.5 w-3.5 text-[#111111]" />
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={() => onInspect(project)}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-[11px] font-medium text-[#5C554C] transition-colors hover:text-[#D9541E]"
      >
        <Eye className="h-3.5 w-3.5" />
        <span>Inspect UI</span>
      </button>
    </div>
  );

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: reduce ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group/card grid grid-cols-1 gap-6 rounded-[20px] border bg-[#FAF7F2] p-4 shadow-[0_8px_30px_rgba(17,17,17,0.03)] transition-all duration-300 sm:rounded-[24px] sm:p-8 lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:p-10",
        isFocused
          ? "border-[#D9541E] ring-2 ring-[#D9541E]/25 shadow-[0_18px_46px_rgba(217,84,30,0.16)]"
          : "border-[#111111]/10"
      )}
    >
      {/* Left Column: Tags, Logo Badge + Title, Summary, Year, Desktop Action CTA */}
      <div className="flex flex-col justify-between lg:col-span-4">
        <div>
          {/* Mobile & Tablet Top Summary Bar (< lg) */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/8 pb-2.5 lg:hidden">
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#5C554C] uppercase">
              ENTRY // {project.number}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/12 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#111111]">
              <span className="text-[#D9541E]">{project.metric}</span>
              <span className="text-[#5C554C]/70">· {project.metricCaption}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#111111]/10 bg-[#F3EEE3] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#5C554C] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-3">
            <ProjectLogo
              projectId={project.id}
              size="md"
              interactive
              className="mt-1"
            />
            <h3 className="min-w-0 flex-1 text-xl font-semibold leading-[1.2] tracking-tight text-[#111111] sm:text-[1.65rem]">
              {project.title}
            </h3>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#5C554C]">
            {project.summary}
          </p>

          <div className="mt-3.5 font-mono text-[11px] font-medium tracking-wider text-[#5C554C]/80 uppercase">
            {project.year}
          </div>
        </div>

        <div className="mt-7 hidden lg:block">{renderActions()}</div>
      </div>

      {/* Middle Column (Desktop Bento Metric) */}
      <div className="hidden flex-col justify-between border-x border-[#111111]/8 px-7 py-0 lg:col-span-3 lg:flex">
        <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#5C554C]/70 uppercase">
          ENTRY // {project.number}
        </div>
        <div>
          <div className="text-5xl font-semibold tracking-[-0.04em] text-[#111111]">
            {project.metric}
          </div>
          <p className="mt-2 text-sm font-medium text-[#5C554C]">
            {project.metricCaption}
          </p>
        </div>
        <div className="font-mono text-[10px] text-[#5C554C]/70">
          CLICK PREVIEW TO EXPAND
        </div>
      </div>

      {/* Right Column: Interactive Preview Container */}
      <div className="lg:col-span-5">
        <motion.button
          type="button"
          onClick={() => onInspect(project)}
          onMouseMove={handleFrameMove}
          onMouseLeave={handleFrameLeave}
          style={
            !enableTilt
              ? undefined
              : { rotateX, rotateY, transformPerspective: 950 }
          }
          className="group relative block h-full min-h-[220px] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#111111]/12 bg-white text-left shadow-[0_12px_28px_rgba(17,17,17,0.06)] transition-all duration-300 hover:border-[#D9541E]/55 hover:shadow-[0_20px_44px_rgba(217,84,30,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E] sm:min-h-[250px]"
        >
          <div className="h-full transition-transform duration-300 group-hover:scale-[1.02]">
            <ProjectUiPreview projectId={project.id} />
          </div>

          <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#111111]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-[#F3EEE3] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
            <Eye className="h-3 w-3 text-[#D9541E]" />
            Inspect
          </span>
        </motion.button>
      </div>

      {/* Mobile & Tablet Bottom Action Row (< lg) */}
      <div className="border-t border-[#111111]/8 pt-4 lg:hidden">
        {renderActions()}
      </div>
    </motion.article>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Interactive Project Inspection Lightbox Modal
 * ------------------------------------------------------------------------------------------------------------- */

function ProjectLightboxModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} interactive preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#111111]/65 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-[20px] border border-[#111111]/15 bg-[#FAF7F2] p-4 shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:rounded-[24px] sm:p-8"
          >
            <div className="sticky top-0 z-20 -mx-4 -mt-4 mb-4 flex items-start justify-between gap-4 border-b border-[#111111]/10 bg-[#FAF7F2]/95 px-4 pb-3 pt-4 backdrop-blur-sm sm:static sm:mx-0 sm:mt-0 sm:mb-0 sm:bg-transparent sm:px-0 sm:pb-4 sm:pt-0 sm:backdrop-blur-none">
              <div className="flex min-w-0 items-start gap-3.5">
                <ProjectLogo projectId={project.id} size="md" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#D9541E]">
                    <span>PROJECT {project.number}</span>
                    <span className="text-[#5C554C]/40">/</span>
                    <span className="text-[#5C554C]">{project.year}</span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold leading-[1.2] tracking-tight text-[#111111] sm:text-2xl">
                    {project.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview modal"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#111111]/12 bg-white text-[#111111] transition-colors hover:border-[#D9541E] hover:text-[#D9541E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#111111]/12 shadow-sm">
              <ProjectUiPreview projectId={project.id} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <p className="text-sm leading-relaxed text-[#5C554C]">
                  {project.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#111111]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9541E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#111111]/10 bg-[#F3EEE3]/75 p-4 sm:col-span-5">
                <div>
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-[#5C554C] uppercase">
                    KEY HIGHLIGHT
                  </div>
                  <div className="mt-1 text-2xl font-bold text-[#111111]">
                    {project.metric}
                  </div>
                  <div className="text-xs text-[#5C554C]">
                    {project.metricCaption}
                  </div>
                </div>

                {(project.liveUrl || project.githubUrl) && (
                  <a
                    href={project.liveUrl ?? project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 py-2.5 text-xs font-semibold text-[#F3EEE3] transition-colors hover:bg-[#D9541E]"
                  >
                    <span>
                      {project.liveUrl ? "Open Live Site" : "Open GitHub Repo"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Section 3: ProjectsSection (`#projects`)
 * ------------------------------------------------------------------------------------------------------------- */

export function ProjectsSection({
  inspectedProject,
  focusedProjectId,
  onInspectProject,
}: {
  inspectedProject: ProjectItem | null;
  focusedProjectId?: string | null;
  onInspectProject: (project: ProjectItem | null) => void;
}) {
  return (
    <section
      id="projects"
      aria-label="Selected projects"
      className="overflow-x-clip bg-[#F3EEE3] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[#5C554C] uppercase">
              02 PROJECTS
            </div>
            <h2 className="mt-3 text-[clamp(1.85rem,6.5vw,3rem)] font-semibold tracking-[-0.03em] text-[#111111]">
              Selected work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C554C]">
            Deployed frontend portals, AI-powered WhatsApp automation systems,
            and transactional retail tools built end-to-end.
          </p>
        </div>

        <div className="space-y-6">
          {PORTFOLIO_PROJECTS.map((project, index) => (
            <ProjectBentoRow
              key={project.id}
              project={project}
              index={index}
              isFocused={focusedProjectId === project.id}
              onInspect={(item) => onInspectProject(item)}
            />
          ))}
        </div>
      </div>

      <ProjectLightboxModal
        project={inspectedProject}
        onClose={() => onInspectProject(null)}
      />
    </section>
  );
}
