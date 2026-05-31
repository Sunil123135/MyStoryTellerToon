import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes with conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format an integer credit balance with thin-space grouping. */
export function formatCredits(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}
