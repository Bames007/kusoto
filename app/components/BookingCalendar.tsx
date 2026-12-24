"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  toISO,
  fromISO,
  isRangeAvailable,
  formatNaira,
  formatDateShort,
  isWeekendNight,
  WEEKDAY_INITIALS,
  MONTH_NAMES,
  MONTHS_AHEAD,
  BASE_RATE_WEEKDAY,
  MIN_NIGHTS,
} from "../lib/calendar";

type Props = {
  checkIn: string | null;
  checkOut: string | null;
  booked: Set<string>;
  onChange: (checkIn: string | null, checkOut: string | null) => void;
};

export default function BookingCalendar({
  checkIn,
  checkOut,
  booked,
  onChange,
}: Props) {
  // `today` starts null so the server never calls new Date().
  // It fills in on the first client tick via useEffect.
  const [today, setToday] = useState<Date | null>(null);
  const [monthOffset, setMonthOffset] = useState(0);
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
  }, []);

  const { monthLabel, cells } = useMemo(() => {
    if (!today) {
      return { monthLabel: "", cells: [] as (Date | null)[] };
    }
    const m = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
    const firstDow = m.getDay();
    const lastDay = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();

    const arr: (Date | null)[] = [];
    for (let i = 0; i < firstDow; i++) arr.push(null);
    for (let i = 1; i <= lastDay; i++) {
      arr.push(new Date(m.getFullYear(), m.getMonth(), i));
    }
    return {
      monthLabel: `${MONTH_NAMES[m.getMonth()]} ${m.getFullYear()}`,
      cells: arr,
    };
  }, [today, monthOffset]);

  const canPrev = monthOffset > 0;
  const canNext = monthOffset < MONTHS_AHEAD;

  const isDayDisabled = (date: Date) => {
    if (!today) return true;
    if (date < today) return true;
    if (booked.has(toISO(date))) return true;
    return false;
  };

  const canHoverTo = (date: Date): boolean => {
    if (!checkIn) return false;
    const iso = toISO(date);
    if (iso <= checkIn) return false;
    if (booked.has(iso)) return false;
    return isRangeAvailable(checkIn, iso, booked);
  };

  const handleClick = (date: Date) => {
    setErrorMsg(null);
    const iso = toISO(date);

    if (!checkIn || (checkIn && checkOut)) {
      onChange(iso, null);
      return;
    }

    if (iso <= checkIn) {
      onChange(iso, null);
      return;
    }

    if (!isRangeAvailable(checkIn, iso, booked)) {
      setErrorMsg("Those dates cross a booked night. Try a shorter range.");
      onChange(iso, null);
      return;
    }

    const nights =
      (fromISO(iso).getTime() - fromISO(checkIn).getTime()) /
      (1000 * 60 * 60 * 24);
    if (nights < MIN_NIGHTS) {
      setErrorMsg(`Minimum stay is ${MIN_NIGHTS} nights.`);
      onChange(checkIn, null);
      return;
    }

    onChange(checkIn, iso);
  };

  const rangeEnd = checkOut ?? hoverDate;

  const inRange = (iso: string) => {
    if (!checkIn || !rangeEnd) return false;
    return iso > checkIn && iso < rangeEnd;
  };

  const isStart = (iso: string) => iso === checkIn;
  const isEnd = (iso: string) => iso === checkOut;
  const isPreviewEnd = (iso: string) => !checkOut && iso === hoverDate;
  const todayISO = today ? toISO(today) : null;

  // Skeleton while today is being resolved on the client (one tick).
  if (!today) {
    return (
      <div className="space-y-3" aria-hidden>
        <div className="flex items-center justify-between">
          <div className="h-9 w-9 animate-pulse rounded-full bg-ivory/5" />
          <div className="flex flex-col items-center gap-1.5">
            <div className="h-4 w-32 animate-pulse rounded bg-ivory/5" />
            <div className="h-2.5 w-24 animate-pulse rounded bg-ivory/5" />
          </div>
          <div className="h-9 w-9 animate-pulse rounded-full bg-ivory/5" />
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={`wh-${i}`}
              className="h-4 animate-pulse rounded bg-ivory/5"
            />
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 35 }).map((_, i) => (
            <div
              key={`c-${i}`}
              className="aspect-square animate-pulse rounded-lg bg-ivory/5"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMonthOffset((o) => Math.max(0, o - 1))}
          disabled={!canPrev}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:border-ivory/15 disabled:hover:text-ivory/70"
          aria-label="Previous month"
        >
          <ChevronLeft size={15} strokeWidth={1.5} />
        </button>

        <div className="text-center">
          <p className="font-display text-lg font-medium leading-none text-ivory">
            {monthLabel}
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/40">
            From {formatNaira(BASE_RATE_WEEKDAY)} / night
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMonthOffset((o) => Math.min(MONTHS_AHEAD, o + 1))}
          disabled={!canNext}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:border-ivory/15 disabled:hover:text-ivory/70"
          aria-label="Next month"
        >
          <ChevronRight size={15} strokeWidth={1.5} />
        </button>
      </div>

      {/* Weekday labels */}
      <div className="mt-6 grid grid-cols-7 gap-1">
        {WEEKDAY_INITIALS.map((w, i) => (
          <div
            key={i}
            className="py-1 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/30"
          >
            {w}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((date, i) => {
          if (!date)
            return <div key={`empty-${i}`} className="aspect-square" />;

          const iso = toISO(date);
          const disabled = isDayDisabled(date);
          const start = isStart(iso);
          const end = isEnd(iso);
          const preview = isPreviewEnd(iso);
          const mid = inRange(iso);
          const todayFlag = todayISO !== null && iso === todayISO;
          const weekend = isWeekendNight(date);
          const selectable = !disabled && canHoverTo(date);

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onMouseEnter={() => {
                if (selectable || (checkIn && iso > checkIn)) {
                  if (canHoverTo(date)) setHoverDate(iso);
                  else setHoverDate(null);
                } else if (!checkIn && !disabled) {
                  setHoverDate(null);
                }
              }}
              onMouseLeave={() => setHoverDate(null)}
              onClick={() => handleClick(date)}
              className={[
                "relative aspect-square rounded-lg text-[13px] font-semibold transition-all duration-200",
                disabled ? "cursor-not-allowed text-ivory/15" : "",
                !disabled && !start && !end && !mid && !preview
                  ? weekend
                    ? "text-ivory hover:bg-ivory/10"
                    : "text-ivory/80 hover:bg-ivory/10"
                  : "",
                mid ? "bg-champagne/20 text-champagne" : "",
                start || end ? "bg-champagne text-ink" : "",
                preview && !mid && !end
                  ? "ring-1 ring-inset ring-champagne/50 text-champagne"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-label={`${date.toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}${disabled ? ", unavailable" : ""}`}
            >
              <span className="relative z-10">{date.getDate()}</span>
              {todayFlag && !start && !end && (
                <span
                  aria-hidden
                  className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-champagne/60"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/40">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-champagne" />
          Selected
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-champagne/40" />
          In range
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-ivory/20" />
          Booked
        </span>
      </div>

      {/* Error */}
      {errorMsg && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-champagne/30 bg-champagne/10 px-3 py-2 text-[12px] leading-relaxed text-champagne"
        >
          {errorMsg}
        </p>
      )}

      {/* Selection hint / clear */}
      {(checkIn || checkOut) && (
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ivory/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em]">
          <div className="flex flex-col gap-1 text-ivory/60">
            <span>
              Check-in{" "}
              <span className="text-ivory">
                {checkIn ? formatDateShort(checkIn) : "—"}
              </span>
            </span>
            <span>
              Check-out{" "}
              <span className="text-ivory">
                {checkOut ? formatDateShort(checkOut) : "select date"}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onChange(null, null);
              setErrorMsg(null);
            }}
            className="shrink-0 text-ivory/50 transition-colors hover:text-champagne"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
