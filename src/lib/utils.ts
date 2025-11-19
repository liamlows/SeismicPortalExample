import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function formatUtc(date: Date): string {
  const pad = (n: number, width = 2) => String(n).padStart(width, "0");

  const year = date.getUTCFullYear();
  const month = pad(date.getUTCMonth() + 1);
  const day = pad(date.getUTCDate());

  return `${year}-${month}-${day}`;
}

export function getNowAndWeekAgoUtc() {
  const now = new Date();

  const weekAgo = new Date();
  weekAgo.setUTCDate(weekAgo.getUTCDate() - 7);

  return {
    now: formatUtc(now),
    weekAgo: formatUtc(weekAgo),
  };
}
