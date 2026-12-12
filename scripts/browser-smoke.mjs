// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.argv[2] ?? "https://khemraj73-coder.github.io/nepali-translit/";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const pageErrors = [];
const consoleErrors = [];
const failedRequests = [];

page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});
page.on("requestfailed", (request) => {
  if (!request.url().includes("favicon")) failedRequests.push({
    url: request.url(),
    error: request.failure()?.errorText,
  });
});

try {
  await mkdir("artifacts", { recursive: true });
  const response = await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 60_000 });
  assert.equal(response?.status(), 200, "Pages homepage should return HTTP 200");
  await page.locator("#source").waitFor({ state: "visible" });

  await page.locator("#source").fill("ma ghar ma baschu");
  await page.waitForFunction(() =>
    document.querySelector("#output")?.textContent.includes("म घरमा बस्छु")
  );
  assert.match(await page.locator("#status").textContent(), /रूपान्तरण पूरा भयो/);

  await page.locator("#example").click();
  await page.waitForFunction(() =>
    document.querySelector("#output")?.textContent.includes("तपाईंको घर राम्रो छ")
  );

  await page.locator("#output .word").last().click();
  await page.locator("#suggestions.visible").waitFor({ state: "visible" });
  const choices = await page.locator("#choices").innerText();
  assert.match(choices, /पानी/);
  assert.match(choices, /पनि/);

  const mobileLayout = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
  }));
  assert.ok(mobileLayout.document <= mobileLayout.viewport, "Mobile layout must not overflow horizontally");
  await page.screenshot({ path: "artifacts/browser-smoke-mobile.png", fullPage: true });

  await page.setViewportSize({ width: 1280, height: 900 });
  const desktopColumns = await page.locator(".editors").evaluate((node) =>
    getComputedStyle(node).gridTemplateColumns.split(" ").length
  );
  assert.equal(desktopColumns, 2, "Desktop layout should show two editor columns");
  await page.screenshot({ path: "artifacts/browser-smoke-desktop.png", fullPage: true });

  assert.deepEqual(pageErrors, [], "Browser should not emit uncaught page errors");
  assert.deepEqual(consoleErrors, [], "Browser console should be free of errors");
  assert.deepEqual(failedRequests, [], "All same-origin assets should load");
  process.stdout.write("Browser smoke test passed: conversion, phrase fusion, suggestions, mobile layout, desktop layout, and clean console/network.\n");
} finally {
  await browser.close();
}
