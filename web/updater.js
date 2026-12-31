// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai
// Update check against the public GitHub Releases API (no account, no telemetry, nothing personal sent).
// Never blocks startup; silent when offline; retries with backoff when the connection returns.
import { APP_VERSION } from "./version.js";

export const RELEASES_API = "https://api.github.com/repos/khemraj73-coder/nepali-translit/releases/latest";
const SKIP_KEY = "krb-translit-skip-version";
const CHECK_KEY = "krb-translit-last-check";
const EVERY_MS = 6 * 3600 * 1000;

export function parseVersion(text) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)/.exec(String(text ?? "").trim());
  return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}
export function isNewer(latest, current) {
  const a = parseVersion(latest), b = parseVersion(current);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i += 1) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}
/** Pick the direct installer file (never a zip) for this device from a release's assets. */
export function pickAsset(assets, platformText) {
  const p = String(platformText).toLowerCase();
  const rules = /android/.test(p) ? [/\.apk$/]
    : /iphone|ipad|ipod/.test(p) ? [/\.ipa$/]
    : /win/.test(p) ? [/setup.*\.exe$/i, /\.exe$/]
    : /mac/.test(p) ? [/\.dmg$/]
    : /linux|x11/.test(p) ? [/\.appimage$/i, /\.deb$/]
    : [];
  for (const rule of rules) {
    const hit = (assets ?? []).find((asset) => rule.test(asset.name) && !/\.zip$/i.test(asset.name));
    if (hit) return hit;
  }
  return null;
}

function el(tag, attrs = {}, text = "") {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  return node;
}

/** Calm modal: version, short notes, "Update now" / "Later" / "Skip this version". */
export function showPopup({ title, body, primary, onPrimary, secondary = "पछि · Later", onSecondary, skip, onSkip }) {
  document.querySelector(".krb-popup")?.remove();
  const wrap = el("div", { class: "krb-popup", role: "dialog", "aria-modal": "true", "aria-label": title });
  const card = el("div", { class: "krb-popup-card" });
  card.append(el("h2", {}, title), el("p", {}, body));
  const row = el("div", { class: "krb-popup-actions" });
  const close = () => wrap.remove();
  const add = (label, cls, fn) => { const b = el("button", { type: "button", class: cls }, label); b.addEventListener("click", () => { close(); fn?.(); }); row.append(b); return b; };
  const main = add(primary, "primary", onPrimary);
  add(secondary, "", onSecondary);
  if (skip) add(skip, "quiet", onSkip);
  card.append(row);
  wrap.append(card);
  wrap.addEventListener("keydown", (event) => { if (event.key === "Escape") { close(); onSecondary?.(); } });
  document.body.append(wrap);
  main.focus();
}

export async function checkForUpdate({ force = false, platform = navigator.userAgent } = {}) {
  if (!force && Date.now() - Number(localStorage.getItem(CHECK_KEY) || 0) < EVERY_MS) return "recent";
  if (navigator.onLine === false) return "offline";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(RELEASES_API, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" }, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) return "unavailable";
    const release = await response.json();
    localStorage.setItem(CHECK_KEY, String(Date.now()));
    if (!isNewer(release.tag_name, APP_VERSION)) return "current";
    if (!force && localStorage.getItem(SKIP_KEY) === release.tag_name) return "skipped";
    const asset = pickAsset(release.assets, platform);
    const target = asset?.browser_download_url ?? release.html_url;
    const notes = String(release.body ?? "").replace(/[#*`>]/g, "").replace(/^\s*-\s+/gm, "").split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 4).join(" · ").slice(0, 280);
    showPopup({
      title: "नयाँ संस्करण " + release.tag_name + " उपलब्ध छ",
      body: (notes ? notes + " — " : "") + "New version available (you have v" + APP_VERSION + ").",
      primary: "अहिले अपडेट गर्नुहोस् · Update now",
      onPrimary: () => { window.open(target, "_blank", "noopener"); },
      skip: "यो संस्करण छोड्नुहोस् · Skip",
      onSkip: () => localStorage.setItem(SKIP_KEY, release.tag_name)
    });
    return "popup";
  } catch {
    return "offline";
  } finally {
    clearTimeout(timer);
  }
}

/** Start after first paint; retry with backoff (1 min → 30 min) while offline, and when the connection returns. */
export function startUpdateChecks() {
  let delay = 60000, timer = 0;
  const run = async () => {
    clearTimeout(timer);
    const result = await checkForUpdate();
    if (result === "offline" || result === "unavailable") { timer = setTimeout(run, delay); delay = Math.min(delay * 2, 1800000); }
    else { delay = 60000; timer = setTimeout(run, EVERY_MS); }
  };
  addEventListener("online", () => { delay = 60000; setTimeout(run, 2000); });
  setTimeout(run, 4000);
}
