"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Preloader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1400;

    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        document.body.style.overflow = "";
        setTimeout(() => setDone(true), 180);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.7, ease: EASE_LUX }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ivory"
        >
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE_LUX }}
            className="font-display text-[clamp(3.5rem,10vw,8rem)] font-light leading-none tracking-[-0.04em] text-ink"
          >
            Kusoto
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 text-[10px] font-semibold uppercase tracking-[0.32em] text-bronze"
          >
            Residence
          </motion.p>

          <div className="mt-10 h-px w-24 overflow-hidden bg-ink/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-bronze"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
