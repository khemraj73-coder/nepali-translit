// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import { translit } from "./translit.js";
const [mapping,dictionary,orthographyCorrections]=await Promise.all([
 fetch("../data/mapping.json").then(r=>{if(!r.ok)throw Error("Could not load mapping data");return r.json()}),
 fetch("../data/dictionary.json").then(r=>{if(!r.ok)throw Error("Could not load dictionary");return r.json()}),
 fetch("../data/orthography_corrections.json").then(r=>{if(!r.ok)throw Error("Could not load spelling data");return r.json()})
]);
const source=document.querySelector("#source"),output=document.querySelector("#output"),mode=document.querySelector("#output-mode"),suggestions=document.querySelector("#suggestions"),choices=document.querySelector("#choices"),status=document.querySelector("#status"),wordCount=document.querySelector("#word-count");
const overrides=new Map(),englishWords=new Set("a an and are as at be by can class do for from good have hello how i in is it meeting my of on or photo please project school so the this to today tomorrow we what with you your".split(" "));
const specialChoices={pani:["पानी","पनि","pani"]};
function convertWord(roman){const key=roman.toLowerCase();if(overrides.has(key))return overrides.get(key);if(mode.value==="mixed"&&englishWords.has(key))return roman;return translit(roman,"lenient",mapping,dictionary,{},orthographyCorrections)}
function closeSuggestions(){suggestions.classList.remove("visible");choices.replaceChildren();output.querySelectorAll(".word.selected").forEach(n=>n.classList.remove("selected"))}
function render(){closeSuggestions();output.replaceChildren();const parts=source.value.match(/[A-Za-z~]+(?:'[A-Za-z]+)?|\s+|[^A-Za-z]+/g)??[];let words=0;for(const part of parts){if(/^[A-Za-z~]/.test(part)){words++;const span=document.createElement("span");span.textContent=convertWord(part);span.className="word";span.title="विकल्प हेर्न ट्याप गर्नुहोस्";span.addEventListener("click",()=>showChoices(span,part.toLowerCase()));output.append(span)}else output.append(document.createTextNode(part))}wordCount.textContent=words+" शब्द";status.textContent=source.value?"रूपान्तरण पूरा भयो":"तयार"}
function showChoices(span,roman){closeSuggestions();span.classList.add("selected");const current=convertWord(roman);const candidates=specialChoices[roman]??Object.entries(dictionary).filter(([,nepali])=>nepali===current).map(([,nepali])=>nepali);for(const candidate of new Set([current,...candidates,roman])){const button=document.createElement("button");button.type="button";button.textContent=candidate;button.addEventListener("click",()=>{if(candidate===roman)overrides.delete(roman);else overrides.set(roman,candidate);render()});choices.append(button)}suggestions.classList.add("visible")}
source.addEventListener("input",()=>{overrides.clear();render()});mode.addEventListener("change",render);
document.querySelector("#example").addEventListener("click",()=>{source.value="ma school janchu\nyo photo ramro cha\npani";overrides.clear();render()});
document.querySelector("#clear").addEventListener("click",()=>{source.value="";overrides.clear();render();source.focus()});
document.querySelector("#copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(output.textContent);status.textContent="कपी भयो!"}catch{status.textContent="कपी गर्न सकिएन — output छानेर कपी गर्नुहोस्।"}});
render();