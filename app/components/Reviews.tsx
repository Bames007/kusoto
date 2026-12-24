"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

// Replace these with verified guest reviews before launch.
const reviews = [
  {
    name: "A. Okafor",
    stay: "Stayed 4 nights",
    quote:
      "The kind of place that makes you cancel your plans. The light in the afternoon is unreal, and the residence feels genuinely private.",
  },
  {
    name: "C. Mensah",
    stay: "Stayed 3 nights",
    quote:
      "Every detail was considered. We arrived late, and check-in was effortless. The bed might be the most comfortable I have slept in.",
  },
  {
    name: "T. Adeyemi",
    stay: "Stayed 6 nights",
    quote:
      "Abuja can be loud. Kusoto is not. We worked from the dining table in the morning and had the whole city in view by evening.",
  },
  {
    name: "I. Bello",
    stay: "Stayed 2 nights",
    quote:
      "A beautiful, calm base. The team answered on WhatsApp within minutes and made the whole stay feel easy.",
  },
];

export default function Reviews() {
  const [featured, second, third, fourth] = reviews;

  const cardMotion = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-12%" },
    transition: {
      duration: 0.9,
      delay,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <section id="reviews" className="relative bg-cream py-28 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
              Guest Notes
            </p>
            <h2 className="mt-6 font-display text-[clamp(3rem,7vw,7rem)] font-light leading-[0.88] tracking-[-0.04em] text-ink">
              Words that <em className="italic text-bronze">linger.</em>
            </h2>
          </div>

          <p className="max-w-sm text-base leading-relaxed text-ink-soft">
            A stay is a feeling before it is a review. These are the notes we
            return to.
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {/* Featured — 2×2 on desktop */}
          <motion.article
            {...cardMotion(0)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-hairline bg-ink/[0.025] p-8 transition-colors duration-500 hover:border-bronze/40 lg:col-span-2 lg:row-span-2 lg:p-12"
          >
            <Quote
              size={120}
              strokeWidth={0.5}
              className="pointer-events-none absolute -right-2 -top-2 h-28 w-28 text-bronze/[0.08] lg:h-44 lg:w-44"
              aria-hidden
            />

            <div className="relative">
              <div className="flex gap-1 text-bronze">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} strokeWidth={1} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-8 lg:mt-10">
                <p className="font-display text-2xl font-light leading-[1.25] tracking-[-0.01em] text-ink lg:text-[2.5rem] lg:leading-[1.18]">
                  &ldquo;{featured.quote}&rdquo;
                </p>
              </blockquote>
            </div>

            <div className="relative mt-10 flex items-end justify-between gap-4 border-t border-hairline pt-6 lg:mt-16">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                  {featured.name}
                </p>
                <p className="mt-1 text-xs text-ink-soft">{featured.stay}</p>
              </div>
              <p className="font-display text-4xl font-light text-bronze/40 lg:text-5xl">
                01
              </p>
            </div>
          </motion.article>

          {/* Two stacked — 1 column each on desktop */}
          {[second, third].map((review, i) => (
            <motion.article
              key={review.name}
              {...cardMotion((i + 1) * 0.08)}
              className="flex flex-col justify-between rounded-[24px] border border-hairline bg-ink/[0.025] p-6 transition-colors duration-500 hover:border-bronze/40 lg:col-span-1 lg:p-8"
            >
              <div>
                <div className="flex gap-1 text-bronze">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      size={12}
                      strokeWidth={1}
                      fill="currentColor"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 lg:mt-6">
                  <p className="font-display text-lg font-light leading-[1.3] tracking-[-0.01em] text-ink lg:text-[1.35rem]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </blockquote>
              </div>
              <div className="mt-6 border-t border-hairline pt-4 lg:mt-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                  {review.name}
                </p>
                <p className="mt-1 text-xs text-ink-soft">{review.stay}</p>
              </div>
            </motion.article>
          ))}

          {/* Wide row — spans full width */}
          <motion.article
            {...cardMotion(0.24)}
            className="relative flex flex-col gap-6 overflow-hidden rounded-[24px] border border-hairline bg-ink/[0.025] p-6 transition-colors duration-500 hover:border-bronze/40 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8 lg:p-8"
          >
            <div className="flex items-center gap-4 lg:gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-bronze/30 bg-bronze/[0.08] lg:h-14 lg:w-14">
                <span className="font-display text-lg font-light text-bronze lg:text-xl">
                  {fourth.name.charAt(0)}
                </span>
              </div>
              <div className="shrink-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                  {fourth.name}
                </p>
                <p className="mt-1 text-xs text-ink-soft">{fourth.stay}</p>
              </div>
            </div>

            <blockquote className="lg:flex-1">
              <p className="font-display text-lg font-light leading-[1.3] tracking-[-0.01em] text-ink lg:text-[1.35rem]">
                &ldquo;{fourth.quote}&rdquo;
              </p>
            </blockquote>

            <div className="flex gap-1 text-bronze lg:shrink-0">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} strokeWidth={1} fill="currentColor" />
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
