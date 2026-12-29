// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import { findKnownLocativePhrase, translit } from "./translit.js";
import { clearUserDictionary, loadUserDictionary, saveUserDictionary } from "./user-dictionary.js";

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
const storage = (() => {
  try { return window.localStorage; } catch { return null; }
})();
const overrides = loadUserDictionary(storage);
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
function makeSelectable(span, key, current, alternatives = []) {
  span.className = "word";
  span.setAttribute("role", "button");
  span.tabIndex = 0;
  span.title = "विकल्प हेर्न ट्याप गर्नुहोस् वा Enter थिच्नुहोस्";
  const open = () => showChoices(span, key, current, alternatives);
  span.addEventListener("click", open);
  span.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
}
function showChoices(span, key, current, alternatives = []) {
  closeSuggestions();
  span.classList.add("selected");
  const candidates = (Object.hasOwn(specialChoices, key) ? specialChoices[key] : null) ?? Object.entries(dictionary)
    .filter(([, nepali]) => nepali === current)
    .map(([, nepali]) => nepali);
  for (const candidate of new Set([current, ...alternatives, ...candidates, key])) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = candidate;
    button.addEventListener("click", () => {
      if (candidate === key) overrides.delete(key);
      else overrides.set(key, candidate);
      const saved = saveUserDictionary(storage, overrides);
      render();
      status.textContent = saved
        ? "तपाईंको शब्द छनोट यही उपकरणमा सुरक्षित भयो"
        : "यो ब्राउजरमा सुरक्षित गर्न सकिएन";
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
    const locative = findKnownLocativePhrase(parts, i, dictionary);
    const span = document.createElement("span");
    span.className = "word";
    if (locative) {
      const { key, phrase, whitespace, postposition, nextIndex } = locative;
      const separate = convertWord(part) + whitespace + convertWord(postposition);
      const current = overrides.get(key) ?? translit(phrase, "lenient", mapping, dictionary, {}, orthographyCorrections);
      span.textContent = current;
      makeSelectable(span, key, current, [separate, phrase]);
      output.append(span);
      i = nextIndex;
      words += 1;
      continue;
    }
    span.textContent = convertWord(part);
    makeSelectable(span, part.toLowerCase(), span.textContent);
    output.append(span);
  }
  wordCount.textContent = words + " शब्द";
  status.textContent = source.value ? "रूपान्तरण पूरा भयो" : "तयार";
}
source.addEventListener("input", render);
mode.addEventListener("change", render);
document.querySelector("#example").addEventListener("click", () => {
  source.value = "ma ghar ma baschu\nTapaiko ghar ramro xa\npani";
  render();
});
document.querySelector("#clear").addEventListener("click", () => {
  source.value = "";
  render();
  source.focus();
});
document.querySelector("#reset-dictionary").addEventListener("click", () => {
  overrides.clear();
  clearUserDictionary(storage);
  render();
  status.textContent = "व्यक्तिगत शब्द छनोट हटाइयो";
});
document.querySelector("#copy").addEventListener("click", async () => {
  if (!output.textContent.trim()) { status.textContent = "कपी गर्ने केही छैन — पहिले केही टाइप गर्नुहोस्।"; return; }
  try {
    await navigator.clipboard.writeText(output.textContent);
    status.textContent = "कपी भयो!";
  } catch {
    status.textContent = "कपी गर्न सकिएन — output छानेर कपी गर्नुहोस्।";
  }
});
document.querySelector("#save-txt").addEventListener("click", () => {
  const text = output.textContent;
  if (!text.trim()) { status.textContent = "सुरक्षित गर्ने केही छैन — पहिले केही टाइप गर्नुहोस्।"; return; }
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "nepali-text.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "nepali-text.txt सुरक्षित गर्न तयार भयो";
});
const shareButton = document.querySelector("#share");
if (typeof navigator.share === "function") {
  shareButton.hidden = false;
  shareButton.addEventListener("click", async () => {
    if (!output.textContent.trim()) { status.textContent = "सेयर गर्ने केही छैन — पहिले केही टाइप गर्नुहोस्।"; return; }
    try { await navigator.share({ text: output.textContent }); status.textContent = "सेयर भयो"; }
    catch { status.textContent = "सेयर रद्द भयो"; }
  });
}
/* Device-local draft: the Roman text you typed comes back after a reload. Never leaves this device. */
const DRAFT_KEY = "krb-translit-draft-v1";
try {
  const draft = storage?.getItem(DRAFT_KEY);
  if (draft && !source.value) source.value = draft.slice(0, 20000);
} catch { /* storage unavailable: draft not restored */ }
source.addEventListener("input", () => {
  try {
    if (source.value) storage?.setItem(DRAFT_KEY, source.value.slice(0, 20000));
    else storage?.removeItem(DRAFT_KEY);
  } catch { /* storage full or blocked: draft not saved */ }
});
render();
