import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSalaryRange(
  min?: number | null,
  max?: number | null,
  currency = "INR"
): string {
  if (!min && !max) return "Compensation disclosed on shortlist";
  const fmt = (val: number) => {
    if (currency === "INR") {
      if (val >= 100000) return `₹${(val / 100000).toFixed(1).replace(/\.0$/, "")} LPA`;
      return `₹${val.toLocaleString("en-IN")}/mo`;
    }
    return `${currency} ${val.toLocaleString("en-US")}`;
  };
  if (min && max) return `${fmt(min)} – ${fmt(max)}`;
  if (min) return `From ${fmt(min)}`;
  return `Up to ${fmt(max!)}`;
}
