"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    q: "When is check-in and check-out?",
    a: "Check-in is from 2pm. Check-out is by 11am. If you need an earlier arrival or a later departure, tell us — we will do our best, and confirm within the hour.",
  },
  {
    q: "Is a deposit required?",
    a: "A refundable security deposit of ₦100,000 is held for the stay. It is released within 72 hours of check-out, once the house has been inspected.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Free cancellation up to 7 days before check-in. Within 7 days, 50% of the total is refundable. Within 48 hours, the booking is non-refundable.",
  },
  {
    q: "Are children welcome?",
    a: "Yes. The residence is family-friendly. A cot and a high chair are available on request at no extra charge.",
  },
  {
    q: "Are pets allowed?",
    a: "Small, house-trained pets are welcome on request. A cleaning fee of ₦25,000 applies to any stay with a pet.",
  },
  {
    q: "Is parking available?",
    a: "Yes — secure off-street parking for two cars within the compound. The gate is manned twenty-four hours.",
  },
];

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function FAQ() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-cream">
      <div className="mx-auto max-w-[1500px] px-6 py-20 sm:py-24 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left — label + heading + footnote */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
              Questions
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.92] tracking-[-0.03em] text-ink">
              Before
              <br />
              <em className="italic text-bronze">you ask.</em>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-soft">
              The things most guests want to know before they book. If something
              is missing, send us a note — we usually reply within the hour.
            </p>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="border-t border-hairline">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <li key={i} className="border-b border-hairline">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      className="group flex w-full items-start justify-between gap-4 py-6 text-left sm:gap-6 sm:py-7"
                    >
                      <div className="flex flex-1 items-start gap-4">
                        <span
                          aria-hidden
                          className="mt-1 shrink-0 font-display text-base italic leading-none text-bronze/70 sm:text-lg"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base font-medium leading-snug text-ink transition-colors duration-300 group-hover:text-bronze lg:text-lg">
                          {faq.q}
                        </span>
                      </div>

                      <span className="relative mt-1 flex h-5 w-5 shrink-0 items-center justify-center">
                        <Plus
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden
                          className={`absolute text-bronze transition-all duration-300 ${
                            isOpen
                              ? "rotate-45 opacity-0"
                              : "rotate-0 opacity-100"
                          }`}
                        />
                        <Minus
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden
                          className={`absolute text-bronze transition-all duration-300 ${
                            isOpen
                              ? "rotate-0 opacity-100"
                              : "-rotate-45 opacity-0"
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { duration: 0.42, ease: EASE_LUX }
                          }
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-[2.25rem] pr-4 text-sm leading-[1.65] text-ink-soft sm:pl-[3.25rem] sm:pr-6 lg:text-base">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
