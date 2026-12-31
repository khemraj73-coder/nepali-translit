// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
// Premium About dialog: KRB branding, shortcuts, license, privacy, manual update check.
import { APP_VERSION } from "./version.js";
import { checkForUpdate } from "./updater.js";

export const BRAND = { name: "Khemraj Bhattarai", mark: "KRB", tagline: "Developer • Builder • Innovator", email: "Khemraj73@gmail.com", repo: "https://github.com/khemraj73-coder/nepali-translit" };

function el(tag, attrs = {}, text = "") {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  return node;
}
export function openAbout() {
  document.querySelector(".krb-about")?.remove();
  const previous = document.activeElement;
  const wrap = el("div", { class: "krb-popup krb-about", role: "dialog", "aria-modal": "true", "aria-labelledby": "about-title" });
  const card = el("div", { class: "krb-popup-card about-card" });
  const hero = el("div", { class: "about-hero" });
  const logo = el("img", { src: "./icons/icon-192.png", alt: "", width: "72", height: "72", class: "about-logo" });
  const names = el("div");
  names.append(el("h2", { id: "about-title" }, "KRB Nepali Translit"), el("p", { class: "about-by" }, BRAND.name + " · " + BRAND.mark), el("p", { class: "about-tag" }, BRAND.mark + " — " + BRAND.tagline));
  hero.append(logo, names);
  const facts = el("dl", { class: "about-facts" });
  const add = (k, v) => { facts.append(el("dt", {}, k), el("dd", {}, v)); };
  add("Version", "v" + APP_VERSION);
  add("Privacy", "तपाईंको लेखाइ यही उपकरणमै रहन्छ — no telemetry, no account.");
  add("Offline", "इन्टरनेट बिना पनि चल्छ।");
  add("License", "Source-available, proprietary. © 2026 Khemraj Bhattarai. All rights reserved.");
  add("Shortcuts", "Ctrl/⌘ + Enter copy · Ctrl/⌘ + Shift + V paste · Esc close");
  const links = el("p", { class: "about-links" });
  const mail = el("a", { href: "mailto:" + BRAND.email }, BRAND.email);
  const repo = el("a", { href: BRAND.repo, target: "_blank", rel: "noopener" }, "GitHub");
  links.append(mail, document.createTextNode(" · "), repo);
  const result = el("p", { class: "about-result", role: "status" });
  const row = el("div", { class: "krb-popup-actions" });
  const close = () => { wrap.remove(); previous?.focus?.(); };
  const check = el("button", { type: "button" }, "अपडेट जाँच · Check for updates");
  check.addEventListener("click", async () => {
    result.textContent = "जाँच गर्दै…";
    const state = await checkForUpdate({ force: true });
    result.textContent = state === "current" ? "तपाईंसँग पछिल्लो संस्करण छ।" : state === "popup" ? "" : state === "offline" ? "इन्टरनेट छैन — पछि फेरि जाँच्नुहोस्।" : "अहिले जाँच्न सकिएन।";
    if (state === "popup") wrap.remove();
  });
  const done = el("button", { type: "button", class: "primary" }, "बन्द · Close");
  done.addEventListener("click", close);
  row.append(done, check);
  card.append(hero, facts, links, result, row);
  wrap.append(card);
  wrap.addEventListener("click", (event) => { if (event.target === wrap) close(); });
  wrap.addEventListener("keydown", (event) => {
    if (event.key === "Escape") { event.stopPropagation(); close(); return; }
    if (event.key === "Tab") {
      const items = [...card.querySelectorAll("button,a[href]")];
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  document.body.append(wrap);
  done.focus();
}
