// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
// Device-local preferences (theme, text size, output mode). Never sent anywhere.
export const PREFS_KEY = "krb-translit-prefs-v1";
export const THEMES = ["auto", "light", "dark"];
export const SIZE_MIN = 14, SIZE_MAX = 30, SIZE_DEFAULT = 20;

export function normalizePrefs(raw) {
  const out = { theme: "auto", size: SIZE_DEFAULT, mode: "mixed" };
  if (!raw || typeof raw !== "object") return out;
  if (THEMES.includes(raw.theme)) out.theme = raw.theme;
  const size = Number(raw.size);
  if (Number.isFinite(size)) out.size = Math.min(SIZE_MAX, Math.max(SIZE_MIN, Math.round(size)));
  if (raw.mode === "mixed" || raw.mode === "all") out.mode = raw.mode;
  return out;
}
export function loadPrefs(storage) {
  try { return normalizePrefs(JSON.parse(storage?.getItem(PREFS_KEY) ?? "null")); } catch { return normalizePrefs(null); }
}
export function savePrefs(storage, prefs) {
  try { storage?.setItem(PREFS_KEY, JSON.stringify(normalizePrefs(prefs))); return true; } catch { return false; }
}
export function nextTheme(theme) { return THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]; }
