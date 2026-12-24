"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown } from "lucide-react";
import { scrollToId } from "../lib/scroll";
import { whatsappLink } from "../lib/site";

type Slide = {
  word: string;
  label: string;
  headline: string[];
  copy: string;
  composition: string;
  bg: string;
  light: boolean;
  ribbon: string;
  image: string;
  alt: string;
  petal: string;
};

const slides: Slide[] = [
  {
    word: "Living",
    label: "01 — THE LIVING ROOM",
    headline: ["A room", "to", "breathe."],
    copy: "Morning light across linen and stone.",
    composition: "Linen, stone and morning light",
    bg: "#2a1f15",
    light: false,
    ribbon: "#c9a87c",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    alt: "The living room at Kusoto Residence",
    petal: "rgba(201,168,124,0.55)",
  },
  {
    word: "Rest",
    label: "02 — THE BEDROOM",
    headline: ["Soft", "landings.", ""],
    copy: "Egyptian cotton. Blackout quiet.",
    composition: "Three calm rooms, one long sleep",
    bg: "#e2d5bd",
    light: true,
    ribbon: "#8b5e3c",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    alt: "A bedroom at Kusoto Residence",
    petal: "rgba(139,94,60,0.35)",
  },
  {
    word: "Bathe",
    label: "03 — THE BATH",
    headline: ["Stone", "and", "steam."],
    copy: "A bath that takes its time.",
    composition: "Stone, brass and warm water",
    bg: "#8b5e3c",
    light: false,
    ribbon: "#e2d5bd",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1600&q=85",
    alt: "A bathroom at Kusoto Residence",
    petal: "rgba(226,213,189,0.45)",
  },
  {
    word: "Terrace",
    label: "04 — THE TERRACE",
    headline: ["Open", "air,", "slowly."],
    copy: "Abuja, softly lit.",
    composition: "A city seen from a quiet chair",
    bg: "#c9a87c",
    light: true,
    ribbon: "#2a1f15",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
    alt: "The terrace view at Kusoto Residence",
    petal: "rgba(42,31,21,0.25)",
  },
  {
    word: "Dine",
    label: "05 — THE DINING ROOM",
    headline: ["Long", "lunches,", "later."],
    copy: "A table for eight, and no hurry.",
    composition: "Eight chairs, one unhurried table",
    bg: "#3a2a1e",
    light: false,
    ribbon: "#c9a87c",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=85",
    alt: "The dining room at Kusoto Residence",
    petal: "rgba(201,168,124,0.5)",
  },
  {
    word: "Garden",
    label: "06 — THE GARDEN",
    headline: ["Green", "quiet,", "kept."],
    copy: "A courtyard that keeps its own company.",
    composition: "A walled garden, softly kept",
    bg: "#ede4d3",
    light: true,
    ribbon: "#8b5e3c",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
    alt: "The garden at Kusoto Residence",
    petal: "rgba(139,94,60,0.3)",
  },
];

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;
const EASE_EXIT = [0.4, 0, 1, 1] as const;

const slideVariants = {
  hidden: {},
  show: {},
  exit: {},
};

const textContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
  exit: { transition: { staggerChildren: 0.04 } },
};

const lineVariants = {
  hidden: { y: "136%" },
  show: {
    y: "0%",
    transition: { duration: 0.7, ease: EASE_LUXURY },
  },
  exit: {
    y: "-134%",
    transition: { duration: 0.2, ease: EASE_EXIT },
  },
};

const fadeVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.45 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const giantVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_LUXURY, delay: 0.25 },
  },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const imageVariants = {
  hidden: (dir: number) => ({
    x: dir * 160,
    opacity: 0,
    filter: "blur(18px)",
  }),
  show: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: EASE_LUXURY },
  },
  exit: (dir: number) => ({
    x: -dir * 160,
    opacity: 0,
    filter: "blur(18px)",
    transition: { duration: 0.55, ease: EASE_EXIT },
  }),
};

const PETALS = [
  { x: 11, y: 22, size: 58, blur: false, front: false },
  { x: 25, y: 52, size: 62, blur: false, front: false },
  { x: 82, y: 50, size: 64, blur: false, front: false },
  { x: 70, y: 82, size: 60, blur: false, front: false },
  { x: 91, y: 72, size: 44, blur: true, front: true },
];

function Petal({
  x,
  y,
  size,
  color,
  blur,
  front,
  index,
}: {
  x: number;
  y: number;
  size: number;
  color: string;
  blur: boolean;
  front: boolean;
  index: number;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size * 1.32,
        background: `radial-gradient(circle at 32% 22%, ${color}, transparent 70%)`,
        borderRadius: "100% 0 100% 0",
        filter: blur ? "blur(5px)" : "blur(0.4px)",
        zIndex: front ? 30 : 14,
        opacity: 0.9,
      }}
      animate={{
        x: [0, 13, 0],
        y: [0, -10, 0],
        rotate: [0, 8, 0],
      }}
      transition={{
        duration: 9 + index * 0.7,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.4,
      }}
    />
  );
}

function Ribbon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      className="pointer-events-none absolute inset-0 z-[35] hidden h-full w-full md:block"
      aria-hidden
    >
      <motion.path
        d="M 500 170 C 760 170 790 330 500 330 C 210 330 210 510 500 510 C 790 510 790 690 500 690 C 300 690 250 820 500 830"
        fill="none"
        stroke={color}
        strokeWidth={18}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: [0, 1, 1, 0],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 1.7,
          times: [0, 0.36, 0.82, 1],
          ease: "easeInOut",
        }}
        style={{ filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.18))" }}
      />
    </svg>
  );
}

export default function HeroGallery() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [introDone, setIntroDone] = useState(false);
  const [state, setState] = useState({ index: 0, dir: 1 });
  const [inView, setInView] = useState(true);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (reduced) setIntroDone(true);
  }, [reduced]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((dir: number) => {
    setState((s) => ({
      index: (s.index + dir + slides.length) % slides.length,
      dir,
    }));
  }, []);

  useEffect(() => {
    if (reduced || !introDone || !inView || dragging) return;
    const t = window.setTimeout(() => go(1), 2700);
    return () => window.clearTimeout(t);
  }, [state.index, reduced, introDone, inView, dragging, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (window.scrollY > window.innerHeight / 2) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLElement>) => {
    setDragging(false);
    const start = dragStart.current;
    dragStart.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    // Only treat as a horizontal swipe when the gesture was mostly horizontal.
    // This prevents vertical scrolling on mobile from flipping slides.
    if (
      Math.abs(dx) > 48 &&
      Math.abs(dx) > Math.abs(dy) * 1.5 &&
      Math.abs(dy) < 60
    ) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const slide = slides[state.index];
  const textColor = slide.light ? "#4a2f3a" : "#fff3e6";
  const giantColor = slide.light
    ? "rgba(74,47,58,0.10)"
    : "rgba(255,243,230,0.20)";
  const shadowColor = slide.light ? "rgba(42,31,21,0.16)" : "rgba(0,0,0,0.34)";

  // Bottom veil for mobile readability. Uses the slide's own bg colour so the
  // gradient blends into the slide instead of a generic black / cream.
  const mobileVeil = slide.light
    ? `linear-gradient(to top, ${slide.bg} 0%, ${slide.bg}E0 38%, ${slide.bg}80 62%, ${slide.bg}00 100%)`
    : `linear-gradient(to top, #0a0805 0%, #0a0805E0 38%, #0a080580 62%, #0a080500 100%)`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Kusoto Residence gallery"
        className="relative h-[100svh] min-h-[520px] overflow-hidden bg-ivory md:min-h-[680px]"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setDragging(false)}
      >
        <p className="sr-only" aria-live="polite">
          {slide.label}. {slide.headline.join(" ")} {slide.copy}
        </p>

        <div className="absolute inset-0 z-10">
          <AnimatePresence custom={state.dir}>
            <motion.div
              key={state.index}
              variants={slideVariants}
              initial="hidden"
              animate={introDone ? "show" : "hidden"}
              exit="exit"
              custom={state.dir}
              className="absolute inset-0 overflow-hidden"
              style={{ backgroundColor: slide.bg }}
            >
              {/* Vignette */}
              <div
                className="pointer-events-none absolute inset-0 z-[5]"
                style={{
                  background: slide.light
                    ? "radial-gradient(ellipse at 50% 42%, transparent 40%, rgba(42,31,21,0.05) 100%)"
                    : "radial-gradient(ellipse at 50% 42%, transparent 35%, rgba(0,0,0,0.12) 100%)",
                }}
              />

              {/* Giant room word */}
              <div className="pointer-events-none absolute inset-x-0 top-[11%] z-[8] flex justify-center md:top-[16%]">
                <motion.span
                  variants={giantVariants}
                  className="select-none whitespace-nowrap font-display text-[clamp(3.75rem,15vw,16rem)] font-light italic leading-[0.82] tracking-[-0.03em]"
                  style={{ color: giantColor }}
                >
                  {slide.word}
                </motion.span>
              </div>

              {/* Resting petals behind */}
              {PETALS.filter((p) => !p.front).map((p, i) => (
                <Petal
                  key={`${state.index}-${i}`}
                  index={i}
                  x={p.x}
                  y={p.y}
                  size={p.size}
                  color={slide.petal}
                  blur={p.blur}
                  front={false}
                />
              ))}

              {/* Floor shadow */}
              <motion.div
                variants={fadeVariants}
                className="pointer-events-none absolute left-1/2 top-[72%] z-[12] h-[9%] w-[46%] -translate-x-1/2 rounded-full blur-2xl"
                style={{ backgroundColor: shadowColor }}
              />

              {/* Framed image — smaller on mobile so text has room below */}
              <div className="absolute inset-0 z-20 flex items-center justify-center pt-[4%] md:pt-[7%]">
                <motion.div
                  variants={imageVariants}
                  custom={state.dir}
                  className="relative aspect-[4/5] w-[min(72vw,694px)] overflow-hidden border border-black/10 shadow-[0_32px_90px_-42px_rgba(42,31,21,0.55)] md:w-[min(62vw,694px)]"
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={state.index === 0}
                    sizes="(min-width: 768px) 62vw, 72vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                </motion.div>
              </div>

              {/* Mobile-only bottom veil so the copy is legible over the photo */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[28] h-[62%] md:hidden"
                style={{ background: mobileVeil }}
              />

              {/* One resting petal in front */}
              <Petal
                index={4}
                x={91}
                y={72}
                size={44}
                color={slide.petal}
                blur
                front
              />

              {/* Ribbon — hidden on mobile */}
              <Ribbon color={slide.ribbon} />

              {/* Copy block */}
              <motion.div
                variants={textContainer}
                className="absolute bottom-[15%] left-5 right-5 z-30 md:bottom-[14%] md:left-[4%] md:right-auto md:max-w-[min(86vw,460px)]"
                style={{ color: textColor }}
              >
                <motion.p
                  variants={fadeVariants}
                  className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                >
                  {slide.label}
                </motion.p>

                <div className="mt-3 font-display text-[clamp(2.25rem,5.5vw,5.2rem)] font-normal leading-[0.95] tracking-[-0.03em] md:mt-4 md:leading-[0.9]">
                  {slide.headline.map((line, i) => (
                    <div key={i} className="overflow-hidden">
                      <motion.span
                        variants={lineVariants}
                        className={
                          i === 2
                            ? "block italic font-light text-[1.2em] leading-[0.95] md:text-[1.25em] md:leading-[0.93]"
                            : "block"
                        }
                      >
                        {line}
                      </motion.span>
                    </div>
                  ))}
                </div>

                <motion.p
                  variants={fadeVariants}
                  className="mt-4 max-w-sm text-[clamp(0.85rem,1.1vw,1.05rem)] font-medium leading-relaxed opacity-80 md:mt-6"
                >
                  {slide.copy}
                </motion.p>

                <motion.a
                  variants={fadeVariants}
                  href={whatsappLink(
                    "Hello Kusoto Residence, I would like to reserve a stay.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] md:mt-7"
                >
                  Reserve the residence
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.6}
                    className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </motion.a>
              </motion.div>

              {/* Composition — desktop only */}
              <motion.div
                variants={fadeVariants}
                className="absolute right-[4%] top-[18%] z-30 hidden text-right md:block"
                style={{ color: textColor }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-60">
                  Composition
                </p>
                <p className="mt-3 max-w-[220px] font-display text-[clamp(1rem,1.5vw,1.4rem)] font-normal italic leading-tight opacity-80">
                  {slide.composition}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom row — safe-area aware */}
        <div
          className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-between px-5 pb-[max(1.5rem,calc(env(safe-area-inset-bottom)+0.75rem))] md:px-[4%] md:pb-7"
          style={{ color: textColor }}
        >
          <div className="flex items-baseline gap-2">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={state.index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-display text-[1.42em] font-semibold italic"
              >
                {String(state.index + 1).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] opacity-60">
              / 06
            </span>
          </div>

          <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous room"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 hover:bg-current/10 md:h-11 md:w-11"
              style={{
                borderColor: slide.light
                  ? "rgba(74,47,58,0.2)"
                  : "rgba(255,243,230,0.2)",
              }}
            >
              <ArrowLeft
                size={18}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-x-1 md:h-5 md:w-5"
              />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next room"
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 hover:bg-current/10 md:h-11 md:w-11"
              style={{
                borderColor: slide.light
                  ? "rgba(74,47,58,0.2)"
                  : "rgba(255,243,230,0.2)",
              }}
            >
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1 md:h-5 md:w-5"
              />
            </button>
          </div>

          {/* "Scroll to explore" — desktop only, mobile has real estate constraints */}
          <button
            type="button"
            onClick={() => scrollToId("#residence")}
            className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-60 transition-opacity hover:opacity-100 md:inline-flex"
          >
            Scroll to explore
            <ArrowDown size={13} strokeWidth={1.5} />
          </button>
        </div>

        {/* Intro overlay */}
        <AnimatePresence>
          {!introDone && !reduced && (
            <motion.div
              key="intro"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease: "easeInOut" }}
              onAnimationComplete={() => setIntroDone(true)}
              className="pointer-events-none absolute inset-0 z-[60] flex items-center justify-center bg-[#ede4d3]"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
                className="text-center"
              >
                <p className="font-display text-4xl font-light tracking-[-0.04em] text-ink md:text-6xl">
                  Kusoto
                </p>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-bronze">
                  Residence
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
