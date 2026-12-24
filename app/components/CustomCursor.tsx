"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="hover"]';

export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const target = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const posInit = useRef(false);

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setMounted(true);
    document.documentElement.style.cursor = "none";

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!posInit.current) {
        dotPos.current.x = e.clientX;
        dotPos.current.y = e.clientY;
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        posInit.current = true;
      }
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && el.closest(INTERACTIVE_SELECTOR)) setInteractive(true);
    };
    const onOut = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && el.closest(INTERACTIVE_SELECTOR)) setInteractive(false);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let raf = 0;

    const tick = () => {
      dotPos.current.x = lerp(dotPos.current.x, target.current.x, 0.35);
      dotPos.current.y = lerp(dotPos.current.y, target.current.y, 0.35);
      ringPos.current.x = lerp(ringPos.current.x, target.current.x, 0.14);
      ringPos.current.y = lerp(ringPos.current.y, target.current.y, 0.14);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      document.documentElement.style.cursor = "";
      setMounted(false);
    };
  }, [reduce]);

  if (!mounted) return null;

  return (
    <>
      {/* Dot — fast, inverts via difference blend */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[300] h-2 w-2 rounded-full"
        style={{
          background: "#fff",
          mixBlendMode: "difference",
          opacity: visible ? 1 : 0,
          transition: "opacity 220ms ease, transform 60ms linear",
          willChange: "transform, opacity",
        }}
      />

      {/* Ring — trails behind, bronze, expands on interactive */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[300]"
        style={{ willChange: "transform" }}
      >
        <div
          className="h-10 w-10 rounded-full"
          style={{
            border: `1.5px solid ${interactive ? "#c9a87c" : "rgba(201,168,124,0.45)"}`,
            background: interactive ? "rgba(201,168,124,0.10)" : "transparent",
            transform: `scale(${interactive ? 1.5 : 1})`,
            transition:
              "transform 380ms cubic-bezier(0.22,1,0.36,1), border-color 300ms ease, background 300ms ease, opacity 220ms ease",
            opacity: visible ? 1 : 0,
          }}
        />
      </div>
    </>
  );
}
