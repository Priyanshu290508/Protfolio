import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Download, Eye, Mail, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import {
  BrandSquircle,
  DotMatrixArrow,
} from "@/components/ui/architectural-chrome";
import { cn } from "@/lib/utils";

function LiveIndiaClock() {
  const [timeStr, setTimeStr] = useState("");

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
    <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#F3EEE3]/75 tabular-nums uppercase">
      INDIA (IST) {timeStr}
    </span>
  );
}

export function ContactFooterSection() {
  const reduce = useReducedMotion();
  const [wordHovered, setWordHovered] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <footer
      id="contact"
      aria-label="Contact and footer"
      className="overflow-x-clip bg-[#F3EEE3] px-2 pt-4 sm:px-4"
    >
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-t-[20px] border border-b-0 border-[#F3EEE3]/10 bg-[#111111] text-[#F3EEE3] sm:rounded-t-[28px]">
        {/* Monumental Burnt Orange Radial Glow rising from bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-[radial-gradient(ellipse_85%_65%_at_50%_100%,rgba(217,84,30,0.68)_0%,rgba(217,84,30,0.22)_46%,transparent_80%)]"
        />

        {/* Dot-grid texture overlay over lower half */}
        <div
          aria-hidden="true"
          className="arch-dot-grid-dark pointer-events-none absolute inset-x-0 bottom-0 h-[62%] opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%)]"
        />

        {/* Top Half: Contact Section (`06 CONTACT`) */}
        <div className="relative z-10 border-b border-[#F3EEE3]/10 px-4 py-14 sm:px-6 sm:py-24 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Column: Eyebrow, Bold Headline & Status Pills */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9C968D] uppercase">
                06 CONTACT
              </div>

              <h2 className="mt-4 max-w-lg text-[clamp(1.75rem,6.5vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#F3EEE3]">
                Great software begins with a conversation. Start one today
              </h2>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <span className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#F3EEE3]/14 bg-[#1A1A1A] px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#F3EEE3] sm:text-[11px]">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5A9A4E] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5A9A4E]" />
                  </span>
                  INTERNSHIPS • OPEN TO OFFERS
                </span>

                <span className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#F3EEE3]/14 bg-[#1A1A1A] px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#9C968D] sm:text-[11px]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#D9541E]" />
                  HACKATHON COLLABS • OPEN
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#F3EEE3]/14 bg-[#1A1A1A] px-3.5 py-2 font-mono text-xs font-medium text-[#F3EEE3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#202020]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#D9541E] transition-transform duration-200 group-hover:scale-110" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                  <span className="text-[10px] tracking-[0.12em] text-[#9C968D] uppercase">
                    · Call
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Uniform Dark Interactive Action Rows */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-3.5 lg:col-span-6"
            >
              {/* Action Row 1: GitHub */}
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[72px] items-center justify-between gap-3 rounded-2xl border border-[#F3EEE3]/12 bg-[#1A1A1A] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#202020] sm:gap-4 sm:p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#F3EEE3]/20 bg-[#ECE7DD]">
                    {!avatarFailed ? (
                      <img
                        src="/girl-portrait.png"
                        alt="Priyanshu avatar"
                        onError={() => setAvatarFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#D9541E] font-bold text-white">
                        P
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#F3EEE3] sm:text-base">
                      Explore my GitHub
                    </div>
                    <div className="truncate font-mono text-[11px] text-[#9C968D] sm:text-xs">
                      {CONTACT_INFO.githubDisplay}
                    </div>
                  </div>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F3EEE3]/10 bg-[#252525] transition-colors group-hover:bg-[#D9541E]">
                  <DotMatrixArrow variant="up-right" tone="dark" />
                </span>
              </a>

              {/* Action Row 2: Email */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group flex min-h-[72px] items-center justify-between gap-3 rounded-2xl border border-[#F3EEE3]/12 bg-[#1A1A1A] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#202020] sm:gap-4 sm:p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F3EEE3]/16 bg-[#252525] text-[#F3EEE3] transition-colors group-hover:border-[#D9541E]/50 group-hover:text-[#D9541E]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#F3EEE3] sm:text-base">
                      Send an Email
                    </div>
                    <div className="truncate font-mono text-[11px] text-[#9C968D] sm:text-xs">
                      {CONTACT_INFO.email}
                    </div>
                  </div>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F3EEE3]/10 bg-[#252525] transition-colors group-hover:bg-[#D9541E]">
                  <DotMatrixArrow variant="right" tone="dark" />
                </span>
              </a>

              {/* Action Row 3: LinkedIn */}
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[72px] items-center justify-between gap-3 rounded-2xl border border-[#F3EEE3]/12 bg-[#1A1A1A] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#202020] sm:gap-4 sm:p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F3EEE3]/16 bg-[#252525] font-mono text-xs font-bold text-[#D9541E] transition-colors group-hover:border-[#D9541E]/50 group-hover:bg-[#D9541E] group-hover:text-white">
                    in
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#F3EEE3] sm:text-base">
                      Connect on LinkedIn
                    </div>
                    <div className="truncate font-mono text-[11px] text-[#9C968D] sm:text-xs">
                      {CONTACT_INFO.linkedinDisplay}
                    </div>
                  </div>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F3EEE3]/10 bg-[#252525] transition-colors group-hover:bg-[#D9541E]">
                  <DotMatrixArrow variant="up-right" tone="dark" />
                </span>
              </a>

              {/* Action Row 4: Download Resume + Quick Preview */}
              <div className="group flex min-h-[72px] items-center justify-between gap-2.5 rounded-2xl border border-[#F3EEE3]/12 bg-[#1A1A1A] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9541E]/65 hover:bg-[#202020] sm:gap-3.5 sm:p-4">
                <a
                  href={CONTACT_INFO.resumeUrl}
                  download={CONTACT_INFO.resumeFilename}
                  className="group/dl flex min-h-[44px] min-w-0 flex-1 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E] sm:gap-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F3EEE3]/16 bg-[#252525] text-[#F3EEE3] transition-colors group-hover/dl:border-[#D9541E]/50 group-hover/dl:text-[#D9541E]">
                    <Download className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#F3EEE3] sm:text-base">
                      Download Resume
                    </div>
                    <div className="truncate font-mono text-[11px] text-[#9C968D] sm:text-xs">
                      {CONTACT_INFO.resumeFilename} · PDF
                    </div>
                  </div>
                </a>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <a
                    href={CONTACT_INFO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Preview Priyanshu Resume PDF in new tab"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#F3EEE3]/12 bg-[#252525] px-2.5 py-2 font-mono text-[10.5px] font-medium text-[#F3EEE3]/85 transition-colors hover:border-[#D9541E]/65 hover:bg-[#D9541E]/15 hover:text-[#F3EEE3] sm:px-3 sm:text-[11px]"
                  >
                    <Eye className="h-3.5 w-3.5 shrink-0 text-[#D9541E]" />
                    <span>Preview</span>
                  </a>

                  <a
                    href={CONTACT_INFO.resumeUrl}
                    download={CONTACT_INFO.resumeFilename}
                    aria-label="Download Priyanshu Resume PDF"
                    className="-mr-1 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9541E]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F3EEE3]/10 bg-[#252525] transition-colors group-hover:bg-[#D9541E]">
                      <DotMatrixArrow variant="right" tone="dark" />
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Monumental Footer Finish */}
        <div className="relative z-10 px-4 pb-32 pt-14 sm:px-6 sm:pb-36 sm:pt-24 lg:px-12">
          {/* Centered Glossy Burnt Orange Squircle */}
          <div className="flex justify-center py-6 sm:py-10">
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.07, rotate: 6 }}
              animate={
                reduce
                  ? undefined
                  : {
                      y: [0, -4, 0],
                    }
              }
              transition={{
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 360, damping: 22 },
              }}
              className="cursor-pointer"
            >
              <BrandSquircle
                size="lg"
                className="shadow-[0_18px_60px_rgba(217,84,30,0.62)]"
              />
            </motion.div>
          </div>

          {/* Metadata Strip */}
          <div className="mt-10 flex flex-col items-center justify-between gap-2.5 border-t border-[#F3EEE3]/12 pt-6 text-center font-mono text-[10.5px] font-medium tracking-[0.14em] text-[#F3EEE3]/75 uppercase sm:mt-12 sm:flex-row sm:text-left sm:text-[11px]">
            <span>© 2026 • PRIYANSHU. ALL RIGHTS RESERVED.</span>
            <LiveIndiaClock />
          </div>

          {/* Giant Full-Width Edge-to-Edge PRIYANSHU Display Wordmark (Soft Blur -> Crystal Focus on Hover/Tap) */}
          <div
            onMouseEnter={() => setWordHovered(true)}
            onMouseLeave={() => setWordHovered(false)}
            onClick={() => setWordHovered((prev) => !prev)}
            className="mt-6 cursor-pointer select-none overflow-hidden text-center"
          >
            <span
              className={cn(
                "block w-full text-[15.5vw] font-bold leading-none tracking-[-0.04em] text-[#F3EEE3] transition-all duration-500 lg:text-[min(15.2vw,14.5rem)]",
                wordHovered
                  ? "opacity-100 blur-0"
                  : "opacity-90 blur-[1.5px] sm:blur-[4px]"
              )}
            >
              PRIYANSHU
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
