import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { correctOrthography, findKnownLocativePhrase, translit } from "../web/translit.js";
const mapping = JSON.parse(await readFile(new URL("../data/mapping.json", import.meta.url), "utf8"));
const dictionary = JSON.parse(await readFile(new URL("../data/dictionary.json", import.meta.url), "utf8"));
const corrections = JSON.parse(await readFile(new URL("../data/orthography_corrections.json", import.meta.url), "utf8"));
const convert = (input, mode = "lenient", userDict = {}) => translit(input, mode, mapping, dictionary, userDict, corrections);
const cases = [
  ["ma", "म"], ["ghar", "घर"], ["timi", "तिमी"], ["nepal", "नेपाल"],
  ["jaanchu", "जान्छु"], ["ma ghar jaanchu", "म घर जान्छु"],
  ["ramro", "राम्रो"], ["kaathmaadau", "काठमाडौं"], ["maM", "मं"], ["ma~", "मँ"],
  ["Tapaiko", "तपाईंको"], ["hajurko", "हजुरको"], ["sampurna", "सम्पूर्ण"],
  ["sampoorna", "सम्पूर्ण"], ["xa", "छ"], ["Tapaiko ghar ramro xa", "तपाईंको घर राम्रो छ"],
];
for (const [input, expected] of cases) {
  test(input + " -> " + expected, () => assert.equal(convert(input), expected));
}
test("dictionary-backed locative phrases do not rewrite sentence-initial pronoun ma", () => {
  assert.equal(convert("ghar ma"), "घरमा");
  assert.equal(convert("mero ghar ma"), "मेरो घरमा");
  assert.equal(convert("ma ghar jaanchu"), "म घर जान्छु");
  assert.equal(convert("ra ma"), "र म");
});
test("maps punctuation and Unicode nasal markers", () => {
  assert.equal(convert("namaste."), "नमस्ते।");
  assert.equal(convert("maṃ"), "मं");
  assert.equal(convert("2026.12"), "2026.12");
  assert.equal(convert("1,234.56"), "1,234.56");
  assert.equal(convert("{value} 1,234.56"), "{value} 1,234.56");
});
test("preserves protected English, URLs, numbers and emoji", () => {
  const value = convert("hello {World} https://example.com 2026 😊");
  assert.ok(value.includes("{World}"));
  assert.ok(value.includes("https://example.com"));
  assert.ok(value.includes("2026"));
  assert.ok(value.includes("😊"));
});
test("strict mode keeps ch unaspirated", () => {
  assert.equal(convert("jaanchu", "strict"), "जान्चु");
  assert.equal(convert("jaanchu"), "जान्छु");
});
test("validates API arguments", () => {
  assert.throws(() => translit(null, "lenient", mapping, dictionary), TypeError);
  assert.throws(() => translit("test", "other", mapping, dictionary), RangeError);
});
test("user dictionary overrides built-in dictionary and spelling layer", () => {
  assert.equal(convert("namaste", "lenient", { NAMASTE: "महत्व" }), "महत्व");
});
test("applies exact orthography corrections only to complete Devanagari words", () => {
  assert.equal(correctOrthography("महत्व र सामाग्री", corrections), "महत्त्व र सामग्री");
  assert.equal(correctOrthography("महत्वपूर्ण", corrections), "महत्वपूर्ण");
});

test("browser phrase scanner fuses only known locative dictionary entries", () => {
  const parts = ["ghar", "  ", "ma", "\n", "mero", " ", "ghar", " ", "ma", " ", "unknownhost", " ", "ma"];
  assert.deepEqual(findKnownLocativePhrase(parts, 0, dictionary), {
    key: "gharma", phrase: "ghar  ma", whitespace: "  ", postposition: "ma", nextIndex: 2,
  });
  assert.equal(findKnownLocativePhrase(parts, 4, dictionary), null);
  assert.equal(findKnownLocativePhrase(parts, 10, dictionary), null);
  assert.equal(findKnownLocativePhrase(["ra", " ", "ma"], 0, dictionary), null);
  assert.equal(findKnownLocativePhrase(["ghar", "-", "ma"], 0, dictionary), null);
});
test("Object.prototype names are transliterated as plain words, never leaked", () => {
  for (const word of ["constructor", "toString", "hasOwnProperty", "valueOf", "__proto__"]) {
    const value = convert(word);
    assert.equal(typeof value, "string");
    assert.ok(!value.includes("function"), word + " leaked a prototype value: " + value);
    assert.ok(!value.includes("[object"), word + " leaked a prototype value: " + value);
  }
  assert.equal(convert("constructor ma"), convert("constructor") + " " + convert("ma"));
});
