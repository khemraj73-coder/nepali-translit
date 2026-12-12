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
  ["Tapaiko", "तपाईंको"], ["hajurko", "हजुरको"], ["sampurna", "सम्पूर्ण"],
  ["sampoorna", "सम्पूर्ण"], ["xa", "छ"], ["Tapaiko ghar ramro xa", "तपाईंको घर राम्रो छ"],
];
for (const [input, expected] of cases) {
  test(input + " -> " + expected, () => assert.equal(translit(input, "lenient", mapping, dictionary), expected));
}
test("maps punctuation and Unicode nasal markers", () => {
  assert.equal(translit("namaste.", "lenient", mapping, dictionary), "नमस्ते।");
  assert.equal(translit("maṃ", "lenient", mapping, dictionary), "मं");
  assert.equal(translit("2026.12", "lenient", mapping, dictionary), "2026.12");
  assert.equal(translit("1,234.56", "lenient", mapping, dictionary), "1,234.56");
  assert.equal(translit("{value} 1,234.56", "lenient", mapping, dictionary), "{value} 1,234.56");
});
test("preserves protected English, URLs, numbers and emoji", () => {
  const value = translit("hello {World} https://example.com 2026 😊", "lenient", mapping, dictionary);
  assert.ok(value.includes("{World}"));
  assert.ok(value.includes("https://example.com"));
  assert.ok(value.includes("2026"));
  assert.ok(value.includes("😊"));
});
test("strict mode keeps ch unaspirated", () => {
  assert.equal(translit("jaanchu", "strict", mapping, dictionary), "जान्चु");
  assert.equal(translit("jaanchu", "lenient", mapping, dictionary), "जान्छु");
});
test("validates API arguments", () => {
  assert.throws(() => translit(null, "lenient", mapping, dictionary), TypeError);
  assert.throws(() => translit("test", "other", mapping, dictionary), RangeError);
});
test("user dictionary overrides built-in dictionary", () => {
  assert.equal(translit("namaste", "lenient", mapping, dictionary, { NAMASTE: "नमस्कार" }), "नमस्कार");
});
