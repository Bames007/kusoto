"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../lib/site";

const WA_MSG = "Hello Kusoto Residence, I would like to enquire about a stay.";

export default function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          href={whatsappLink(WA_MSG)}
          target="_blank"
          rel="noreferrer"
          aria-label="Reserve on WhatsApp"
          className="fixed right-5 z-[60] inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory shadow-[0_14px_44px_rgba(42,31,21,.42)] transition-colors duration-300 hover:bg-bronze md:right-6 md:bottom-6"
          style={{
            bottom: "calc(5rem + env(safe-area-inset-bottom, 0px))",
          }}
        >
          <MessageCircle size={16} strokeWidth={1.5} aria-hidden />
          Reserve
        </motion.a>
      )}
    </AnimatePresence>
  );
}
