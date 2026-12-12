// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import { translit } from "./translit.js";
const [mapping, dictionary] = await Promise.all([
  fetch("../data/mapping.json").then((response) => response.json()),
  fetch("../data/dictionary.json").then((response) => response.json()),
]);
const source = document.querySelector("#source");
const output = document.querySelector("#output");
const mode = document.querySelector("#mode");
function convert() {
  output.textContent = translit(source.value, mode.value, mapping, dictionary);
}
source.addEventListener("input", convert);
mode.addEventListener("change", convert);
document.querySelector("#copy").addEventListener("click", () => navigator.clipboard.writeText(output.textContent));
convert();
