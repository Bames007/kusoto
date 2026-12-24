"use client";

import { motion } from "framer-motion";
import {
  ChefHat,
  Car,
  ShoppingBag,
  WashingMachine,
  Wine,
  BrushCleaning,
} from "lucide-react";

const services = [
  {
    icon: ChefHat,
    title: "Private chef",
    detail: "Breakfast, lunch, or dinner prepared in the residence.",
    price: "From ₦45,000",
  },
  {
    icon: Car,
    title: "Airport transfer",
    detail: "A driver waiting at arrivals, in a cooled car.",
    price: "₦30,000",
  },
  {
    icon: Wine,
    title: "Stocked fridge",
    detail: "Champagne, wine, water, and fruit on arrival.",
    price: "On request",
  },
  {
    icon: WashingMachine,
    title: "Laundry & pressing",
    detail: "Same-day service for stays of two nights or more.",
    price: "Included",
  },
  {
    icon: BrushCleaning,
    title: "Daily housekeeping",
    detail: "Turndown, fresh linen, quiet service.",
    price: "Included",
  },
  {
    icon: ShoppingBag,
    title: "Groceries run",
    detail: "We shop before you arrive — you tell us what you like.",
    price: "At cost",
  },
];

const reasons = [
  {
    num: "01",
    title: "Best rate",
    text: "Direct pricing, no platform fee.",
  },
  {
    num: "02",
    title: "A named host",
    text: "One person answers on WhatsApp, start to finish.",
  },
  {
    num: "03",
    title: "Flexible check-in",
    text: "We work around your flight.",
  },
  {
    num: "04",
    title: "Concierge on request",
    text: "Chef, driver, groceries — arranged before you land.",
  },
];

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_LUX } },
};

export default function Concierge() {
  return (
    <section className="relative bg-cream">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
            The house offers
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink">
            Everything, <em className="italic text-bronze">arranged.</em>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.65] text-ink-soft">
            The small things, handled. Tell us what you need before you arrive,
            and it will be waiting.
          </p>
        </div>

        {/* Services — simple 2-column list, no boxes */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-x-14 gap-y-9 sm:grid-cols-2 lg:mt-16 lg:gap-x-20"
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.title} variants={item} className="flex gap-4">
                <Icon
                  size={17}
                  strokeWidth={1.3}
                  className="mt-1 shrink-0 text-bronze"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-[15px] font-medium text-ink">
                      {s.title}
                    </p>
                    <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft/60">
                      {s.price}
                    </p>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-ink-soft">
                    {s.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Why book direct — quiet footnote strip */}
        <div className="mt-20 border-t border-hairline pt-10 lg:mt-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
            Why book direct
          </p>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
          >
            {reasons.map((r) => (
              <motion.div key={r.num} variants={item}>
                <p className="font-display text-[15px] italic leading-none text-bronze/70">
                  {r.num}
                </p>
                <p className="mt-3 text-[14px] font-medium text-ink">
                  {r.title}
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-soft">
                  {r.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
