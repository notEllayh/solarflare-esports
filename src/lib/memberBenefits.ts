import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";

/** Accounts created on or before this date get the Founding Fan badge. Change it whenever you like. */
export const FOUNDING_FAN_CUTOFF = "2027-03-31T23:59:59Z";

export function isFoundingFan(user: User | null): boolean {
  if (!user) return false;
  return Date.parse(user.created_at) <= Date.parse(FOUNDING_FAN_CUTOFF);
}

export interface SavedJersey {
  size?: string;
  name?: string;
  number?: string;
}

export function getSavedJersey(user: User | null): SavedJersey | null {
  const s = user?.user_metadata?.saved_jersey;
  return s && typeof s === "object" ? (s as SavedJersey) : null;
}

export async function saveJersey(data: SavedJersey | null): Promise<void> {
  try {
    await supabase.auth.updateUser({ data: { saved_jersey: data } });
  } catch {
    /* ignore */
  }
}
