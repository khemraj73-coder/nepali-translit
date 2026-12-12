import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { translit } from "../web/translit.js";
const mapping = JSON.parse(await readFile(new URL("../data/mapping.json", import.meta.url), "utf8"));
const dictionary = JSON.parse(await readFile(new URL("../data/dictionary.json", import.meta.url), "utf8"));
const cases = [
  ["ma", "म"], ["ghar", "घर"], ["timi", "तिमी"], ["nepal", "नेपाल"],
  ["jaanchu", "जान्छु"], ["ma ghar jaanchu", "म घर जान्छु"],
  ["ramro", "राम्रो"], ["kaathmaadau", "काठमाडौं"], ["maM", "मं"], ["ma~", "मँ"],
];
for (const [input, expected] of cases) {
  test(input + " -> " + expected, () => assert.equal(translit(input, "lenient", mapping, dictionary), expected));
}
test("preserves protected English, URLs, numbers and emoji", () => {
  const value = translit("hello {World} https://example.com 2026 😊", "lenient", mapping, dictionary);
  assert.ok(value.includes("{World}"));
  assert.ok(value.includes("https://example.com"));
  assert.ok(value.includes("2026"));
  assert.ok(value.includes("😊"));
});
test("user dictionary overrides built-in dictionary", () => {
  assert.equal(translit("namaste", "lenient", mapping, dictionary, { namaste: "नमस्कार" }), "नमस्कार");
});
