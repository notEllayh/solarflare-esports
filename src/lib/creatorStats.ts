import type { Creator } from "../data/siteData";

// "130,000" -> 130000, "1.3K" -> 1300, "2M" -> 2000000
export function parseFollowers(v: string): number {
  const m = v.trim().match(/^([0-9][0-9,]*\.?[0-9]*)\s*([kKmM]?)/);
  if (!m) return 0;
  const n = parseFloat(m[1].replace(/,/g, ""));
  const unit = m[2].toLowerCase();
  const mult = unit === "m" ? 1_000_000 : unit === "k" ? 1_000 : 1;
  return Math.round(n * mult);
}

// 245300 -> "245K", 8400 -> "8.4K", 1500000 -> "1.5M"
export function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 10_000) return `${Math.round(n / 1_000)}K`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}

export const totalFollowers = (c: Creator) =>
  c.socials.reduce((sum, s) => sum + parseFollowers(s.followers), 0);
