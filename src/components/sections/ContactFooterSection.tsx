import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Copy, FileText, Mail, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import {
  BrandSquircle,
  DotMatrixArrow,
} from "@/components/ui/architectural-chrome";
import { cn } from "@/lib/utils";

function LiveIndiaClock() {
  const [timeStr, setTimeStr] = useState("20:30:00");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr("20:30:00");
      }
    };

    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs font-medium tracking-[0.12em] text-[#9C968D] tabular-nums uppercase">
      {timeStr} IST
    </span>
  );
}

export function ContactFooterSection() {
  const reduce = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      const el = document.createElement("textarea");
      el.value = CONTACT_INFO.email;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <footer
      id="contact"
      aria-label="Contact and footer"
      className="overflow-x-clip bg-[#F3EEE3] px-2 pt-4 sm:px-4"
    >
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-t-[20px] border-x border-t border-white/10 bg-[#111111] text-[#F3EEE3] sm:rounded-t-[28px]">
        {/* Architectural Dot-Grid Overlay (rgba(243, 238, 227, 0.06)) */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(rgba(243, 238, 227, 0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Smooth, Wide Radial Burnt Orange Ambient Glow rising softly from the bottom */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 100%, rgba(217, 84, 30, 0.34), transparent 75%)",
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%]"
        />

        {/* Top Contact Band: 2-Column Architectural Split */}
        <div className="relative z-10 border-b border-white/10 px-4 py-14 sm:px-6 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Column: Eyebrow, Bold Split Headline, Single Status Pill */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9C968D] uppercase">
                06 CONTACT
              </div>

              <h2 className="mt-4 max-w-md text-[clamp(2rem,6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F3EEE3]">
                Let’s build something{" "}
                <span className="text-[#D9541E]">worth shipping.</span>
              </h2>

              <div className="mt-7">
                <span className="inline-flex min-h-[38px] items-center gap-2.5 rounded-full border border-white/10 bg-[#1A1A1A] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#F3EEE3]">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5A9A4E] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5A9A4E]" />
                  </span>
                  Open to Internships &amp; Collabs
                </span>
              </div>
            </motion.div>

            {/* Right Column: Tight Vertical Stack of 4 Hairline Action Rows */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-7"
            >
              <div className="space-y-2.5">
                {/* Row 1: Email + Subtle Copy Toggle (non-nested siblings) */}
                <div className="group flex min-h-[58px] items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#161616]/90 px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#1C1C1C] sm:px-4">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="group/link flex min-h-[44px] min-w-0 flex-1 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#202020] text-[#D9541E]">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                      <span className="text-sm font-semibold text-[#F3EEE3] sm:w-20 sm:shrink-0">
                        Email
                      </span>
                      <span className="truncate font-mono text-[11.5px] text-[#9C968D] transition-colors group-hover/link:text-[#F3EEE3] sm:text-xs">
                        {CONTACT_INFO.email}
                      </span>
                    </div>
                  </a>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className={cn(
                        "inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg px-2.5 font-mono text-[11px] font-medium transition-colors hover:bg-white/[0.06]",
                        copiedEmail
                          ? "text-[#77d98e]"
                          : "text-[#9C968D] hover:text-[#F3EEE3]"
                      )}
                    >
                      {copiedEmail ? (
                        <>
                          <span>Copied</span>
                          <Check className="h-3 w-3" />
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      aria-label="Open email client"
                      className="-mr-1 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#222222] transition-colors group-hover:border-[#D9541E]/40 group-hover:bg-[#D9541E]">
                        <DotMatrixArrow variant="right" tone="dark" />
                      </span>
                    </a>
                  </div>
                </div>

                {/* Row 2: GitHub */}
                <a
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#161616]/90 px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E] sm:px-4"
                >
                  <div className="flex min-h-[44px] min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#202020] text-[#F3EEE3] transition-colors group-hover:text-[#D9541E]">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-3.5 w-3.5 fill-current"
                      >
                        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .5Z" />
                      </svg>
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                      <span className="text-sm font-semibold text-[#F3EEE3] sm:w-20 sm:shrink-0">
                        GitHub
                      </span>
                      <span className="truncate font-mono text-[11.5px] text-[#9C968D] transition-colors group-hover:text-[#F3EEE3] sm:text-xs">
                        github.com/Priyanshu290508
                      </span>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#222222] transition-colors group-hover:border-[#D9541E]/40 group-hover:bg-[#D9541E]">
                    <DotMatrixArrow variant="up-right" tone="dark" />
                  </span>
                </a>

                {/* Row 3: LinkedIn */}
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#161616]/90 px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E] sm:px-4"
                >
                  <div className="flex min-h-[44px] min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#202020] text-[#D9541E]">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-3.5 w-3.5 fill-current"
                      >
                        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.38 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                      </svg>
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                      <span className="text-sm font-semibold text-[#F3EEE3] sm:w-20 sm:shrink-0">
                        LinkedIn
                      </span>
                      <span className="truncate font-mono text-[11.5px] text-[#9C968D] transition-colors group-hover:text-[#F3EEE3] sm:text-xs">
                        linkedin.com/in/priyanshu-706642384
                      </span>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#222222] transition-colors group-hover:border-[#D9541E]/40 group-hover:bg-[#D9541E]">
                    <DotMatrixArrow variant="up-right" tone="dark" />
                  </span>
                </a>

                {/* Row 4: Resume PDF Download */}
                <a
                  href={CONTACT_INFO.resumeUrl}
                  download={CONTACT_INFO.resumeFilename}
                  className="group flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#161616]/90 px-3.5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E] sm:px-4"
                >
                  <div className="flex min-h-[44px] min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#202020] text-[#D9541E]">
                      <FileText className="h-3.5 w-3.5" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                      <span className="text-sm font-semibold text-[#F3EEE3] sm:w-20 sm:shrink-0">
                        Resume
                      </span>
                      <span className="truncate font-mono text-[11.5px] text-[#9C968D] transition-colors group-hover:text-[#F3EEE3] sm:text-xs">
                        {CONTACT_INFO.resumeFilename}
                      </span>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#222222] transition-colors group-hover:border-[#D9541E]/40 group-hover:bg-[#D9541E]">
                    <DotMatrixArrow variant="right" tone="dark" />
                  </span>
                </a>
              </div>

              {/* Subtle Secondary Phone Line */}
              <div className="mt-2.5 flex items-center justify-end px-1">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs text-[#9C968D] transition-colors hover:text-[#F3EEE3]"
                >
                  <Phone className="h-3 w-3 text-[#D9541E]" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Monumental Footer Base with Generous Bottom Dock Clearance */}
        <div className="relative z-10 px-4 pb-28 pt-14 sm:px-6 sm:pb-32 sm:pt-20 lg:px-12">
          {/* Centered Glossy Burnt Orange Squircle Anchor (Rotates 90deg on hover) */}
          <div className="flex justify-center pb-10 sm:pb-12">
            <motion.div
              whileHover={reduce ? undefined : { rotate: 90, scale: 1.05 }}
              transition={{
                rotate: { type: "spring", stiffness: 260, damping: 20 },
                scale: { type: "spring", stiffness: 360, damping: 22 },
              }}
              className="cursor-pointer"
            >
              <BrandSquircle
                size="lg"
                className="shadow-[0_14px_45px_rgba(217,84,30,0.42)]"
              />
            </motion.div>
          </div>

          {/* Minimal Metadata Strip (Single Hairline Row) */}
          <div className="flex flex-col items-center justify-between gap-2.5 border-t border-white/10 pt-5 text-center font-mono text-xs font-medium tracking-[0.12em] text-[#9C968D] uppercase sm:flex-row sm:text-left">
            <span>© 2026 PRIYANSHU</span>
            <span className="hidden md:inline">
              HALDIA INSTITUTE OF TECHNOLOGY · INDIA
            </span>
            <LiveIndiaClock />
          </div>

          {/* Edge-to-Edge Architectural Wordmark with Smooth Gradient Fill */}
          <div className="mt-8 select-none overflow-x-clip py-1 text-center sm:mt-10 sm:py-2">
            <span className="block w-full bg-gradient-to-b from-[#F3EEE3]/90 via-[#F3EEE3]/55 to-[#F3EEE3]/10 bg-clip-text text-[14.5vw] font-bold leading-[0.85] tracking-[-0.04em] text-transparent opacity-85 transition-all duration-500 hover:opacity-100 hover:brightness-110 sm:text-[min(15vw,13.5rem)]">
              PRIYANSHU
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
