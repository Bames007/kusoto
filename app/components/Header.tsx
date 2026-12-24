"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useAnimation,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { lockScroll, scrollToId } from "../lib/scroll";
import { SITE, whatsappLink } from "../lib/site";
import { subscribeReserve } from "../lib/reserve";

const links = [
  { label: "The Residence", href: "#residence" },
  { label: "Guest Notes", href: "#reviews" },
  { label: "Reservations", href: "#contact" },
] as const;

const WA_MESSAGE =
  "Hello Kusoto Residence, I would like to enquire about a stay.";
const MENU_ID = "primary-menu";
const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  const lastScroll = useRef<number>(0);
  const pendingHref = useRef<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const basketAnim = useAnimation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    return subscribeReserve(() => {
      setCount((c) => c + 1);
      basketAnim.start({
        y: [0, 4, -3, 0],
        scaleX: [1, 1.18, 0.94, 1],
        scaleY: [1, 0.8, 1.1, 1],
        transition: { duration: 0.46, times: [0, 0.25, 0.6, 1] },
      });
    });
  }, [basketAnim]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const delta = latest - lastScroll.current;
    if (latest > 160 && delta > 4) setHidden(true);
    else if (delta < -4 || latest < 80) setHidden(false);
    lastScroll.current = latest;
  });

  const openMenu = useCallback(() => {
    pendingHref.current = null;
    setOpen(true);
    lockScroll(true);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    lockScroll(false);
  }, []);

  const go = useCallback(
    (href: string) => {
      if (open) {
        pendingHref.current = href;
        closeMenu();
      } else {
        scrollToId(href);
      }
    },
    [open, closeMenu],
  );

  const handleMenuExitComplete = useCallback(() => {
    if (pendingHref.current) {
      const href = pendingHref.current;
      pendingHref.current = null;
      requestAnimationFrame(() => scrollToId(href));
      return;
    }
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const root = menuRef.current;
    if (!root) return;
    const focusables = root.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const timer = window.setTimeout(() => first.focus(), 60);
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onTab);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onTab);
    };
  }, [open]);

  const headerMotion = reduce
    ? { duration: 0 }
    : { duration: 0.6, ease: EASE_LUXURY };

  const menuOverlay = (
    <AnimatePresence onExitComplete={handleMenuExitComplete}>
      {open && (
        <motion.div
          key="mobile-menu"
          id={MENU_ID}
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={
            reduce ? { duration: 0 } : { duration: 0.5, ease: EASE_LUXURY }
          }
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            backgroundColor: "#2a1f15",
            display: "flex",
            flexDirection: "column",
          }}
          className="px-6 pb-10 pt-28 text-ivory lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col justify-center gap-2"
          >
            {links.map((link, i) => (
              <motion.button
                key={link.href}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        delay: 0.1 + i * 0.07,
                        duration: 0.7,
                        ease: EASE_LUXURY,
                      }
                }
                onClick={() => go(link.href)}
                className="border-b border-ivory/10 py-6 text-left font-display text-6xl leading-[0.9] tracking-[-0.04em] transition-colors hover:text-champagne"
              >
                {link.label}
              </motion.button>
            ))}
          </nav>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : { delay: 0.35 }}
            className="grid grid-cols-2 gap-6 border-t border-ivory/10 pt-6 text-xs uppercase tracking-[0.18em] text-ivory/60"
          >
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-2 hover:text-champagne"
            >
              <Phone size={14} strokeWidth={1.5} aria-hidden />
              Call
            </a>
            <a
              href={whatsappLink(WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-champagne"
            >
              <MessageCircle size={14} strokeWidth={1.5} aria-hidden />
              WhatsApp
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={headerMotion}
        className="fixed inset-x-0 top-0 z-50 border-b border-hairline/80 bg-ivory/85 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 lg:px-10 lg:py-5">
          <button
            type="button"
            onClick={() => scrollToId("#top")}
            className="flex items-baseline gap-3 text-left"
            aria-label="Kusoto Residence — back to top"
          >
            <span className="font-display text-2xl leading-none tracking-[-0.04em] text-ink">
              Kusoto
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.32em] text-bronze sm:block">
              Residence
            </span>
          </button>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {links.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => go(link.href)}
                className="group relative text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft transition-colors duration-300 hover:text-bronze"
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-0 bg-bronze transition-all duration-500 group-hover:w-full"
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:text-bronze md:flex"
            >
              <Phone size={14} strokeWidth={1.5} aria-hidden />
              <span>{SITE.phoneDisplay}</span>
            </a>

            <motion.button
              type="button"
              data-kusoto-basket
              animate={basketAnim}
              onClick={() => {
                const msg =
                  count > 0
                    ? `Hello Kusoto Residence, I would like to reserve ${count} room${count > 1 ? "s" : ""}.`
                    : WA_MESSAGE;
                window.open(whatsappLink(msg), "_blank");
              }}
              aria-label={`Reservations, ${count} ${count === 1 ? "room" : "rooms"}`}
              className="relative inline-flex items-center gap-2 rounded-full border border-ink bg-ink px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:border-bronze hover:bg-bronze sm:px-4"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 6h16l-2 12H6L4 6z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 6c0-2 1.5-3 3-3s3 1 3 3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
              <span className="hidden sm:inline">Reserve</span>

              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.35, 1] }}
                  transition={{ duration: 0.42, times: [0, 0.45, 1] }}
                  className="absolute -right-1 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-ivory"
                >
                  {count}
                </motion.span>
              )}
            </motion.button>

            <button
              ref={triggerRef}
              type="button"
              onClick={open ? closeMenu : openMenu}
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-label={
                open ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 lg:hidden"
            >
              {open ? (
                <X size={18} strokeWidth={1.5} aria-hidden />
              ) : (
                <Menu size={18} strokeWidth={1.5} aria-hidden />
              )}
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: scrollYProgress }}
          aria-hidden
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-bronze"
        />
      </motion.header>

      {mounted && createPortal(menuOverlay, document.body)}
    </>
  );
}
