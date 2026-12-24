// "use client";

// import { useCallback, useEffect, useRef, useState } from "react";
// import Image from "next/image";

// /* ------------------------------------------------------------------ */
// /*  Rooms                                                              */
// /* ------------------------------------------------------------------ */

// type Room = {
//   word: string;
//   heading: string;
//   sub: string;
//   paragraph: string;
//   image: string;
//   alt: string;
//   text: "light" | "dark";
// };

// const ROOMS: Room[] = [
//   {
//     word: "Living",
//     heading: "The living room",
//     sub: "Linen, stone, and morning light",
//     paragraph:
//       "Low sofas, tall windows, and a floor that stays cool all afternoon. Sit anywhere; the light finds you.",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2600&q=85",
//     alt: "The living room at Kusoto Residence",
//     text: "dark",
//   },
//   {
//     word: "Bedroom",
//     heading: "The bedroom",
//     sub: "Soft landings. Long sleep.",
//     paragraph:
//       "Blackout linen, a fan that turns slowly, and a bed wide enough to lose an afternoon in.",
//     image:
//       "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=2600&q=85",
//     alt: "A bedroom at Kusoto Residence",
//     text: "dark",
//   },
//   {
//     word: "Terrace",
//     heading: "The terrace",
//     sub: "Abuja, softly lit.",
//     paragraph:
//       "Abuja on the horizon, softened by dusk. Coffee here in the morning, or something colder after ten.",
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2600&q=85",
//     alt: "The terrace view at Kusoto Residence",
//     text: "dark",
//   },
//   {
//     word: "Dining",
//     heading: "The dining room",
//     sub: "A table for eight, and no hurry.",
//     paragraph:
//       "A table for eight in dark wood. Long dinners, low light, and no hurry to clear the plates.",
//     image:
//       "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=2600&q=85",
//     alt: "The dining room at Kusoto Residence",
//     text: "light",
//   },
// ];

// const N = ROOMS.length;

// /* ------------------------------------------------------------------ */
// /*  Helpers                                                            */
// /* ------------------------------------------------------------------ */

// const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// const quadInOut = (t: number) =>
//   t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

// const smoothstep = (t: number) => t * t * (3 - 2 * t);

// // mix(quadratic in-out, smoothstep, .55)
// const easeMove = (t: number) => quadInOut(t) * 0.45 + smoothstep(t) * 0.55;

// // Minimap path: centres of the four rooms on a 300 × 200 plan.
// const MAP_POINTS: number[][] = [
//   [81, 144], // Living  (bottom-left)
//   [81, 56], // Bedroom (top-left)
//   [219, 56], // Terrace (top-right)
//   [219, 144], // Dining (bottom-right)
// ];

// const MAP_ROOMS: number[][] = [
//   [16, 104, 130, 80], // Living
//   [16, 16, 130, 80], // Bedroom
//   [154, 16, 130, 80], // Terrace
//   [154, 104, 130, 80], // Dining
// ];

// /* ------------------------------------------------------------------ */
// /*  CSS                                                                */
// /* ------------------------------------------------------------------ */

// const CSS = `
// @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Figtree:wght@300..900&display=swap');

// .br {
//   --u: clamp(.86px, min(100vw / 1440, 100vh / 800), 1.35px);
//   position: fixed;
//   inset: 0;
//   z-index: 60;
//   overflow: hidden;
//   background: #E8E5DB;
//   font-family: 'Figtree', system-ui, -apple-system, sans-serif;
//   font-weight: 500;
//   color: #000;
//   touch-action: none;
//   overscroll-behavior: none;
//   user-select: none;
//   -webkit-user-select: none;
//   cursor: grab;
// }
// .br.dragging { cursor: grabbing; }

// .br-stage { position: absolute; inset: 0; z-index: 0; }

// .br-layer {
//   position: absolute;
//   inset: 0;
//   will-change: transform;
//   backface-visibility: hidden;
// }

// .br-imgwrap {
//   position: absolute;
//   top: 0;
//   left: -15%;
//   width: 130%;
//   height: 100%;
//   will-change: transform;
// }

// .br-img {
//   object-fit: cover;
//   object-position: center;
//   -webkit-user-drag: none;
// }

// .br-ui {
//   position: absolute;
//   inset: 0;
//   z-index: 5;
//   pointer-events: none;
// }

// /* ---- logo ---- */

// .br-logo {
//   position: absolute;
//   left: calc(40 * var(--u));
//   top: calc(26 * var(--u));
//   font-family: 'Archivo', system-ui, sans-serif;
//   font-weight: 900;
//   font-stretch: 72%;
//   text-transform: uppercase;
//   line-height: .9;
//   letter-spacing: -.005em;
//   font-size: calc(34 * var(--u));
//   background: none;
//   border: 0;
//   padding: 0;
//   cursor: pointer;
//   pointer-events: auto;
// }

// /* ---- reserve button ---- */

// .br-reserve {
//   position: absolute;
//   right: calc(40 * var(--u));
//   top: calc(22 * var(--u));
//   height: calc(44 * var(--u));
//   padding: 0 calc(20 * var(--u));
//   border-radius: 99px;
//   border: 0;
//   background: #18191B;
//   color: #F5F4EE;
//   font-family: 'Archivo', system-ui, sans-serif;
//   font-weight: 800;
//   font-stretch: 92%;
//   font-size: calc(14.5 * var(--u));
//   cursor: pointer;
//   pointer-events: auto;
//   transition: background .25s cubic-bezier(.2,.7,.2,1);
// }
// .br-reserve:hover { background: #000; }

// /* ---- heading ---- */

// .br-head {
//   position: absolute;
//   left: calc(40 * var(--u));
//   top: calc(96 * var(--u));
//   width: calc(330 * var(--u));
//   pointer-events: none;
// }

// .br-head h1 {
//   font-family: 'Archivo', system-ui, sans-serif;
//   font-weight: 900;
//   font-stretch: 65%;
//   text-transform: uppercase;
//   line-height: .9;
//   letter-spacing: -.005em;
//   font-size: calc(74 * var(--u));
//   margin: 0;
//   animation: brIn .6s cubic-bezier(.2,.7,.2,1) both;
// }

// .br-head p {
//   font-size: calc(17.5 * var(--u));
//   line-height: 1.32;
//   max-width: calc(275 * var(--u));
//   margin: calc(12 * var(--u)) 0 0;
//   animation: brIn .6s cubic-bezier(.2,.7,.2,1) both;
//   animation-delay: .07s;
// }

// @keyframes brIn {
//   from { opacity: 0; transform: translateY(.35em); filter: blur(6px); }
//   to   { opacity: 1; transform: none;           filter: blur(0);   }
// }

// /* ---- minimap ---- */

// .br-map {
//   position: absolute;
//   right: calc(40 * var(--u));
//   top: calc(84 * var(--u));
//   width: calc(248 * var(--u));
//   aspect-ratio: 3 / 2;
//   border-radius: calc(16 * var(--u));
//   overflow: hidden;
//   background: #E8E5DB;
//   box-shadow: 0 3px 14px rgba(0,0,0,.18);
//   pointer-events: none;
// }
// .br-map svg { display: block; width: 100%; height: 100%; }

// /* ---- room chips ---- */

// .br-chips {
//   position: absolute;
//   left: 50%;
//   bottom: calc(28 * var(--u));
//   transform: translateX(-50%);
//   display: flex;
//   align-items: center;
//   gap: calc(6 * var(--u));
//   padding: calc(5 * var(--u));
//   background: rgba(245, 244, 238, .95);
//   border-radius: 99px;
//   pointer-events: auto;
// }

// .br-chip {
//   height: calc(40 * var(--u));
//   padding: 0 calc(20 * var(--u));
//   border: 0;
//   border-radius: 99px;
//   background: transparent;
//   color: #18191B;
//   font-family: 'Archivo', system-ui, sans-serif;
//   font-weight: 800;
//   font-stretch: 92%;
//   font-size: calc(14.5 * var(--u));
//   cursor: pointer;
//   white-space: nowrap;
//   transition: background .25s cubic-bezier(.2,.7,.2,1),
//               color .25s cubic-bezier(.2,.7,.2,1);
// }
// .br-chip:hover { background: rgba(24,25,27,.1); }
// .br-chip[aria-current="true"] { background: #18191B; color: #F5F4EE; }
// .br-chip[aria-current="true"]:hover { background: #18191B; }

// /* ---- hint ---- */

// .br-hint {
//   position: absolute;
//   left: 50%;
//   bottom: calc(92 * var(--u));
//   transform: translateX(-50%);
//   display: flex;
//   align-items: center;
//   gap: calc(10 * var(--u));
//   padding: calc(8 * var(--u)) calc(16 * var(--u));
//   border-radius: 99px;
//   background: rgba(24, 25, 27, .78);
//   color: #F5F4EE;
//   font-size: calc(14.5 * var(--u));
//   white-space: nowrap;
//   pointer-events: none;
//   animation: brFade .3s ease both;
// }
// @keyframes brFade { from { opacity: 0 } to { opacity: 1 } }

// .br-hint-d { display: inline; }
// .br-hint-m { display: none; }

// .br-key {
//   display: inline-block;
//   background: #F5F4EE;
//   color: #18191B;
//   border-radius: calc(6 * var(--u));
//   padding: calc(2 * var(--u)) calc(7 * var(--u));
//   font-family: 'Archivo', system-ui, sans-serif;
//   font-weight: 800;
//   font-size: calc(12 * var(--u));
//   letter-spacing: .02em;
// }

// /* ---- reserve panel ---- */

// .br-panel {
//   position: absolute;
//   right: calc(40 * var(--u));
//   top: calc(78 * var(--u));
//   width: calc(340 * var(--u));
//   background: #F5F4EE;
//   border-radius: calc(16 * var(--u));
//   padding: calc(22 * var(--u)) calc(24 * var(--u)) calc(24 * var(--u));
//   box-shadow: 0 14px 44px rgba(0, 0, 0, .28);
//   pointer-events: auto;
//   color: #000;
//   animation: brPanel .4s cubic-bezier(.2,.7,.2,1) both;
// }
// @keyframes brPanel {
//   from { opacity: 0; transform: translateY(-10px); }
//   to   { opacity: 1; transform: none; }
// }

// .br-panel h2 {
//   font-family: 'Archivo', system-ui, sans-serif;
//   font-weight: 900;
//   font-stretch: 65%;
//   text-transform: uppercase;
//   line-height: .9;
//   letter-spacing: -.005em;
//   font-size: calc(38 * var(--u));
//   margin: 0 0 calc(6 * var(--u));
// }

// .br-panel p {
//   font-size: calc(15.5 * var(--u));
//   line-height: 1.35;
//   margin: 0 0 calc(10 * var(--u));
// }

// .br-panel-sub { color: rgba(24,25,27,.65); }
// .br-panel-done { font-weight: 600; }

// .br-panel button {
//   margin-top: calc(6 * var(--u));
//   height: calc(44 * var(--u));
//   padding: 0 calc(20 * var(--u));
//   border: 0;
//   border-radius: 99px;
//   background: #18191B;
//   color: #F5F4EE;
//   font-family: 'Archivo', system-ui, sans-serif;
//   font-weight: 800;
//   font-stretch: 92%;
//   font-size: calc(14.5 * var(--u));
//   cursor: pointer;
//   transition: background .25s cubic-bezier(.2,.7,.2,1);
// }
// .br-panel button:hover { background: #000; }

// /* ---- focus ---- */

// .br button:focus-visible,
// .br-logo:focus-visible {
//   outline: 2.5px solid #18191B;
//   outline-offset: 3px;
// }

// /* ---- phones ---- */

// @media (max-width: 820px) {
//   .br { --u: clamp(.9px, 100vw / 400, 1.3px); }

//   .br-logo { left: 16px; top: 18px; font-size: 24px; }
//   .br-reserve { right: 12px; top: 10px; height: 40px; }

//   .br-head {
//     left: 16px;
//     top: 118px;
//     width: auto;
//     max-width: calc(100% - 160px);
//   }
//   .br-head h1 { font-size: 46px; }
//   .br-head p  { font-size: 15px; max-width: 230px; margin-top: 10px; }

//   .br-map { right: 12px; top: 60px; width: 132px; border-radius: 12px; }

//   .br-chips {
//     left: 0;
//     right: 0;
//     bottom: calc(12px + env(safe-area-inset-bottom));
//     transform: none;
//     justify-content: flex-start;
//     overflow-x: auto;
//     scrollbar-width: none;
//     padding: 6px 12px;
//     gap: 8px;
//     background: transparent;
//     border-radius: 0;
//   }
//   .br-chips::-webkit-scrollbar { display: none; }

//   .br-chip {
//     flex: 0 0 auto;
//     height: 44px;
//     padding: 0 18px;
//     background: #F5F4EE;
//   }
//   .br-chip[aria-current="true"] { background: #18191B; }

//   .br-hint {
//     bottom: calc(72px + env(safe-area-inset-bottom));
//     font-size: 14px;
//     padding: 8px 14px;
//   }
//   .br-hint-d { display: none; }
//   .br-hint-m { display: inline; }

//   .br-panel {
//     left: 12px;
//     right: 12px;
//     width: auto;
//     top: auto;
//     bottom: calc(12px + env(safe-area-inset-bottom));
//     max-height: 70vh;
//     overflow-y: auto;
//   }
//   .br-panel h2 { font-size: 34px; }
// }
// `;

// /* ------------------------------------------------------------------ */
// /*  Component                                                          */
// /* ------------------------------------------------------------------ */

// export default function RoomWalkthrough() {
//   const rootRef = useRef<HTMLElement | null>(null);
//   const stageRef = useRef<HTMLDivElement | null>(null);
//   const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const mapDotRef = useRef<SVGGElement | null>(null);

//   const keysRef = useRef({ w: false, s: false, a: false, d: false });
//   const posRef = useRef(0);
//   const lookRef = useRef(0);
//   const lookTargetRef = useRef(0);
//   const velRef = useRef(0);
//   const moveRef = useRef({ active: false, from: 0, to: 0, start: 0, dur: 0 });
//   const roomIdxRef = useRef(0);
//   const wheelLockRef = useRef(false);
//   const interactRef = useRef(0);

//   const [roomIndex, setRoomIndex] = useState(0);
//   const [hint, setHint] = useState(true);
//   const [panel, setPanel] = useState(false);
//   const [reserved, setReserved] = useState(false);

//   /* ---- interaction bookkeeping ---- */

//   const bump = useCallback(() => {
//     interactRef.current += 1;
//     if (interactRef.current >= 3) setHint(false);
//   }, []);

//   const startMove = useCallback((to: number, dur: number) => {
//     const from = posRef.current;
//     if (Math.abs(to - from) < 0.001) return;
//     moveRef.current = {
//       active: true,
//       from,
//       to,
//       start: performance.now(),
//       dur: Math.max(80, dur * 1000),
//     };
//     velRef.current = 0;
//   }, []);

//   const goTo = useCallback(
//     (i: number) => {
//       const hops = Math.abs(i - posRef.current);
//       const dur = Math.min(2.6, 0.75 + 0.55 * hops);
//       lookTargetRef.current = 0;
//       startMove(i, dur);
//       setPanel(false);
//       setHint(false);
//     },
//     [startMove],
//   );

//   /* ---- lock page scroll while mounted ---- */

//   useEffect(() => {
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     return () => {
//       document.body.style.overflow = prev;
//     };
//   }, []);

//   /* ---- reset "reserved" when the room changes ---- */

//   useEffect(() => {
//     setReserved(false);
//   }, [roomIndex]);

//   /* ---- render loop ---- */

//   useEffect(() => {
//     let raf = 0;
//     let last = performance.now();

//     const loop = (now: number) => {
//       const dt = Math.min(0.05, (now - last) / 1000);
//       last = now;

//       const m = moveRef.current;

//       if (m.active) {
//         const t = clamp((now - m.start) / m.dur, 0, 1);
//         posRef.current = m.from + (m.to - m.from) * easeMove(t);
//         if (t >= 1) {
//           m.active = false;
//           posRef.current = m.to;
//         }
//       } else {
//         const k = keysRef.current;
//         const dir = (k.w ? 1 : 0) - (k.s ? 1 : 0);

//         if (dir !== 0) {
//           velRef.current +=
//             (dir * 0.34 - velRef.current) * (1 - Math.exp(-7 * dt));
//         } else {
//           velRef.current *= Math.exp(-5 * dt);
//           if (Math.abs(velRef.current) < 0.002) velRef.current = 0;
//         }

//         posRef.current += velRef.current * dt;

//         // when the walk has almost stopped, ease into the nearest stop
//         if (dir === 0 && Math.abs(velRef.current) < 0.06) {
//           const near = Math.round(posRef.current);
//           const d = near - posRef.current;
//           if (Math.abs(d) > 0.0005) {
//             posRef.current += d * (1 - Math.exp(-4 * dt));
//           }
//         }

//         if (posRef.current < 0) {
//           posRef.current = 0;
//           velRef.current = 0;
//         }
//         if (posRef.current > N - 1) {
//           posRef.current = N - 1;
//           velRef.current = 0;
//         }
//       }

//       // A / D look
//       if (keysRef.current.a) {
//         lookTargetRef.current = clamp(lookTargetRef.current - 0.9 * dt, -1, 1);
//       }
//       if (keysRef.current.d) {
//         lookTargetRef.current = clamp(lookTargetRef.current + 0.9 * dt, -1, 1);
//       }

//       // look easing (rate 7)
//       lookRef.current +=
//         (lookTargetRef.current - lookRef.current) * (1 - Math.exp(-7 * dt));

//       // apply transforms
//       const W = window.innerWidth;
//       for (let i = 0; i < N; i++) {
//         const layer = layerRefs.current[i];
//         if (!layer) continue;

//         const off = i - posRef.current;
//         const scale = 1 + 0.06 * Math.min(1, Math.abs(off));

//         layer.style.transform = `translate3d(${(off * W).toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`;

//         const inner = imgRefs.current[i];
//         if (inner) {
//           inner.style.transform = `translate3d(${(-lookRef.current * 0.15 * W).toFixed(2)}px, 0, 0)`;
//         }
//       }

//       // minimap dot + cone
//       const p = clamp(posRef.current, 0, N - 1);
//       const i0 = Math.min(N - 2, Math.floor(p));
//       const f = p - i0;
//       const a = MAP_POINTS[i0];
//       const b = MAP_POINTS[i0 + 1];
//       const x = a[0] + (b[0] - a[0]) * f;
//       const y = a[1] + (b[1] - a[1]) * f;
//       const angle =
//         (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI +
//         lookRef.current * 110;

//       mapDotRef.current?.setAttribute(
//         "transform",
//         `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(1)})`,
//       );

//       // room index for UI
//       const idx = clamp(Math.round(posRef.current), 0, N - 1);
//       if (idx !== roomIdxRef.current) {
//         roomIdxRef.current = idx;
//         setRoomIndex(idx);
//       }

//       raf = requestAnimationFrame(loop);
//     };

//     raf = requestAnimationFrame(loop);
//     return () => cancelAnimationFrame(raf);
//   }, []);

//   /* ---- drag to look ---- */

//   useEffect(() => {
//     const stage = stageRef.current;
//     const root = rootRef.current;
//     if (!stage || !root) return;

//     let id: number | null = null;
//     let lastX = 0;
//     let moved = 0;

//     const down = (e: PointerEvent) => {
//       if (e.pointerType === "mouse" && e.button !== 0) return;
//       id = e.pointerId;
//       lastX = e.clientX;
//       moved = 0;
//       root.classList.add("dragging");
//     };

//     const move = (e: PointerEvent) => {
//       if (id === null || e.pointerId !== id) return;
//       const dx = e.clientX - lastX;
//       lastX = e.clientX;
//       moved += Math.abs(dx);

//       if (moved > 4) {
//         lookTargetRef.current = clamp(
//           lookTargetRef.current - (dx * 1.15) / (0.15 * window.innerWidth),
//           -1,
//           1,
//         );
//         bump();
//         setHint(false);
//       }
//     };

//     const up = (e: PointerEvent) => {
//       if (id === null || e.pointerId !== id) return;
//       id = null;
//       root.classList.remove("dragging");
//       // a tap on the scene closes the panel
//       if (moved <= 4) setPanel(false);
//     };

//     stage.addEventListener("pointerdown", down);
//     window.addEventListener("pointermove", move);
//     window.addEventListener("pointerup", up);
//     window.addEventListener("pointercancel", up);

//     return () => {
//       stage.removeEventListener("pointerdown", down);
//       window.removeEventListener("pointermove", move);
//       window.removeEventListener("pointerup", up);
//       window.removeEventListener("pointercancel", up);
//     };
//   }, [bump]);

//   /* ---- keyboard ---- */

//   useEffect(() => {
//     const KEYMAP: Record<string, "w" | "s" | "a" | "d"> = {
//       w: "w",
//       arrowup: "w",
//       s: "s",
//       arrowdown: "s",
//       a: "a",
//       arrowleft: "a",
//       d: "d",
//       arrowright: "d",
//     };

//     const kd = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         setPanel(false);
//         return;
//       }

//       const key = KEYMAP[e.key.toLowerCase()];
//       if (!key) return;

//       e.preventDefault();
//       keysRef.current[key] = true;

//       // walking cancels a programmatic move
//       if (moveRef.current.active && (key === "w" || key === "s")) {
//         moveRef.current.active = false;
//       }

//       bump();
//     };

//     const ku = (e: KeyboardEvent) => {
//       const key = KEYMAP[e.key.toLowerCase()];
//       if (key) keysRef.current[key] = false;
//     };

//     window.addEventListener("keydown", kd);
//     window.addEventListener("keyup", ku);
//     return () => {
//       window.removeEventListener("keydown", kd);
//       window.removeEventListener("keyup", ku);
//     };
//   }, [bump]);

//   /* ---- wheel to walk ---- */

//   useEffect(() => {
//     const onWheel = (e: WheelEvent) => {
//       e.preventDefault();
//       setHint(false);
//       bump();

//       if (wheelLockRef.current) return;

//       const dir = e.deltaY > 0 ? 1 : -1;
//       const cur = Math.round(posRef.current);
//       const next = clamp(cur + dir, 0, N - 1);

//       if (next !== cur) {
//         startMove(next, 1.0);
//         wheelLockRef.current = true;
//         window.setTimeout(() => {
//           wheelLockRef.current = false;
//         }, 420);
//       }
//     };

//     window.addEventListener("wheel", onWheel, { passive: false });
//     return () => window.removeEventListener("wheel", onWheel);
//   }, [bump, startMove]);

//   /* ---- render ---- */

//   const room = ROOMS[roomIndex];
//   const isLight = room.text === "light";
//   const textColor = isLight ? "#F5F4EE" : "#18191B";

//   return (
//     <section
//       ref={rootRef}
//       className="br"
//       aria-label="Kusoto Residence walkthrough"
//     >
//       <style>{CSS}</style>

//       {/* photo stage */}
//       <div className="br-stage" ref={stageRef}>
//         {ROOMS.map((r, i) => (
//           <div
//             key={r.word}
//             className="br-layer"
//             ref={(el) => {
//               layerRefs.current[i] = el;
//             }}
//             style={{ transform: `translate3d(${i * 100}vw, 0, 0)` }}
//           >
//             <div
//               className="br-imgwrap"
//               ref={(el) => {
//                 imgRefs.current[i] = el;
//               }}
//             >
//               <Image
//                 src={r.image}
//                 alt={r.alt}
//                 fill
//                 priority={i < 2}
//                 sizes="130vw"
//                 className="br-img"
//                 draggable={false}
//               />
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* interface */}
//       <div className="br-ui">
//         <button
//           type="button"
//           className="br-logo"
//           style={{ color: textColor }}
//           onClick={() => {
//             lookTargetRef.current = 0;
//             goTo(0);
//           }}
//           aria-label="Kusoto Residence, back to the living room"
//         >
//           Kusoto
//         </button>

//         <button
//           type="button"
//           className="br-reserve"
//           aria-expanded={panel}
//           onClick={() => {
//             setPanel((p) => !p);
//             setHint(false);
//           }}
//         >
//           Reserve
//         </button>

//         <div
//           className="br-head"
//           style={{ color: textColor }}
//           aria-live="polite"
//         >
//           <h1 key={`h-${roomIndex}`}>{room.heading}</h1>
//           <p key={`p-${roomIndex}`}>{room.paragraph}</p>
//         </div>

//         {!panel && (
//           <div className="br-map" aria-hidden="true">
//             <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">
//               <rect
//                 x="8"
//                 y="8"
//                 width="284"
//                 height="184"
//                 rx="18"
//                 fill="none"
//                 stroke="rgba(24,25,27,.22)"
//                 strokeWidth="2"
//               />
//               <line
//                 x1="150"
//                 y1="8"
//                 x2="150"
//                 y2="192"
//                 stroke="rgba(24,25,27,.1)"
//                 strokeWidth="2"
//               />
//               <line
//                 x1="8"
//                 y1="100"
//                 x2="292"
//                 y2="100"
//                 stroke="rgba(24,25,27,.1)"
//                 strokeWidth="2"
//               />

//               {MAP_ROOMS.map(([x, y, w, h], i) => (
//                 <rect
//                   key={i}
//                   x={x}
//                   y={y}
//                   width={w}
//                   height={h}
//                   rx="10"
//                   fill={
//                     i === roomIndex
//                       ? "rgba(216,242,60,.5)"
//                       : "rgba(24,25,27,.05)"
//                   }
//                   stroke="rgba(24,25,27,.18)"
//                   strokeWidth="1.5"
//                 />
//               ))}

//               <g ref={mapDotRef} transform="translate(81 144)">
//                 <path
//                   d="M0 0 L-26 -46 A53 53 0 0 1 26 -46Z"
//                   fill="rgba(24,25,27,.16)"
//                 />
//                 <circle
//                   r="8.5"
//                   fill="#18191B"
//                   stroke="#D8F23C"
//                   strokeWidth="3.5"
//                 />
//               </g>
//             </svg>
//           </div>
//         )}

//         {panel && (
//           <div className="br-panel" role="dialog" aria-label="Reserve a room">
//             <h2>{room.word}</h2>
//             <p className="br-panel-sub">{room.sub}</p>
//             <p>{room.paragraph}</p>

//             {reserved ? (
//               <p className="br-panel-done">
//                 We&rsquo;ll be in touch. Your note is with the house.
//               </p>
//             ) : (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setReserved(true);
//                   window.dispatchEvent(
//                     new CustomEvent("kusoto:reserve", {
//                       detail: { room: room.word },
//                     }),
//                   );
//                 }}
//               >
//                 Reserve this room
//               </button>
//             )}
//           </div>
//         )}

//         <div className="br-chips" role="group" aria-label="Rooms">
//           {ROOMS.map((r, i) => (
//             <button
//               key={r.word}
//               type="button"
//               className="br-chip"
//               aria-current={i === roomIndex ? "true" : undefined}
//               onClick={() => goTo(i)}
//             >
//               {r.word}
//             </button>
//           ))}
//         </div>

//         {hint && (
//           <div className="br-hint" role="status">
//             <span className="br-hint-d">
//               <span className="br-key">WASD</span> to walk. Drag to look around.
//             </span>
//             <span className="br-hint-m">Drag to look around</span>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Minus, Plus, RotateCcw, X } from "lucide-react";
import { whatsappLink } from "../lib/site";

type Dot = {
  id: string;
  x: number;
  y: number;
  title: string;
  text: string;
  price?: string;
  kind: "room" | "item";
  to?: number;
};

type Stop = {
  id: string;
  title: string;
  paragraph: string;
  image: string;
  alt: string;
  dots: Dot[];
};

const STOPS: Stop[] = [
  {
    id: "plan",
    title: "The plan",
    paragraph: "One address, six rooms. Pick a room and walk in.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
    alt: "Aerial view of Kusoto Residence",
    dots: [
      {
        id: "go-entry",
        x: 0.46,
        y: 0.72,
        title: "Arrival",
        text: "Walk in",
        kind: "room",
        to: 1,
      },
      {
        id: "go-living",
        x: 0.6,
        y: 0.58,
        title: "Living room",
        text: "Walk there",
        kind: "room",
        to: 2,
      },
      {
        id: "go-kitchen",
        x: 0.36,
        y: 0.52,
        title: "Kitchen",
        text: "Walk there",
        kind: "room",
        to: 3,
      },
      {
        id: "go-bedroom",
        x: 0.42,
        y: 0.36,
        title: "Bedroom",
        text: "Walk there",
        kind: "room",
        to: 4,
      },
      {
        id: "go-bath",
        x: 0.62,
        y: 0.42,
        title: "Bath",
        text: "Walk there",
        kind: "room",
        to: 5,
      },
      {
        id: "go-terrace",
        x: 0.72,
        y: 0.66,
        title: "Terrace",
        text: "Walk there",
        kind: "room",
        to: 6,
      },
    ],
  },
  {
    id: "entry",
    title: "Arrival",
    paragraph: "A gated address. A short walk from the road.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
    alt: "The entry at Kusoto Residence",
    dots: [
      {
        id: "gated",
        x: 0.32,
        y: 0.58,
        title: "Gated compound",
        text: "24-hour security. Off-street parking for two.",
        kind: "item",
      },
      {
        id: "to-living",
        x: 0.72,
        y: 0.55,
        title: "Walk to living",
        text: "",
        kind: "room",
        to: 2,
      },
    ],
  },
  {
    id: "living",
    title: "Living room",
    paragraph: "Linen, stone, and morning light.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    alt: "The living room at Kusoto Residence",
    dots: [
      {
        id: "living-room",
        x: 0.42,
        y: 0.55,
        title: "The living room",
        text: "Seats eight. Morning light from the terrace.",
        price: "From ₦180,000 / night",
        kind: "item",
      },
      {
        id: "tv",
        x: 0.68,
        y: 0.42,
        title: "Smart TV",
        text: "65-inch, streaming ready.",
        kind: "item",
      },
      {
        id: "to-kitchen",
        x: 0.82,
        y: 0.62,
        title: "Walk to kitchen",
        text: "",
        kind: "room",
        to: 3,
      },
    ],
  },
  {
    id: "kitchen",
    title: "Kitchen",
    paragraph: "A table for eight, and no hurry.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85",
    alt: "The kitchen at Kusoto Residence",
    dots: [
      {
        id: "kitchen",
        x: 0.45,
        y: 0.52,
        title: "Chef's kitchen",
        text: "Fully equipped. Gas hob, dishwasher, coffee.",
        price: "Included",
        kind: "item",
      },
      {
        id: "breakfast",
        x: 0.68,
        y: 0.58,
        title: "Breakfast service",
        text: "Fresh fruit, eggs, pastries. Delivered at 8am.",
        price: "₦25,000 / morning",
        kind: "item",
      },
      {
        id: "to-bedroom",
        x: 0.22,
        y: 0.62,
        title: "Walk to bedroom",
        text: "",
        kind: "room",
        to: 4,
      },
    ],
  },
  {
    id: "bedroom",
    title: "Primary suite",
    paragraph: "Soft landings. Long sleep.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    alt: "The primary suite at Kusoto Residence",
    dots: [
      {
        id: "primary",
        x: 0.48,
        y: 0.55,
        title: "Primary suite",
        text: "King bed. Egyptian cotton. Blackout curtains.",
        price: "From ₦280,000 / night",
        kind: "item",
      },
      {
        id: "extra-bed",
        x: 0.7,
        y: 0.62,
        title: "Extra bed",
        text: "Folded for a third guest.",
        price: "₦40,000 / night",
        kind: "item",
      },
      {
        id: "to-bath",
        x: 0.28,
        y: 0.58,
        title: "Walk to bath",
        text: "",
        kind: "room",
        to: 5,
      },
    ],
  },
  {
    id: "bath",
    title: "Bath",
    paragraph: "Stone, brass, and warm water.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1600&q=85",
    alt: "The bathroom at Kusoto Residence",
    dots: [
      {
        id: "tub",
        x: 0.42,
        y: 0.55,
        title: "Soaking tub",
        text: "Freestanding. Fills in four minutes.",
        kind: "item",
      },
      {
        id: "shower",
        x: 0.66,
        y: 0.48,
        title: "Walk-in shower",
        text: "Rain head. Heated floor.",
        kind: "item",
      },
      {
        id: "to-terrace",
        x: 0.8,
        y: 0.62,
        title: "Walk to terrace",
        text: "",
        kind: "room",
        to: 6,
      },
    ],
  },
  {
    id: "terrace",
    title: "Terrace",
    paragraph: "Abuja, softly lit.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
    alt: "The terrace at Kusoto Residence",
    dots: [
      {
        id: "terrace-dining",
        x: 0.44,
        y: 0.55,
        title: "Terrace dining",
        text: "Table for six. Overhead fan, string lights.",
        kind: "item",
      },
      {
        id: "garden",
        x: 0.68,
        y: 0.62,
        title: "Garden access",
        text: "Walled courtyard. Very quiet.",
        kind: "item",
      },
      {
        id: "to-plan",
        x: 0.22,
        y: 0.62,
        title: "Back to plan",
        text: "",
        kind: "room",
        to: 0,
      },
    ],
  },
];

const PLAN_POS: Record<number, { x: number; y: number }> = {
  0: { x: 0.5, y: 0.5 },
  1: { x: 0.46, y: 0.72 },
  2: { x: 0.6, y: 0.58 },
  3: { x: 0.36, y: 0.52 },
  4: { x: 0.42, y: 0.36 },
  5: { x: 0.62, y: 0.42 },
  6: { x: 0.72, y: 0.66 },
};

const FADE_MS = 700;
const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return mobile;
}

export default function RoomWalkthrough() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const [pos, setPos] = useState(0);
  const [locked, setLocked] = useState(false);
  const [openDot, setOpenDot] = useState<Dot | null>(null);
  const [panel, setPanel] = useState(false);
  const [booking, setBooking] = useState<Record<string, number>>({});
  const [confirmed, setConfirmed] = useState(false);
  const [look, setLook] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const drag = useRef<{
    x: number;
    y: number;
    horizontal: boolean | null;
  } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const stop = STOPS[pos];
  const bookingItems = Object.entries(booking)
    .map(([id, qty]) => ({ id, qty }))
    .filter((i) => i.qty > 0);
  const bookingCount = bookingItems.reduce((s, i) => s + i.qty, 0);

  const goTo = useCallback(
    (n: number) => {
      if (n === pos || locked) return;
      if (n < 0 || n >= STOPS.length) return;
      setLocked(true);
      setOpenDot(null);
      setPos(n);
      setLook(0);
      if (n > 0) setShowHint(true);
      window.setTimeout(() => setLocked(false), FADE_MS);
    },
    [pos, locked],
  );

  useEffect(() => {
    if (!showHint) return;
    const t = window.setTimeout(() => setShowHint(false), 4200);
    return () => window.clearTimeout(t);
  }, [showHint]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openDot) return setOpenDot(null);
        if (panel) return setPanel(false);
        if (pos > 0) goTo(0);
        return;
      }
      if (e.key === "w" || e.key === "W" || e.key === "ArrowUp") {
        e.preventDefault();
        if (pos > 0) goTo(pos - 1);
      }
      if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") {
        e.preventDefault();
        if (pos < STOPS.length - 1) goTo(pos + 1);
      }
      if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft") {
        e.preventDefault();
        setLook((l) => Math.max(-1, l - 0.25));
        setShowHint(false);
      }
      if (e.key === "d" || e.key === "D" || e.key === "ArrowRight") {
        e.preventDefault();
        setLook((l) => Math.min(1, l + 0.25));
        setShowHint(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pos, openDot, panel, goTo]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let accum = 0;
    const onWheel = (e: WheelEvent) => {
      if (panel) return;
      e.preventDefault();
      accum += e.deltaY;
      if (Math.abs(accum) > 180) {
        if (accum > 0 && pos < STOPS.length - 1) goTo(pos + 1);
        else if (accum < 0 && pos > 0) goTo(pos - 1);
        accum = 0;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [pos, goTo, panel]);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, horizontal: null };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (drag.current.horizontal === null) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        drag.current.horizontal = Math.abs(dx) > Math.abs(dy) * 1.2;
      }
    }
    if (drag.current.horizontal) {
      const sensitivity = Math.max(220, window.innerWidth * 0.55);
      setLook((l) => Math.max(-1, Math.min(1, l - dx / sensitivity)));
      setShowHint(false);
      drag.current.x = e.clientX;
      drag.current.y = e.clientY;
    }
  };
  const onPointerUp = () => {
    drag.current = null;
  };

  const addItem = (dot: Dot) => {
    setBooking((b) => ({ ...b, [dot.id]: (b[dot.id] || 0) + 1 }));
    setOpenDot(null);
    setConfirmed(false);
  };

  const setQty = (id: string, qty: number) => {
    setBooking((b) => {
      const next = { ...b };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  };

  const confirm = () => {
    const lines = bookingItems.map(({ id, qty }) => {
      const s = STOPS.find((st) => st.dots.some((d) => d.id === id));
      const d = s?.dots.find((x) => x.id === id);
      if (!d) return "";
      return `- ${d.title}${d.price ? ` (${d.price})` : ""} × ${qty}`;
    });
    const msg = `Hello Kusoto Residence, I would like to reserve:\n${lines.join("\n")}\nPlease confirm availability.`;
    window.open(whatsappLink(msg), "_blank", "noopener");
    setConfirmed(true);
    setBooking({});
  };

  const lookPx = reduced ? 0 : look * (isMobile ? 28 : 40);

  return (
    <section
      ref={sectionRef}
      aria-label="Walk through Kusoto Residence"
      className="relative h-[100svh] min-h-[600px] w-full select-none overflow-hidden bg-ink"
      style={{ touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={pos}
          initial={{ opacity: 0, scale: 1.06, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: FADE_MS / 1000, ease: EASE_LUX }
          }
          className="absolute inset-0"
          style={{ transform: `translateX(${-lookPx}px)` }}
        >
          <Image
            src={stop.image}
            alt={stop.alt}
            fill
            priority={pos === 0}
            sizes="100vw"
            className="object-cover"
            draggable={false}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />

          {stop.dots.map((dot, i) => {
            const isOpen = openDot?.id === dot.id;
            const isRoom = dot.kind === "room";
            return (
              <motion.button
                key={dot.id}
                type="button"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: isOpen ? 1.22 : 1 }}
                transition={{
                  duration: 0.35,
                  delay: 0.15 + i * 0.05,
                  ease: EASE_LUX,
                }}
                onClick={() => {
                  if (isRoom && dot.to !== undefined) goTo(dot.to);
                  else if (!isRoom) {
                    setOpenDot(dot);
                    setShowHint(false);
                  }
                }}
                style={{
                  position: "absolute",
                  left: `${dot.x * 100}%`,
                  top: `${dot.y * 100}%`,
                  transform: "translate(-50%, -50%)",
                }}
                className="group z-10"
                aria-label={isRoom ? `Walk to ${dot.title}` : dot.title}
              >
                {isRoom ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-2 text-[13px] font-semibold text-ink shadow-[0_3px_14px_rgba(0,0,0,.22)] transition-all group-hover:bg-ink group-hover:text-ivory md:py-1.5 md:text-[12px]">
                    <MapPin size={12} strokeWidth={1.6} />
                    {dot.title}
                  </span>
                ) : (
                  <span className="relative flex h-11 w-11 items-center justify-center">
                    <span className="absolute h-7 w-7 rounded-full bg-ivory shadow-[0_2px_12px_rgba(0,0,0,.45)] transition-transform group-hover:scale-110" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-ink" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Heading */}
      <div
        className="pointer-events-none absolute left-5 z-20 max-w-[260px] text-ivory sm:max-w-[320px] md:left-8 md:max-w-[380px]"
        style={{ top: "calc(4.5rem + env(safe-area-inset-top, 0px))" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={stop.id}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: EASE_LUX }}
          >
            <h2 className="font-display text-[28px] font-light leading-[0.95] tracking-[-0.03em] sm:text-4xl md:text-6xl md:leading-[0.92]">
              {stop.title}
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.4] text-ivory/85 sm:text-sm md:mt-4 md:text-base">
              {stop.paragraph}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimap (tablet and up) */}
      <AnimatePresence>
        {pos > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            onClick={() => goTo(0)}
            className="absolute right-8 z-20 hidden h-[110px] w-[165px] overflow-hidden rounded-2xl border border-ivory/25 shadow-[0_10px_30px_rgba(0,0,0,.4)] md:block"
            style={{ top: "calc(7rem + env(safe-area-inset-top, 0px))" }}
            aria-label="Back to plan"
          >
            <Image
              src={STOPS[0].image}
              alt=""
              fill
              sizes="165px"
              className="object-cover"
              draggable={false}
            />
            <span className="absolute inset-0 bg-black/20" />
            <span
              className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ivory bg-bronze shadow"
              style={{
                left: `${PLAN_POS[pos].x * 100}%`,
                top: `${PLAN_POS[pos].y * 100}%`,
              }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* "Your stay" button */}
      <button
        type="button"
        onClick={() => setPanel(true)}
        className="absolute left-5 z-30 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-ivory transition-colors hover:bg-bronze md:left-8 md:text-[12px]"
        style={{ top: "calc(1.25rem + env(safe-area-inset-top, 0px))" }}
      >
        Your stay
        {bookingCount > 0 && (
          <motion.span
            key={bookingCount}
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.35, 1] }}
            transition={{ duration: 0.45 }}
            className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-bronze px-1.5 text-[10px] font-bold text-ivory"
          >
            {bookingCount}
          </motion.span>
        )}
      </button>

      {/* Reset button */}
      {pos > 0 && (
        <button
          type="button"
          onClick={() => goTo(0)}
          className="absolute right-5 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-ink md:right-8"
          style={{ top: "calc(1.25rem + env(safe-area-inset-top, 0px))" }}
          aria-label="Back to plan"
        >
          <RotateCcw size={14} strokeWidth={1.8} />
        </button>
      )}

      {/* Chips (bottom, horizontal scroll) */}
      <div
        className="absolute inset-x-0 z-20 px-3"
        style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto rounded-full bg-ivory/10 p-1 pr-3 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STOPS.slice(1).map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i + 1)}
              className={`snap-center whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold transition-colors md:py-1.5 md:text-[12px] ${
                pos === i + 1
                  ? "bg-ink text-ivory"
                  : "text-ivory/80 hover:bg-ivory/20"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Hint */}
      <AnimatePresence>
        {showHint && pos > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 z-20 flex justify-center px-4"
            style={{ bottom: "calc(5rem + env(safe-area-inset-bottom, 0px))" }}
          >
            <div className="rounded-full bg-ink/80 px-4 py-2 text-center text-[12px] leading-tight text-ivory/90 backdrop-blur md:text-[12px]">
              <span className="hidden sm:inline">
                <kbd className="mr-2 rounded bg-ivory/20 px-2 py-0.5 font-mono text-[11px]">
                  W/S
                </kbd>
                to walk · drag to look around
              </span>
              <span className="sm:hidden">Drag to look around</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Open dot card */}
      <AnimatePresence>
        {openDot && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: isMobile ? 20 : 0 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: isMobile ? 12 : 0 }}
            transition={{ duration: 0.3, ease: EASE_LUX }}
            className={
              isMobile
                ? "fixed inset-x-4 z-40 rounded-2xl bg-ivory p-5 shadow-[0_10px_34px_rgba(0,0,0,.35)]"
                : "absolute z-30 w-[260px] rounded-2xl bg-ivory p-5 shadow-[0_10px_34px_rgba(0,0,0,.35)]"
            }
            style={
              isMobile
                ? {
                    bottom: "calc(5rem + env(safe-area-inset-bottom, 0px))",
                  }
                : {
                    left: `${openDot.x * 100}%`,
                    top: `${openDot.y * 100}%`,
                    transform: `translate(${
                      openDot.x > 0.6 ? "calc(-100% - 16px)" : "16px"
                    }, ${openDot.y < 0.4 ? "12px" : "calc(-100% - 16px)"})`,
                  }
            }
          >
            <button
              type="button"
              onClick={() => setOpenDot(null)}
              className="absolute right-3 top-3 text-ink/40 hover:text-ink"
              aria-label="Close"
            >
              <X size={16} />
            </button>
            <h3 className="font-display text-xl font-semibold leading-tight text-ink md:text-xl">
              {openDot.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {openDot.text}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3">
              {openDot.price && (
                <span className="font-display text-base font-semibold text-ink">
                  {openDot.price}
                </span>
              )}
              <button
                type="button"
                onClick={() => addItem(openDot)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-ivory transition-colors hover:bg-bronze md:py-2 md:text-[12px]"
              >
                Add to stay
                <Plus size={13} strokeWidth={1.8} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking panel */}
      <AnimatePresence>
        {panel && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPanel(false)}
              className="absolute inset-0 z-40 bg-black/50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE_LUX }}
              className="absolute right-0 top-0 z-50 flex h-full w-full max-w-[400px] flex-col bg-ivory shadow-2xl"
              style={{ touchAction: "pan-y", overscrollBehavior: "contain" }}
            >
              <div
                className="flex items-center justify-between border-b border-hairline px-6 py-5 md:px-8"
                style={{
                  paddingTop: "calc(1.25rem + env(safe-area-inset-top, 0px))",
                }}
              >
                <h3 className="font-display text-2xl font-light leading-tight text-ink md:text-3xl">
                  {confirmed ? "See you at the residence." : "Your stay"}
                </h3>
                <button
                  type="button"
                  onClick={() => setPanel(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-ink hover:text-ink"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              <div
                className="flex-1 overflow-y-auto px-6 py-6 md:px-8"
                style={{
                  paddingBottom:
                    "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
                }}
              >
                {confirmed ? (
                  <div>
                    <p className="leading-relaxed text-ink-soft">
                      Your note opens on WhatsApp with the items you selected.
                      We confirm availability within the hour.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmed(false);
                        setPanel(false);
                      }}
                      className="mt-6 rounded-full border border-ink/20 px-5 py-3 text-[13px] font-semibold text-ink transition-colors hover:border-bronze hover:text-bronze md:py-2.5 md:text-[12px]"
                    >
                      Start another
                    </button>
                  </div>
                ) : bookingItems.length === 0 ? (
                  <div>
                    <p className="leading-relaxed text-ink-soft">
                      Walk through the residence and tap a dot on anything that
                      looks good. Rooms, add-ons, or a note for the host.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPanel(false);
                        if (pos === 0) goTo(1);
                      }}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-semibold text-ivory transition-colors hover:bg-bronze md:py-2.5 md:text-[12px]"
                    >
                      Start walking
                      <ArrowRight size={14} strokeWidth={1.8} />
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-ink-soft">
                      {bookingItems.length}{" "}
                      {bookingItems.length === 1 ? "item" : "items"}
                    </p>

                    <div className="mt-6 divide-y divide-hairline border-y border-hairline">
                      {bookingItems.map(({ id, qty }) => {
                        const s = STOPS.find((st) =>
                          st.dots.some((d) => d.id === id),
                        );
                        const dot = s?.dots.find((d) => d.id === id);
                        if (!dot) return null;
                        return (
                          <div
                            key={id}
                            className="flex items-center justify-between gap-3 py-4"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-ink">
                                {dot.title}
                              </p>
                              {dot.price && (
                                <p className="mt-0.5 text-xs text-ink-soft">
                                  {dot.price}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setQty(id, qty - 1)}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink md:h-8 md:w-8"
                                aria-label={`Decrease ${dot.title}`}
                              >
                                <Minus size={14} strokeWidth={1.8} />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold text-ink">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(id, qty + 1)}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink md:h-8 md:w-8"
                                aria-label={`Increase ${dot.title}`}
                              >
                                <Plus size={14} strokeWidth={1.8} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={confirm}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[13px] font-semibold text-ivory transition-colors hover:bg-bronze md:py-3 md:text-[12px]"
                    >
                      Confirm via WhatsApp
                      <ArrowRight size={14} strokeWidth={1.8} />
                    </button>
                    <p className="mt-3 text-center text-[11px] text-ink-soft">
                      No payment taken on this site.
                    </p>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
