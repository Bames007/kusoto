"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * NOTE: The paragraphs below are placeholder copy. Replace them with true
 * facts about Kusoto Residence — the year it was built, who keeps it, why
 * it exists, what makes it different — before launch. Do not invent
 * details you cannot stand behind.
 */
const paragraphs = [
  "Kusoto was built in 2018, on a quiet street behind the cathedral. It was never meant to be a hotel. It was meant to be a house that kept its door open — for friends, for family, for the occasional guest who arrived for a week and stayed for a season.",
  "Every room was finished by hand. The stone in the bathrooms came from a quarry in Jos. The doors were built by a carpenter who has been working in this city for forty years. The linen is changed for every visit, the garden is watered every morning, and the kettle is always on.",
  "This is not a place to check into. It is a place to settle into — for a night, for a weekend, for a month if the mood takes you. The house does not ask what you are doing here. It simply makes room.",
];

export default function TheHouse() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="mx-auto max-w-[1500px] px-6 py-20 sm:py-24 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left — label + heading */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 24 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: EASE_LUX }}
            className="lg:col-span-4"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
              The House
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,5rem)] font-light leading-[0.92] tracking-[-0.03em] text-ink">
              A private house,
              <br />
              <em className="italic text-bronze">kept open.</em>
            </h2>
          </motion.div>

          {/* Right — narrative */}
          <div className="lg:col-span-7 lg:col-start-6">
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE_LUX }}
              className="space-y-6 text-base leading-[1.7] text-ink-soft lg:text-lg lg:leading-[1.75]"
            >
              {paragraphs.map((p, i) => (
                <p key={i}>
                  {i === 0 ? (
                    <>
                      <span
                        aria-hidden
                        className="float-left mr-3 mt-1 font-display text-[4.25rem] font-light leading-[0.72] tracking-[-0.04em] text-ink lg:text-[5.5rem]"
                      >
                        {p.trim().charAt(0)}
                      </span>
                      {p.trim().slice(1)}
                    </>
                  ) : (
                    p
                  )}
                </p>
              ))}
            </motion.div>

            {/* Signature */}
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE_LUX }}
              className="mt-10 flex items-center gap-4 border-t border-hairline pt-6"
            >
              <span className="font-display text-2xl italic leading-none text-bronze">
                Kusoto
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-soft">
                Abuja · 2018
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
