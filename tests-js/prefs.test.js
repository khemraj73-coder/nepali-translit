import test from "node:test";
import assert from "node:assert/strict";
import { loadPrefs, nextTheme, normalizePrefs, savePrefs, PREFS_KEY } from "../web/prefs.js";

const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
test("defaults for missing or junk data", () => {
  assert.deepEqual(normalizePrefs(null), { theme: "auto", size: 20, mode: "mixed" });
  assert.deepEqual(normalizePrefs({ theme: "neon", size: "abc", mode: "x" }), { theme: "auto", size: 20, mode: "mixed" });
});
test("size is clamped and rounded", () => {
  assert.equal(normalizePrefs({ size: 99 }).size, 30);
  assert.equal(normalizePrefs({ size: 3 }).size, 14);
  assert.equal(normalizePrefs({ size: 21.6 }).size, 22);
});
test("save and load round trip; corrupt JSON falls back", () => {
  const s = memory();
  assert.equal(savePrefs(s, { theme: "dark", size: 24, mode: "all" }), true);
  assert.deepEqual(loadPrefs(s), { theme: "dark", size: 24, mode: "all" });
  s.setItem(PREFS_KEY, "{bad");
  assert.equal(loadPrefs(s).theme, "auto");
  assert.equal(loadPrefs(null).size, 20);
  assert.equal(savePrefs({ setItem() { throw new Error("full"); } }, {}), false);
});
test("theme cycles auto → light → dark → auto", () => {
  assert.equal(nextTheme("auto"), "light");
  assert.equal(nextTheme("light"), "dark");
  assert.equal(nextTheme("dark"), "auto");
});
