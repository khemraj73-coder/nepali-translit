// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import { translit } from "./translit.js";

const [mapping, dictionary, orthographyCorrections] = await Promise.all([
  fetch("../data/mapping.json").then((r) => { if (!r.ok) throw new Error("Could not load mapping data"); return r.json(); }),
  fetch("../data/dictionary.json").then((r) => { if (!r.ok) throw new Error("Could not load dictionary"); return r.json(); }),
  fetch("../data/orthography_corrections.json").then((r) => { if (!r.ok) throw new Error("Could not load spelling data"); return r.json(); }),
]);
const source = document.querySelector("#source");
const output = document.querySelector("#output");
const mode = document.querySelector("#output-mode");
const suggestions = document.querySelector("#suggestions");
const choices = document.querySelector("#choices");
const status = document.querySelector("#status");
const wordCount = document.querySelector("#word-count");
const overrides = new Map();
const englishWords = new Set("a an and are as at be by can class do for from good have hello how i in is it meeting my of on or photo please project school so the this to today tomorrow we what with you your".split(" "));
const specialChoices = { pani: ["पानी", "पनि", "pani"] };

function convertWord(roman) {
  const key = roman.toLowerCase();
  if (overrides.has(key)) return overrides.get(key);
  if (mode.value === "mixed" && englishWords.has(key)) return roman;
  return translit(roman, "lenient", mapping, dictionary, {}, orthographyCorrections);
}
function closeSuggestions() {
  suggestions.classList.remove("visible");
  choices.replaceChildren();
  output.querySelectorAll(".word.selected").forEach((node) => node.classList.remove("selected"));
}
function showChoices(span, key, current, alternatives = []) {
  closeSuggestions();
  span.classList.add("selected");
  const candidates = specialChoices[key] ?? Object.entries(dictionary)
    .filter(([, nepali]) => nepali === current)
    .map(([, nepali]) => nepali);
  for (const candidate of new Set([current, ...alternatives, ...candidates, key])) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = candidate;
    button.addEventListener("click", () => {
      if (candidate === key) overrides.delete(key);
      else overrides.set(key, candidate);
      render();
    });
    choices.append(button);
  }
  suggestions.classList.add("visible");
}
function render() {
  closeSuggestions();
  output.replaceChildren();
  const parts = source.value.match(/[A-Za-z~]+(?:'[A-Za-z]+)?|\s+|[^A-Za-z]+/g) ?? [];
  let words = 0;
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (!/^[A-Za-z~]/.test(part)) {
      output.append(document.createTextNode(part));
      continue;
    }
    words += 1;
    const nextSpace = parts[i + 1];
    const nextWord = parts[i + 2];
    const isKnownLocative = typeof nextSpace === "string"
      && /^\s+$/.test(nextSpace)
      && typeof nextWord === "string"
      && /^ma$/i.test(nextWord)
      && Object.hasOwn(dictionary, (part + "ma").toLowerCase());

    const span = document.createElement("span");
    span.className = "word";
    if (isKnownLocative) {
      const key = (part + "ma").toLowerCase();
      const phrase = part + nextSpace + nextWord;
      const separate = convertWord(part) + nextSpace + convertWord(nextWord);
      const current = overrides.get(key) ?? translit(phrase, "lenient", mapping, dictionary, {}, orthographyCorrections);
      span.textContent = current;
      span.title = "विकल्प हेर्न ट्याप गर्नुहोस्";
      span.addEventListener("click", () => showChoices(span, key, current, [separate, phrase]));
      output.append(span);
      i += 2;
      words += 1;
      continue;
    }
    span.textContent = convertWord(part);
    span.title = "विकल्प हेर्न ट्याप गर्नुहोस्";
    span.addEventListener("click", () => showChoices(span, part.toLowerCase(), span.textContent));
    output.append(span);
  }
  wordCount.textContent = words + " शब्द";
  status.textContent = source.value ? "रूपान्तरण पूरा भयो" : "तयार";
}
source.addEventListener("input", () => { overrides.clear(); render(); });
mode.addEventListener("change", render);
document.querySelector("#example").addEventListener("click", () => {
  source.value = "ma ghar ma baschu\nTapaiko ghar ramro xa\npani";
  overrides.clear();
  render();
});
document.querySelector("#clear").addEventListener("click", () => {
  source.value = "";
  overrides.clear();
  render();
  source.focus();
});
document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    status.textContent = "कपी भयो!";
  } catch {
    status.textContent = "कपी गर्न सकिएन — output छानेर कपी गर्नुहोस्।";
  }
});
render();
