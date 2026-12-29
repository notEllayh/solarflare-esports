import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";

/** Welcome perk: 10% off anything in the shop, one use, valid 30 days from sign-up. */
export const PERK_PERCENT = 10;
export const PERK_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

export type PerkStatus = "active" | "used" | "expired";

export interface WelcomePerk {
  status: PerkStatus;
  code: string;
  expiresAt: Date;
  daysLeft: number;
}

export function getWelcomePerk(user: User | null): WelcomePerk | null {
  if (!user) return null;
  const expires = new Date(user.created_at).getTime() + PERK_DAYS * DAY_MS;
  const used = user.user_metadata?.welcome_perk_used === true;
  const status: PerkStatus = used
    ? "used"
    : Date.now() > expires
      ? "expired"
      : "active";
  const code =
    "WELCOME10-" +
    user.id.replace(/[^a-z0-9]/gi, "").slice(0, 6).toUpperCase();
  return {
    status,
    code,
    expiresAt: new Date(expires),
    daysLeft: Math.max(0, Math.ceil((expires - Date.now()) / DAY_MS)),
  };
}

export async function markWelcomePerkUsed(): Promise<void> {
  try {
    await supabase.auth.updateUser({
      data: {
        welcome_perk_used: true,
        welcome_perk_used_at: new Date().toISOString(),
      },
    });
  } catch {
    /* ignore */
  }
}
