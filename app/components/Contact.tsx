"use client";

import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import ReservationComposer from "./ReservationComposer";
import { SITE, whatsappLink } from "../lib/site";

const MAP_EMBED =
  "https://maps.google.com/maps?q=Abuja,%20Nigeria&t=&z=12&ie=UTF8&iwloc=&output=embed";

const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Abuja%2C+Nigeria";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink text-ivory"
    >
      <div className="relative mx-auto max-w-[1500px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Editorial */}
          <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne/70">
              Reservations
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.75rem,6vw,5.5rem)] font-light leading-[0.9] tracking-[-0.04em] text-ivory">
              Your stay <em className="italic text-champagne">begins here.</em>
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-ivory/60 lg:text-lg">
              No forms, no waiting rooms. Send a note on WhatsApp or call
              directly — we will confirm availability and share the exact
              address.
            </p>
          </div>

          {/* Map */}
          <div className="order-2 relative h-[420px] sm:h-[480px] lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:h-auto lg:min-h-[600px] lg:self-stretch">
            <div className="group relative h-full overflow-hidden rounded-[24px] border border-ivory/10 lg:rounded-[28px]">
              <iframe
                title="Map of Abuja, Nigeria"
                src={MAP_EMBED}
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
                style={{
                  filter:
                    "invert(1) hue-rotate(180deg) brightness(0.85) contrast(1.1) saturate(0.7)",
                }}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              {/* Bottom veil for readability */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

              {/* Top-left pin */}
              <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2.5 rounded-full border border-ivory/15 bg-ink/70 px-3 py-1.5 backdrop-blur-md lg:left-5 lg:top-5 lg:gap-3 lg:px-4 lg:py-2">
                <span className="relative flex h-2 w-2 lg:h-2.5 lg:w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-champagne lg:h-2.5 lg:w-2.5" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory lg:text-[11px]">
                  Abuja, Nigeria
                </span>
              </div>

              {/* Bottom row */}
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 lg:inset-x-5 lg:bottom-5 lg:gap-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-ivory/50 lg:text-[10px]">
                    Coordinates
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-ivory lg:mt-1 lg:text-sm">
                    9.0765° N, 7.3986° E
                  </p>
                </div>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-ivory/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-md transition-colors hover:border-champagne hover:text-champagne lg:gap-2 lg:px-4 lg:py-2 lg:text-[10px]"
                >
                  <MapPin size={11} strokeWidth={1.5} />
                  Open map
                  <ArrowUpRight
                    size={11}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Composer + direct + meta */}
          <div className="order-3 lg:order-none lg:col-start-1 lg:row-start-2">
            <ReservationComposer />

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/50">
              <a
                href={whatsappLink(
                  "Hello Kusoto Residence, I would like to reserve a stay.",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-champagne"
              >
                <MessageCircle size={14} strokeWidth={1.5} />
                WhatsApp
              </a>
              <span className="h-3 w-px bg-ivory/15" />
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-champagne"
              >
                <Phone size={14} strokeWidth={1.5} />
                {SITE.phoneDisplay}
              </a>
            </div>

            <div className="mt-10 grid gap-6 border-t border-ivory/10 pt-6 text-sm sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/35">
                  Location
                </p>
                <p className="mt-2 text-ivory/70">{SITE.location}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/35">
                  Response
                </p>
                <p className="mt-2 text-ivory/70">
                  Usually within the hour · 07:00 — 22:00 WAT
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
