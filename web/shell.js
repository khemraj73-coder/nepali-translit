// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai
// App shell: 3D tilt, keyboard shortcut, install button and offline support.
// No analytics, no network calls beyond loading this app's own files.
import { APP_VERSION } from "./version.js";
import { startUpdateChecks, showPopup } from "./updater.js";

const versionNode = document.querySelector("#app-version");
if (versionNode) versionNode.textContent = "v" + APP_VERSION;

/* 3D tilt + glare on the typing pad; off for touch, keyboard focus and reduced motion. */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const pad = document.querySelector("#pad");
if (pad) {
  let frame = 0;
  const reset = () => { pad.style.transform = ""; pad.style.setProperty("--glare", "0"); };
  pad.addEventListener("pointermove", (event) => {
    if (reduceMotion.matches || !finePointer.matches || pad.contains(document.activeElement) && document.activeElement.tagName === "TEXTAREA") { reset(); return; }
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = pad.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      pad.style.transform = `rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-2px)`;
      pad.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
      pad.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
      pad.style.setProperty("--glare", "1");
    });
  });
  pad.addEventListener("pointerleave", reset);
  pad.addEventListener("focusin", reset);
}

/* Ctrl/⌘ + Enter copies the Nepali output. */
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    document.querySelector("#copy")?.click();
  }
});

/* Install button (browsers that support beforeinstallprompt). */
const installButton = document.querySelector("#install");
let deferredPrompt = null;
addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installButton?.classList.add("ready");
});
installButton?.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice.catch(() => null);
  deferredPrompt = null;
  installButton.classList.remove("ready");
});
addEventListener("appinstalled", () => installButton?.classList.remove("ready"));

/* Offline support on the web (not inside the desktop/mobile app shells, which bundle the files). */
const webOrigin = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
const inAppShell = Boolean(window.Capacitor) || location.protocol === "app:";
if ("serviceWorker" in navigator && webOrigin && !inAppShell) {
  addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => { /* offline mode unavailable; app still works online */ });
  });
}

/* Quiet online/offline notice: the app keeps working either way. */
const netNote = document.querySelector("#net");
const showNet = () => { if (netNote) netNote.textContent = navigator.onLine ? "" : "इन्टरनेट छैन — जोडिएपछि आफैं हुन्छ"; };
addEventListener("online", showNet); addEventListener("offline", showNet); showNet();

/* Update popups: new release (GitHub) and new web version ready (service worker). */
startUpdateChecks();
if ("serviceWorker" in navigator && webOrigin && !inAppShell) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return;
    showPopup({ title: "नयाँ संस्करण तयार छ", body: "New version is ready — reload to use it.", primary: "Reload", onPrimary: () => location.reload(), secondary: "पछि · Later" });
  });
}
