"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Bath,
  BedDouble,
  CarFront,
  ShieldCheck,
  Tv,
  Utensils,
  Wifi,
  Wind,
} from "lucide-react";

const VIEW_IMAGE =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=85";
const DETAIL_1 =
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=85";
const DETAIL_2 =
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85";
const DETAIL_3 =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85";
const DETAIL_4 =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85";

const stats = [
  { value: "3", label: "Bedrooms" },
  { value: "4", label: "Bathrooms" },
  { value: "6", label: "Guests" },
];

const amenities = [
  {
    icon: BedDouble,
    label: "Bedrooms",
    detail: "Three calm, generously sized rooms with considered linen.",
  },
  {
    icon: Bath,
    label: "Bathrooms",
    detail: "Four bathrooms, finished in stone and warm brass.",
  },
  {
    icon: Wifi,
    label: "Connectivity",
    detail: "High-speed Wi-Fi throughout, for work or for nothing.",
  },
  {
    icon: Wind,
    label: "Climate",
    detail: "Quiet air conditioning in every living and sleeping space.",
  },
  {
    icon: CarFront,
    label: "Parking",
    detail: "Secure off-street parking within the residence.",
  },
  {
    icon: ShieldCheck,
    label: "Privacy",
    detail: "A gated address with discreet, responsive support.",
  },
  {
    icon: Tv,
    label: "Living",
    detail: "A generous lounge with a large screen and soft lighting.",
  },
  {
    icon: Utensils,
    label: "Kitchen",
    detail: "A fully equipped kitchen for long, unhurried breakfasts.",
  },
];

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

const statsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const statItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_LUX } },
};

const amenitiesContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const amenityItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_LUX } },
};

const plateItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_LUX } },
};

export default function Residence() {
  const viewRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: viewRef,
    offset: ["start end", "end start"],
  });

  const viewY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const viewScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <section id="residence" className="relative overflow-hidden bg-ivory">
      {/* ── Header + stats rail ─────────────────────────────── */}
      <div className="mx-auto max-w-[1500px] px-6 pt-20 lg:px-10 lg:pt-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
              The Residence
            </p>
            <h2 className="mt-6 font-display text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.88] tracking-[-0.04em] text-ink">
              Space to
              <br />
              <em className="italic text-bronze">exhale.</em>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-base leading-relaxed text-ink-soft lg:text-lg">
              Kusoto is not a hotel. It is a private residence with the
              proportions of a home and the discipline of a considered stay.
              Come for a few nights, or for a season.
            </p>
          </div>
        </div>

        <motion.div
          variants={statsContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-3 border-t border-hairline lg:mt-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={statItem}
              className={`px-3 py-6 sm:px-6 sm:py-8 ${
                i < stats.length - 1 ? "border-r border-hairline" : ""
              }`}
            >
              <p className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-light leading-none tracking-[-0.03em] text-ink">
                {stat.value}
              </p>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-soft">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── The view — full-bleed cinematic ────────────────── */}
      <div
        ref={viewRef}
        className="relative mt-16 h-[70svh] min-h-[420px] overflow-hidden sm:h-[80svh] lg:mt-24 lg:min-h-[560px]"
      >
        <motion.div
          style={reduce ? undefined : { y: viewY, scale: viewScale }}
          className="absolute inset-0"
        >
          <Image
            src={VIEW_IMAGE}
            alt="The view from Kusoto Residence across Abuja"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-12">
          <div className="mx-auto flex max-w-[1500px] items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne/80">
                The view
              </p>
              <p className="mt-3 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-light leading-[0.92] tracking-[-0.03em] text-ivory">
                Abuja, softly lit.
              </p>
            </div>
            <p className="hidden text-right text-[10px] font-semibold uppercase tracking-[0.24em] text-champagne/60 md:block">
              Coordinates
              <br />
              <span className="mt-1 block normal-case tracking-normal text-ivory/80">
                9.0765° N · 7.3986° E
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Amenities — editorial numbered index ───────────── */}
      <div className="mx-auto max-w-[1500px] px-6 py-16 sm:py-24 lg:px-10 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
              Details
            </p>
            <h3 className="mt-5 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-ink">
              Everything you need.
              <br />
              <em className="italic text-bronze">Nothing you don&apos;t.</em>
            </h3>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-ink-soft">
              The residence is finished in warm neutral tones, natural stone and
              soft brass. The intent is quiet: no visual noise, no unnecessary
              rules, no reason to leave until you want to.
            </p>
          </div>
        </div>

        <motion.div
          variants={amenitiesContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-x-12 border-t border-hairline sm:mt-16 md:grid-cols-2"
        >
          {amenities.map((amenity, i) => {
            const Icon = amenity.icon;
            return (
              <motion.div
                key={amenity.label}
                variants={amenityItem}
                className="border-b border-hairline py-7 sm:py-8"
              >
                <span className="font-display text-xl italic leading-none text-bronze/70 sm:text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-3 flex items-center gap-2.5">
                  <Icon
                    size={16}
                    strokeWidth={1.4}
                    className="shrink-0 text-bronze"
                  />
                  <p className="text-[15px] font-medium text-ink sm:text-base">
                    {amenity.label}
                  </p>
                </div>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
                  {amenity.detail}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* ── Gallery — museum plates ─────────────────────────── */}
      <div className="mx-auto max-w-[1500px] px-6 pb-16 sm:pb-24 lg:px-10 lg:pb-32">
        {/* Plate I */}
        <motion.div
          variants={plateItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
            <Image
              src={DETAIL_1}
              alt="A bedroom at Kusoto Residence"
              fill
              sizes="(min-width: 1024px) 92vw, 100vw"
              className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
            />
          </div>
          <div className="mt-3 flex items-baseline gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] sm:mt-4">
            <span className="text-bronze/70">Plate I</span>
            <span className="text-ink-soft">Bedroom</span>
          </div>
        </motion.div>

        {/* Plates II & III — offset pair */}
        <div className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-12 md:gap-6 lg:mt-20 lg:gap-8">
          <motion.div
            variants={plateItem}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-5"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={DETAIL_2}
                alt="A bathroom at Kusoto Residence"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-baseline gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] sm:mt-4">
              <span className="text-bronze/70">Plate II</span>
              <span className="text-ink-soft">Bath</span>
            </div>
          </motion.div>

          <motion.div
            variants={plateItem}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-7 md:pt-16 lg:pt-24"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={DETAIL_3}
                alt="A living area at Kusoto Residence"
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-baseline gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] sm:mt-4">
              <span className="text-bronze/70">Plate III</span>
              <span className="text-ink-soft">Living</span>
            </div>
          </motion.div>
        </div>

        {/* Plate IV — closing */}
        <motion.div
          variants={plateItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 sm:mt-16 lg:mt-20"
        >
          <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
            <Image
              src={DETAIL_4}
              alt="An exterior view of the residence"
              fill
              sizes="(min-width: 1024px) 92vw, 100vw"
              className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
            />
          </div>
          <div className="mt-3 flex items-baseline gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] sm:mt-4">
            <span className="text-bronze/70">Plate IV</span>
            <span className="text-ink-soft">Exterior</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
