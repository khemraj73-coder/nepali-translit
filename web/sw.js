// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai
// Network-first service worker: fresh files when online, cached copy when offline.
const CACHE = "krb-nepali-translit-v1.4.0";
const CORE = [
  "./", "./index.html", "./app.js", "./translit.js", "./user-dictionary.js", "./shell.js", "./version.js", "./updater.js", "./prefs.js", "./about.js",
  "./manifest.webmanifest", "./icons/favicon.svg", "./icons/favicon-32.png", "./icons/icon-192.png",
  "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png",
  "../data/mapping.json", "../data/dictionary.json", "../data/orthography_corrections.json",
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith("krb-nepali-translit-") && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).then((response) => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(request, copy)); }
    return response;
  }).catch(() => caches.match(request, { ignoreSearch: true }).then((hit) => hit ?? caches.match("./index.html"))));
});
