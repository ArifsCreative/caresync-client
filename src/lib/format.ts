import type { DoctorDay, VisitMode } from "./doctors";

export const modeLabels: Record<VisitMode, string> = { "in-person": "In person", online: "Online" };

const money = new Intl.NumberFormat("en-IN");

/** 1500 becomes ৳1,500. */
export function formatFee(amount: number) {
  return `৳${money.format(amount)}`;
}

/** "17:30" becomes "5:30 pm". */
export function formatTime(time: string) {
  const [hour = 0, minute = 0] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
}

/** "17:30" becomes 17.5. */
export function toHours(time: string) {
  const [hour = 0, minute = 0] = time.split(":").map(Number);
  return hour + minute / 60;
}

export function dhakaToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
}

export function addDays(date: string, days: number) {
  const moment = new Date(`${date}T00:00:00Z`);
  moment.setUTCDate(moment.getUTCDate() + days);
  return moment.toISOString().slice(0, 10);
}

/** The next seven dates, starting with today. */
export function comingWeek(today: string) {
  return Array.from({ length: 7 }, (_, index) => addDays(today, index));
}

/** "Sat 26 Dec" */
export function formatDate(date: string) {
  const parts = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  return parts.format(new Date(`${date}T00:00:00Z`)).replace(",", "");
}

/** "26 December 2026" */
export function formatLongDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

/** "2026-12" becomes "Dec 2026". */
export function formatMonth(month: string) {
  const parts = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
  return parts.format(new Date(`${month}-01T00:00:00Z`));
}

/** "Today", "Tomorrow" or "Sat 26 Dec". */
export function formatDay(date: string, today: string) {
  if (date === today) return "Today";
  if (date === addDays(today, 1)) return "Tomorrow";
  return formatDate(date);
}

/** "23 December 2026, 6:05 pm" in Dhaka. */
export function formatMoment(moment: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeStyle: "short",
    hour12: true,
    timeZone: "Asia/Dhaka",
  })
    .format(new Date(moment))
    .replace(/(?: at |, )0?(\d)/, ", $1");
}

export function countOpen(day: DoctorDay) {
  return day.slots.filter(({ open }) => open).length;
}

export function plural(count: number, one: string, many = `${one}s`) {
  return `${count} ${count === 1 ? one : many}`;
}
