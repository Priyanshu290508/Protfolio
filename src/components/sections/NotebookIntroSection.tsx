import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  RefObject,
} from "react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { RotateCcw } from "lucide-react";
import {
  CONTACT_INFO,
  HERO_EXPERIENCES,
  NOTEBOOK_NAV_ITEMS,
  type ExperienceItem,
} from "@/data/portfolio";
import {
  AvatarStack,
  CustomRubberStamp,
  MarkerHighlight,
  PenUnderline,
  PencilGrid,
} from "@/components/ui/notebook-primitives";
import { cn } from "@/lib/utils";

const GREETING_TEXT = "Hi, I’m Priyanshu.";

const TIMING = {
  typeStart: 0.35,
  typeSpeed: 0.068,
  typeJitter: 0.055,
  typePause: 0.18,
  typeHold: 0.48,
  dock: 1.05,
  nav: 0.45,
  navStagger: 0.08,
  content: 0.85,
  stagger: 0.16,
  reveal: 0.85,
  rise: 14,
  marker: 0.18,
  markerDraw: 1.05,
  sketch: 1.25,
  sketchFade: 1.15,
  stamp: 0,
};

const SCRUB = {
  range: 1,
  ease: 0.14,
  invert: false,
  restAt: 0.5,
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
const FRAME = 1 / 30;
const EDGE = 12;

const SKETCH_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const order = (index: number) => ({ "--nb-i": index }) as CSSProperties;

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

function useLatest<T extends (...args: never[]) => unknown>(fn: T) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  return ref;
}

/* ---------------------------------------------------------------------------------------------------------------
 * ExperienceBadge + Timeline Index Card Popup
 * ------------------------------------------------------------------------------------------------------------- */

function ExperiencePopup({ item }: { item: ExperienceItem }) {
  const cardRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const box = card.getBoundingClientRect();
    const shift =
      Math.max(0, EDGE - box.left) -
      Math.max(0, box.right - (window.innerWidth - EDGE));
    card.style.setProperty("--nb-pop-shift", `${shift}px`);
  }, []);

  return (
    <motion.span
      ref={cardRef}
      aria-hidden="true"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4, transition: { duration: 0.18 } }}
      transition={{ duration: 0.32, ease: EASE_OUT }}
      className="nb-pop font-nb-mono"
    >
      <span className="nb-pop-head">
        <span className={cn("nb-tag-dot", item.dotClass)} />
        {item.label}
      </span>
      <span className="nb-pop-line">
        <span className="nb-pop-role">{item.role}</span>
        <span className="nb-pop-period">{item.period}</span>
      </span>
      <span className="nb-pop-caret" />
    </motion.span>
  );
}

function ExperienceBadge({ experience }: { experience: ExperienceItem }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const pointerType = useRef("mouse");
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleButtonPointerDown = (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    pointerType.current = event.pointerType;
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") setOpen(true);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") setOpen(false);
  };

  const handleClick = () => {
    if (pointerType.current !== "mouse") {
      setOpen((prev) => !prev);
    }
  };

  return (
    <span ref={wrapRef} className="relative inline-block">
      <button
        type="button"
        data-cursor="pointer"
        aria-expanded={open}
        aria-describedby={descriptionId}
        onPointerDown={handleButtonPointerDown}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={handleClick}
        className={cn("nb-tag", experience.tagClass)}
      >
        <span
          aria-hidden="true"
          className={cn("nb-tag-dot", experience.dotClass)}
        />
        {experience.label}
      </button>

      <span id={descriptionId} className="sr-only">
        {experience.role}, {experience.period}
      </span>

      <AnimatePresence>
        {open && <ExperiencePopup item={experience} />}
      </AnimatePresence>
    </span>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Typewriter Intro & Section-Scoped Ruled Notebook Navbar
 * ------------------------------------------------------------------------------------------------------------- */

function TypedGreeting({
  active,
  onDone,
}: {
  active: boolean;
  onDone: () => void;
}) {
  const [count, setCount] = useState(0);
  const finish = useLatest(onDone);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }

    const text = GREETING_TEXT;
    let timer = 0;

    const type = (next: number) => {
      setCount(next);

      if (next === text.length) {
        timer = window.setTimeout(
          () => finish.current(),
          TIMING.typeHold * 1000
        );
        return;
      }

      const pause = /[,.]/.test(text[next - 1] ?? "") ? TIMING.typePause : 0;
      const delay =
        TIMING.typeSpeed + Math.random() * TIMING.typeJitter + pause;
      timer = window.setTimeout(() => type(next + 1), delay * 1000);
    };

    timer = window.setTimeout(() => type(1), TIMING.typeStart * 1000);
    return () => window.clearTimeout(timer);
  }, [active, finish]);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6">
      <motion.span
        layoutId="nb-greeting-section"
        aria-hidden="true"
        onClick={() => active && finish.current()}
        className="pointer-events-auto nb-greeting nb-greeting-intro text-nb-ink"
      >
        <span className="invisible">{GREETING_TEXT}</span>
        <span className="absolute inset-0 flex items-center justify-center">
          <span>
            {GREETING_TEXT.slice(0, count)}
            <span className="nb-caret" />
          </span>
        </span>
      </motion.span>
    </div>
  );
}

function NotebookSectionHeader({
  docked,
  onNavigate,
}: {
  docked: boolean;
  onNavigate: (id: string) => void;
}) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!docked) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat)
        return;
      if (
        (event.target as Element | null)?.closest(
          'input, textarea, select, [contenteditable="true"]'
        )
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      const target = listRef.current?.querySelector<HTMLAnchorElement>(
        `[data-key="${key}"]`
      );
      if (target) {
        event.preventDefault();
        target.click();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [docked]);

  return (
    <div className="nb-nav nb-gutter relative z-20">
      <div className="nb-nav-row flex items-center justify-between gap-2 sm:gap-6">
        <span className="min-w-0">
          {docked && (
            <motion.a
              layoutId="nb-greeting-section"
              href="#intro"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("intro");
              }}
              transition={{
                layout: { duration: TIMING.dock, ease: EASE_IN_OUT },
              }}
              className="nb-greeting inline-flex min-h-[44px] items-center text-[13px] font-normal tracking-tight text-nb-ink hover:opacity-80 sm:text-base"
            >
              {GREETING_TEXT}
            </motion.a>
          )}
        </span>

        <motion.nav
          aria-label="Notebook page navigation"
          initial="hidden"
          animate={docked ? "shown" : "hidden"}
          variants={{
            shown: {
              transition: {
                delayChildren: TIMING.nav,
                staggerChildren: TIMING.navStagger,
              },
            },
          }}
        >
          <ul
            ref={listRef}
            className="flex items-center gap-2.5 text-[12px] sm:gap-8 sm:text-base lg:gap-10"
          >
            {NOTEBOOK_NAV_ITEMS.map((link) => {
              const shortcut = link.shortcut.toLowerCase();
              return (
                <motion.li
                  key={link.shortcut}
                  variants={{
                    hidden: { opacity: 0, y: -6 },
                    shown: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: EASE_OUT },
                    },
                  }}
                >
                  <a
                    href={`#${link.id}`}
                    data-key={shortcut}
                    aria-keyshortcuts={shortcut}
                    aria-current={link.id === "intro" ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="nb-nav-link inline-flex min-h-[44px] items-center text-nb-ink"
                  >
                    {link.label}
                    <span aria-hidden="true" className="nb-key hidden sm:inline">
                      [{link.shortcut}]
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </motion.nav>
      </div>

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={docked ? { scaleX: 1 } : undefined}
        transition={{ delay: TIMING.nav, duration: 1.2, ease: EASE_OUT }}
        className="nb-rule"
      />
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * SketchVideo (Cursor-Scrubbed /girl-sketch.webm + /girl-sketch.png Parallax Fallback + PencilGrid + Stamp)
 * ------------------------------------------------------------------------------------------------------------- */

function SketchVideo({
  sectionRef,
  started,
  introDone,
  reduce,
  onIntroDone,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  started: boolean;
  introDone: boolean;
  reduce: boolean;
  onIntroDone: () => void;
}) {
  const [cameBack] = useState(introDone);
  const [stamped, setStamped] = useState(cameBack);
  const [videoAvailable, setVideoAvailable] = useState<boolean | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const introPlayed = useRef(cameBack);
  const scrub = useRef({
    target: 0,
    smooth: 0,
    seeking: false,
    guard: 0,
    frame: 0,
  });

  const finePointer = useMediaQuery(FINE_POINTER);
  const onScreen = useInView(sectionRef, { amount: 0.15 });
  const opacity = useMotionValue(cameBack ? 1 : 0);
  const onIntroDoneRef = useLatest(onIntroDone);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 24, mass: 0.6 });
  const fallbackX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const fallbackY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const fallbackRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const fallbackRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    let cancelled = false;

    fetch("/girl-sketch.webm", { method: "HEAD" })
      .then((res) => {
        if (cancelled) return;
        const type = res.headers.get("content-type") ?? "";
        setVideoAvailable(res.ok && type.toLowerCase().startsWith("video/"));
      })
      .catch(() => {
        if (!cancelled) setVideoAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const playIntro = useLatest(() => {
    if (introPlayed.current) return;
    introPlayed.current = true;

    if (reduce) {
      opacity.set(1);
      setStamped(true);
      onIntroDoneRef.current();
      return;
    }

    animate(opacity, 1, {
      delay: TIMING.sketch,
      duration: TIMING.sketchFade,
      ease: EASE_OUT,
    }).then(() => {
      setStamped(true);
      onIntroDoneRef.current();
    });
  });

  useEffect(() => {
    if (!started || videoAvailable === null) return;

    if (!videoAvailable) {
      playIntro.current();
      return;
    }

    const video = videoRef.current;
    if (!video) {
      playIntro.current();
      return;
    }

    if (video.readyState >= 2) {
      playIntro.current();
      return;
    }

    const run = () => playIntro.current();
    const events = ["loadeddata", "canplay", "seeked"] as const;
    events.forEach((name) => video.addEventListener(name, run, { once: true }));
    return () =>
      events.forEach((name) => video.removeEventListener(name, run));
  }, [started, videoAvailable, playIntro]);

  useEffect(() => {
    if (!videoAvailable) return;
    const video = videoRef.current;
    if (!video) return;

    const park = () => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      const time = SCRUB.restAt * video.duration;
      Object.assign(scrub.current, { target: time, smooth: time });
      video.currentTime = time;
    };

    if (video.readyState >= 1) park();
    else video.addEventListener("loadedmetadata", park, { once: true });

    return () => video.removeEventListener("loadedmetadata", park);
  }, [videoAvailable]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduce || !finePointer || !onScreen) return;

    if (videoAvailable) {
      const video = videoRef.current;
      if (!video) return;

      const s = scrub.current;
      const release = () => {
        s.seeking = false;
        window.clearTimeout(s.guard);
      };

      const tick = () => {
        s.smooth += (s.target - s.smooth) * SCRUB.ease;

        if (!s.seeking && Math.abs(video.currentTime - s.smooth) > FRAME) {
          s.seeking = true;
          s.guard = window.setTimeout(release, 400);
          video.currentTime = s.smooth;
        }

        s.frame =
          s.seeking || Math.abs(s.target - s.smooth) > FRAME / 4
            ? requestAnimationFrame(tick)
            : 0;
      };

      const aim = (amount: number) => {
        if (!video.duration || Number.isNaN(video.duration)) return;
        s.target = clamp(amount, 0, 1) * (video.duration - FRAME / 2);
        if (!s.frame) s.frame = requestAnimationFrame(tick);
      };

      const handlePointerMove = (event: PointerEvent) => {
        const box = section.getBoundingClientRect();
        const amount = clamp(
          ((event.clientX - box.left) / box.width - 0.5) / SCRUB.range + 0.5,
          0,
          1
        );
        aim(SCRUB.invert ? 1 - amount : amount);
      };

      const handlePointerRest = () => aim(SCRUB.restAt);
      const root = document.documentElement;

      video.addEventListener("seeked", release);
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      root.addEventListener("pointerleave", handlePointerRest);
      window.addEventListener("blur", handlePointerRest);

      return () => {
        video.removeEventListener("seeked", release);
        window.removeEventListener("pointermove", handlePointerMove);
        root.removeEventListener("pointerleave", handlePointerRest);
        window.removeEventListener("blur", handlePointerRest);
        cancelAnimationFrame(s.frame);
        s.frame = 0;
        release();
      };
    }

    const handleFallbackMove = (event: PointerEvent) => {
      const box = section.getBoundingClientRect();
      const nx = clamp((event.clientX - box.left) / box.width - 0.5, -0.5, 0.5);
      const ny = clamp((event.clientY - box.top) / box.height - 0.5, -0.5, 0.5);
      pointerX.set(nx);
      pointerY.set(ny);
    };

    const handleFallbackRest = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", handleFallbackMove, {
      passive: true,
    });
    root.addEventListener("pointerleave", handleFallbackRest);
    window.addEventListener("blur", handleFallbackRest);

    return () => {
      window.removeEventListener("pointermove", handleFallbackMove);
      root.removeEventListener("pointerleave", handleFallbackRest);
      window.removeEventListener("blur", handleFallbackRest);
    };
  }, [
    sectionRef,
    reduce,
    finePointer,
    onScreen,
    videoAvailable,
    pointerX,
    pointerY,
  ]);

  return (
    <div aria-hidden="true" className="nb-sketch-frame">
      {videoAvailable ? (
        <div className="nb-sketch">
          <motion.div
            style={{ opacity }}
            className="pointer-events-none absolute inset-y-0 right-[4%] flex w-[56%] items-center justify-center"
          >
            <PencilGrid className="h-[92%] w-full" />
          </motion.div>

          <motion.video
            ref={videoRef}
            src="/girl-sketch.webm"
            poster="/girl-sketch.png"
            width={1280}
            height={720}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            onError={() => setVideoAvailable(false)}
            style={{ opacity }}
          />

          <div
            style={{
              right: "clamp(18px, 3.8vw, 56px)",
              bottom: "clamp(20px, 4.5dvh, 48px)",
            }}
            className="absolute"
          >
            <CustomRubberStamp show={stamped} settled={cameBack} rotate={-10} />
          </div>
        </div>
      ) : (
        <div className="relative ml-auto flex h-full w-full items-center justify-end pr-[clamp(24px,4.5vw,88px)] pt-[clamp(68px,10dvh,104px)]">
          <div className="relative flex h-[min(78dvh,590px)] w-[min(39vw,500px)] items-center justify-center">
            <motion.div
              style={{ opacity }}
              className="pointer-events-none absolute -inset-x-10 -inset-y-4 flex items-center justify-center"
            >
              <PencilGrid className="size-full" />
            </motion.div>

            <motion.div
              style={
                reduce
                  ? { opacity }
                  : {
                    opacity,
                    x: fallbackX,
                    y: fallbackY,
                    rotateX: fallbackRotateX,
                    rotateY: fallbackRotateY,
                    transformPerspective: 900,
                  }
              }
              className="relative z-10 flex h-full w-full items-center justify-center"
            >
              <img
                src="/girl-sketch.png"
                alt="Graphite pencil sketch of Priyanshu, an Indian female software developer with glasses, headphones, and a laptop"
                decoding="async"
                draggable={false}
                className="nb-sketch-still max-h-[86%] w-auto max-w-full object-contain"
              />
            </motion.div>

            <div className="absolute -right-2 bottom-20 z-20 xl:right-2 xl:bottom-24">
              <CustomRubberStamp
                show={stamped}
                settled={cameBack}
                delay={TIMING.stamp}
                rotate={-10}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------------------------------------------
 * Section 2: Preserved Notebook Intro Section (`#intro`)
 * ------------------------------------------------------------------------------------------------------------- */

function NotebookStatCard({
  target,
  label,
}: {
  target: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="rounded-[3px] border border-[#cbc1b2] bg-[#faf6ee] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f1b16]/60 hover:shadow-[3px_3px_0px_rgba(31,27,22,0.12)]"
    >
      <div className="flex items-baseline gap-0.5 text-2xl font-bold leading-none text-nb-ink tabular-nums sm:text-[1.7rem]">
        <span>{display}</span>
        <span className="text-lg text-nb-label">+</span>
      </div>
      <div className="mt-1.5 text-[11px] leading-snug text-nb-muted sm:text-xs">
        {label}
      </div>
    </div>
  );
}

export function NotebookIntroSection({
  onNavigateSection,
}: {
  onNavigateSection?: (id: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [triggered, setTriggered] = useState(false);
  const [typed, setTyped] = useState(false);
  const [sketchIntroDone, setSketchIntroDone] = useState(false);
  const [runId, setRunId] = useState(0);

  const showSketch = useMediaQuery(SKETCH_QUERY);
  const systemReduce = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (isInView) {
      setTriggered(true);
    }
  }, [isInView]);

  const docked = typed || (systemReduce && runId === 0);

  const handleReplay = useCallback(() => {
    setTyped(false);
    setSketchIntroDone(false);
    setTriggered(true);
    setRunId((prev) => prev + 1);
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      setTyped(true);
      if (onNavigateSection) {
        onNavigateSection(sectionId);
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [onNavigateSection]
  );

  const dialVars = {
    "--nb-ease": `cubic-bezier(${EASE_OUT.join(", ")})`,
    "--nb-rise": `${TIMING.rise}px`,
    "--nb-content": `${TIMING.content}s`,
    "--nb-stagger": `${TIMING.stagger}s`,
    "--nb-reveal": `${TIMING.reveal}s`,
    "--nb-marker-pause": `${TIMING.marker}s`,
    "--nb-marker-draw": `${TIMING.markerDraw}s`,
  } as CSSProperties;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="intro"
        ref={sectionRef}
        aria-label="Notebook Introduction"
        style={dialVars}
        data-docked={docked ? "" : undefined}
        className="nb-root nb-paper-surface relative isolate flex min-h-dvh w-full flex-col overflow-x-clip border-y border-nb-ink/10 text-nb-ink antialiased lg:min-h-[680px]"
      >
        {/* Scoped warm paper fractal grain overlay (isolated to Section 2) */}
        <div
          aria-hidden="true"
          className="nb-grain-layer pointer-events-none absolute inset-0 z-0"
        />

        <div key={runId} className="relative z-10 flex flex-1 flex-col">
          {showSketch && (
            <SketchVideo
              sectionRef={sectionRef}
              started={docked}
              introDone={sketchIntroDone}
              reduce={systemReduce && runId === 0}
              onIntroDone={() => setSketchIntroDone(true)}
            />
          )}

          <LayoutGroup id={`notebook-section-greeting-${runId}`}>
            <NotebookSectionHeader
              docked={docked}
              onNavigate={navigateToSection}
            />

            {/* Subtle Replay Intro control right below ruled header */}
            <div className="nb-gutter relative z-20 flex justify-end pt-2">
              <button
                type="button"
                onClick={handleReplay}
                className={cn(
                  "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-nb-line/70 bg-nb-card/85 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.12em] text-nb-label uppercase transition-all duration-300 hover:border-nb-ink/60 hover:text-nb-ink",
                  docked
                    ? "opacity-75 hover:opacity-100"
                    : "pointer-events-none opacity-0"
                )}
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay</span>
              </button>
            </div>

            {!docked && (
              <TypedGreeting
                active={triggered}
                onDone={() => setTyped(true)}
              />
            )}

            <div className="nb-gutter relative z-10 flex flex-1 items-center pb-28 pt-4 sm:pb-32 sm:pt-6 lg:pb-36 lg:pt-8">
              <div className="relative w-full lg:w-[58%] xl:w-[54%]">

                {/* 0: Eyebrow Label */}
                <p
                  className="nb-label nb-enter font-bold text-nb-label uppercase"
                  style={order(0)}
                >
                  WHO AM I
                </p>

                {/* 1: Headline + Animated MarkerHighlight */}
                <h2
                  className="nb-title nb-enter font-bold text-nb-ink"
                  style={order(1)}
                >
                  I engineer and ship <br />
                  web <MarkerHighlight>experiences</MarkerHighlight>
                </h2>

                {/* 2: Merged Bio Paragraph with Interactive ExperienceBadge Pills */}
                <p
                  className="mt-4 max-w-2xl text-[0.9rem] leading-[1.95] text-nb-muted nb-enter sm:text-[1rem]"
                  style={order(2)}
                >
                  I’m Priyanshu, a B.Tech CSE undergrad at Haldia Institute of
                  Technology &amp; full-stack developer in India focused on solving
                  problems—not just writing code. I
                  build fast prototypes across{" "}
                  <span className="whitespace-nowrap">
                    <ExperienceBadge experience={HERO_EXPERIENCES.hackathons} />
                  </span>
                  , collaborate with{" "}
                  <span className="whitespace-nowrap">
                    <ExperienceBadge
                      experience={HERO_EXPERIENCES.taruguardians}
                    />
                  </span>
                  , and craft AI &amp; web tools like{" "}
                  <span className="whitespace-nowrap">
                    <ExperienceBadge experience={HERO_EXPERIENCES.chirpdesk} />
                  </span>
                  , learning from first principles and finishing the last ten
                  percent cleanly.
                </p>

                {/* 3: Merged Tactile Notebook Index Stat Cards */}
                <div
                  className="nb-enter mt-6 grid max-w-md grid-cols-2 gap-3.5"
                  style={order(3)}
                >
                  <NotebookStatCard
                    target={6}
                    label="Deployed & Active Builds"
                  />
                  <NotebookStatCard
                    target={10}
                    label="Hackathons, CTFs & Prototypes"
                  />
                </div>

                {/* 4: Primary & Secondary Actions */}
                <div
                  className="nb-enter mt-6 flex flex-wrap items-center gap-x-5 gap-y-3.5 sm:gap-x-8"
                  style={order(4)}
                >
                  <a
                    href="#projects"
                    data-cursor="cta"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("projects");
                    }}
                    className="nb-button min-h-[44px]"
                  >
                    View My Work
                    <span aria-hidden="true" className="nb-button-arrow">
                      ↗
                    </span>
                  </a>

                  <a
                    href={CONTACT_INFO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="cta"
                    className="group inline-flex min-h-[44px] items-center gap-[0.6em] rounded-[2px] border border-nb-ink/25 bg-nb-card px-[1.35em] py-[0.88em] font-bold tracking-[0.02em] text-nb-ink shadow-[0_1px_0_rgb(31_27_22_/_0.08)] transition-colors duration-200 hover:border-nb-ink/60 hover:bg-nb-paper focus-visible:outline-[1.5px] focus-visible:outline-offset-[3px] focus-visible:outline-nb-ink"
                  >
                    Resume PDF
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>

                  <a
                    href="#contact"
                    data-cursor="cta"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("contact");
                    }}
                    className="nb-link text-nb-ink"
                  >
                    Let’s meet each other
                    <PenUnderline className="nb-underline" />
                  </a>
                </div>

                {/* 5: Avatar Stack + Vertical Rule + Pulsing Availability Dot */}
                <div
                  className="nb-enter mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
                  style={order(5)}
                >
                  <AvatarStack />
                  <span
                    aria-hidden="true"
                    className="hidden h-7 w-px bg-nb-rule sm:inline-block"
                  />
                  <p className="flex items-center gap-3 text-sm text-nb-muted">
                    <span aria-hidden="true" className="nb-live" />
                    Available for internships &amp; collabs
                  </p>
                </div>

                {/* Mobile & Tablet Framed Girl Sketch + Tilted Red Rubber Stamp (< lg) */}
                <div
                  className="nb-enter mt-10 flex flex-col items-center lg:hidden"
                  style={order(5)}
                >
                  <div className="relative flex w-full max-w-[300px] items-center justify-center px-2 py-2 sm:max-w-[340px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 flex items-center justify-center"
                    >
                      <PencilGrid className="size-full" />
                    </div>
                    <img
                      src="/girl-sketch.png"
                      alt="Graphite pencil sketch of Priyanshu, an Indian female software developer with glasses, headphones, and a laptop"
                      decoding="async"
                      draggable={false}
                      className="nb-sketch-still relative z-10 max-h-[260px] w-auto object-contain sm:max-h-[300px]"
                    />
                    <div className="absolute -right-2 bottom-1 z-20 origin-bottom-right scale-[0.72] sm:scale-[0.82]">
                      <CustomRubberStamp
                        show={docked}
                        settled={sketchIntroDone}
                        delay={TIMING.stamp + 0.6}
                        rotate={-10}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </LayoutGroup>
        </div>
      </section>
    </MotionConfig>
  );
}
