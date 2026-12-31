// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
const baseUrl = process.argv[2] ?? "https://khemraj73-coder.github.io/nepali-translit/";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const pageErrors = [], consoleErrors = [], failedRequests = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
page.on("requestfailed", (request) => {
  if (!request.url().includes("favicon")) failedRequests.push({ url: request.url(), error: request.failure()?.errorText });
});
try {
  await mkdir("artifacts", { recursive: true });
  const response = await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 60_000 });
  assert.equal(response?.status(), 200, "Pages homepage should return HTTP 200");
  await page.locator("#source").waitFor({ state: "visible" });
  await page.locator("#source").fill("ma ghar ma baschu");
  await page.waitForFunction(() => document.querySelector("#output")?.textContent.includes("म घरमा बस्छु"));
  assert.match(await page.locator("#status").textContent(), /रूपान्तरण पूरा भयो/);
  await page.locator("#example").click();
  await page.waitForFunction(() => document.querySelector("#output")?.textContent.includes("तपाईंको घर राम्रो छ"));
  const selectableWord = page.locator("#output .word").last();
  assert.equal(await selectableWord.getAttribute("role"), "button");
  assert.equal(await selectableWord.getAttribute("tabindex"), "0");
  await selectableWord.focus();
  await page.keyboard.press("Enter");
  await page.locator("#suggestions.visible").waitFor({ state: "visible" });
  const choices = await page.locator("#choices").innerText();
  assert.match(choices, /पानी/); assert.match(choices, /पनि/);
  await page.locator("#choices button").filter({ hasText: /^पानी$/ }).click();
  assert.equal(await page.locator("#output .word").last().textContent(), "पानी");
  await page.reload({ waitUntil: "networkidle" });
  await page.locator("#source").fill("pani");
  assert.equal(await page.locator("#output .word").first().textContent(), "पानी", "Personal choice survives reload");
  await page.locator("#reset-dictionary").click();
  assert.equal(await page.locator("#output .word").first().textContent(), "पनि", "Reset restores built-in output");
  await page.locator("#example").click();
  const mobile = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
  assert.ok(mobile.document <= mobile.viewport, "Mobile layout must not overflow horizontally");
  await page.screenshot({ path: "artifacts/browser-smoke-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 1280, height: 900 });
  const columns = await page.locator(".editors").evaluate((node) => getComputedStyle(node).gridTemplateColumns.split(" ").length);
  assert.equal(columns, 2, "Desktop layout should show two editor columns");
  await page.screenshot({ path: "artifacts/browser-smoke-desktop.png", fullPage: true });
  assert.deepEqual(pageErrors, [], "No uncaught browser errors");
  assert.deepEqual(consoleErrors, [], "No browser console errors");
  assert.deepEqual(failedRequests, [], "All page assets load");
  process.stdout.write("Browser smoke passed: conversion, locative fusion, suggestions, personal dictionary persistence/reset, responsive layout, clean console/network.\n");
} finally { await browser.close(); }
