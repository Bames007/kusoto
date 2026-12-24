"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import BookingCalendar from "./BookingCalendar";
import { whatsappLink } from "../lib/site";
import {
  getBookedDates,
  getStayPricing,
  formatNaira,
  formatDateLong,
  MIN_NIGHTS,
  type StayPricing,
} from "../lib/calendar";

const occasions = [
  "A quiet escape",
  "A celebration",
  "A working week",
  "A family stay",
];

export default function ReservationComposer() {
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState(occasions[0]);

  // Booked dates must be read client-side only — getBookedDates() calls
  // new Date(), which Next 16's cacheComponents rejects during prerender.
  const [booked, setBooked] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    setBooked(getBookedDates());
  }, []);

  const pricing: StayPricing | null = useMemo(() => {
    if (!checkIn || !checkOut) return null;
    return getStayPricing(checkIn, checkOut, booked);
  }, [checkIn, checkOut, booked]);

  const valid =
    !!pricing && pricing.available && !pricing.tooShort && !pricing.tooLong;

  const message = useMemo(() => {
    const header =
      "Hello Kusoto Residence, I would like to enquire about a stay.";
    if (!valid || !pricing || !checkIn || !checkOut) {
      return header;
    }
    return [
      header,
      "",
      `Check-in: ${formatDateLong(checkIn)}`,
      `Check-out: ${formatDateLong(checkOut)}`,
      `Nights: ${pricing.nights}`,
      `Guests: ${guests}`,
      `Occasion: ${occasion}`,
      "",
      `Estimated total: ${formatNaira(pricing.total)}`,
      "",
      "Please confirm availability.",
    ].join("\n");
  }, [valid, pricing, checkIn, checkOut, guests, occasion]);

  return (
    <div className="border border-ivory/10 bg-ivory/[0.03] p-6 backdrop-blur-sm lg:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-champagne/70">
        Reservation note
      </p>
      <p className="mt-3 font-display text-3xl leading-none tracking-[-0.02em] text-ivory">
        Compose your stay.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ivory/50">
        Pick your nights. We&apos;ll open WhatsApp with your note ready to send.
      </p>

      {/* Calendar */}
      <div className="mt-8">
        <BookingCalendar
          checkIn={checkIn}
          checkOut={checkOut}
          booked={booked}
          onChange={(ci, co) => {
            setCheckIn(ci);
            setCheckOut(co);
          }}
        />
      </div>

      {/* Guests stepper */}
      <div className="mt-8 space-y-6 border-t border-ivory/10 pt-6">
        <Stepper
          label="Guests"
          value={guests}
          min={1}
          max={6}
          onChange={setGuests}
        />

        {/* Occasion pills */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/40">
            Occasion
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {occasions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOccasion(item)}
                className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                  occasion === item
                    ? "border-champagne bg-champagne text-ink"
                    : "border-ivory/15 text-ivory/60 hover:border-ivory/40 hover:text-ivory"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      {pricing && checkIn && checkOut && (
        <div className="mt-8 border-t border-ivory/10 pt-6">
          <div className="flex items-baseline justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/40">
              {pricing.nights} {pricing.nights === 1 ? "night" : "nights"} ·{" "}
              {guests} {guests === 1 ? "guest" : "guests"}
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/40">
              avg {formatNaira(pricing.avgPerNight)} / night
            </p>
          </div>

          <dl className="mt-4 space-y-2 text-sm">
            {pricing.weekdayNights > 0 && (
              <div className="flex justify-between text-ivory/60">
                <dt>
                  {pricing.weekdayNights} × weekday night
                  {pricing.weekdayNights > 1 ? "s" : ""}
                </dt>
                <dd>{formatNaira(pricing.weekdaySubtotal)}</dd>
              </div>
            )}
            {pricing.weekendNights > 0 && (
              <div className="flex justify-between text-ivory/60">
                <dt>
                  {pricing.weekendNights} × weekend night
                  {pricing.weekendNights > 1 ? "s" : ""}
                </dt>
                <dd>{formatNaira(pricing.weekendSubtotal)}</dd>
              </div>
            )}
            {pricing.weeklyDiscount > 0 && (
              <div className="flex justify-between text-champagne">
                <dt>Weekly discount (10%)</dt>
                <dd>−{formatNaira(pricing.weeklyDiscount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-ivory/60">
              <dt>Cleaning fee</dt>
              <dd>{formatNaira(pricing.cleaningFee)}</dd>
            </div>
          </dl>

          <div className="mt-4 flex items-baseline justify-between border-t border-ivory/10 pt-4">
            <p className="font-display text-lg text-ivory">Total</p>
            <p className="font-display text-2xl leading-none text-ivory">
              {formatNaira(pricing.total)}
            </p>
          </div>

          {!pricing.available && (
            <p className="mt-3 text-[12px] leading-relaxed text-champagne">
              One or more nights in this range is already booked. Try a
              different window.
            </p>
          )}
          {pricing.available && pricing.tooShort && (
            <p className="mt-3 text-[12px] leading-relaxed text-champagne">
              Minimum stay is {MIN_NIGHTS} nights.
            </p>
          )}
        </div>
      )}

      {/* CTA */}
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
        aria-disabled={!valid}
        onClick={(e) => {
          if (!valid) e.preventDefault();
        }}
        className={`group mt-8 inline-flex w-full items-center justify-between rounded-full px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-500 ${
          valid
            ? "bg-ivory text-ink hover:bg-champagne"
            : "cursor-not-allowed bg-ivory/20 text-ivory/40"
        }`}
      >
        {valid ? "Send on WhatsApp" : "Select your nights first"}
        <ArrowUpRight
          size={16}
          strokeWidth={1.5}
          className={
            valid
              ? "transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              : ""
          }
        />
      </a>

      <p className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-ivory/30">
        No payment taken on this site
      </p>
    </div>
  );
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/40">
        {label}
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne disabled:opacity-25 disabled:hover:border-ivory/15 disabled:hover:text-ivory/70"
          aria-label={`Decrease ${label}`}
        >
          <Minus size={14} strokeWidth={1.5} />
        </button>

        <span className="w-8 text-center font-display text-2xl leading-none text-ivory">
          {value}
        </span>

        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne disabled:opacity-25 disabled:hover:border-ivory/15 disabled:hover:text-ivory/70"
          aria-label={`Increase ${label}`}
        >
          <Plus size={14} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
