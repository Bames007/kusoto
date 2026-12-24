export const BASE_RATE_WEEKDAY = 180_000;
export const BASE_RATE_WEEKEND = 220_000;
export const CLEANING_FEE = 25_000;
export const WEEKLY_DISCOUNT_RATE = 0.1;
export const MIN_NIGHTS = 2;
export const MAX_NIGHTS = 30;
export const MONTHS_AHEAD = 12;

export function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function fromISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const a = fromISO(checkIn).getTime();
  const b = fromISO(checkOut).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function isWeekendNight(date: Date): boolean {
  const day = date.getDay();
  return day === 5 || day === 6; // Friday or Saturday night
}

export function getNightPrice(date: Date): number {
  return isWeekendNight(date) ? BASE_RATE_WEEKEND : BASE_RATE_WEEKDAY;
}

/**
 * Mock availability — replace with a real source in production:
 * - JSON: fetch('/bookings.json')
 * - iCal: https://www.airbnb.com/calendar/ical/<id>.ics
 * - Backend: GET /api/availability?from=...&to=...
 */
export function getBookedDates(): Set<string> {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();
  const set = new Set<string>();

  const add = (offset: number) => {
    const dt = new Date(y, m, d + offset);
    set.add(toISO(dt));
  };

  // A believable booked pattern over the next ~2 months
  [
    4, 5, 11, 12, 13, 19, 20, 25, 26, 27, 33, 34, 40, 41, 42, 48, 55, 56,
  ].forEach(add);

  return set;
}

export function isRangeAvailable(
  checkIn: string,
  checkOut: string,
  booked: Set<string>,
): boolean {
  const start = fromISO(checkIn);
  const end = fromISO(checkOut);
  for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
    if (booked.has(toISO(d))) return false;
  }
  return true;
}

export type StayPricing = {
  nights: number;
  weekdayNights: number;
  weekendNights: number;
  weekdaySubtotal: number;
  weekendSubtotal: number;
  subtotal: number;
  weeklyDiscount: number;
  cleaningFee: number;
  total: number;
  avgPerNight: number;
  available: boolean;
  tooShort: boolean;
  tooLong: boolean;
};

export function getStayPricing(
  checkIn: string,
  checkOut: string,
  booked: Set<string>,
): StayPricing {
  const nights = nightsBetween(checkIn, checkOut);
  const available = isRangeAvailable(checkIn, checkOut, booked);
  const tooShort = nights < MIN_NIGHTS;
  const tooLong = nights > MAX_NIGHTS;

  const start = fromISO(checkIn);
  let weekdayNights = 0;
  let weekendNights = 0;

  for (let i = 0; i < nights; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    if (isWeekendNight(d)) weekendNights += 1;
    else weekdayNights += 1;
  }

  const weekdaySubtotal = weekdayNights * BASE_RATE_WEEKDAY;
  const weekendSubtotal = weekendNights * BASE_RATE_WEEKEND;
  const subtotal = weekdaySubtotal + weekendSubtotal;

  const weeklyDiscount =
    nights >= 7 ? Math.round(subtotal * WEEKLY_DISCOUNT_RATE) : 0;

  const total = subtotal - weeklyDiscount + CLEANING_FEE;

  return {
    nights,
    weekdayNights,
    weekendNights,
    weekdaySubtotal,
    weekendSubtotal,
    subtotal,
    weeklyDiscount,
    cleaningFee: CLEANING_FEE,
    total,
    avgPerNight: nights > 0 ? Math.round(subtotal / nights) : 0,
    available,
    tooShort,
    tooLong,
  };
}

export function formatNaira(n: number): string {
  return "\u20A6" + n.toLocaleString("en-NG");
}

export function formatDateShort(iso: string): string {
  const d = fromISO(iso);
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function formatDateLong(iso: string): string {
  const d = fromISO(iso);
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const WEEKDAY_INITIALS = ["S", "M", "T", "W", "T", "F", "S"];
export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
