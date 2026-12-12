// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
const [mapping,dictionary]=await Promise.all([fetch("../data/mapping.json").then(r=>r.json()),fetch("../data/dictionary.json").then(r=>r.json())]);
const source=document.querySelector("#source"),output=document.querySelector("#output"),mode=document.querySelector("#mode");
const keys=Object.keys({...mapping.vowels,...mapping.consonants,...mapping.special}).sort((a,b)=>b.length-a.length);
function word(input){let s=input.replaceAll("M","ṃ").replaceAll("H","ḥ").toLowerCase();if(dictionary[s])return dictionary[s];if(mode.value==="lenient")s=s.replace(/chu$/,"chhu").replace(/chan$/,"chhan").replace(/cha$/,"chha");let ts=[];for(let i=0;i<s.length;){let k=keys.find(x=>s.startsWith(x,i));if(k){ts.push(k);i+=k.length}else{ts.push(s[i++])}}let out="";for(let i=0;i<ts.length;){let t=ts[i],n=ts[i+1];if(mapping.consonants[t]){out+=mapping.consonants[t];if(mapping.vowels[n]!==undefined){if(n!=="a")out+=mapping.matras[n];i+=2}else{if(mapping.consonants[n])out+="्";i++}}else if(mapping.vowels[t]!==undefined){out+=mapping.vowels[t];i++}else{out+=mapping.special[t]??t;i++}}return out.replace(/अ$/,"")}
const protectedPattern=/(\{[^}]*\}|https?:\/\/\S+|www\.\S+|[A-Za-z~]+|\d+(?:[.,:/-]\d+)*|\\s+|[^A-Za-z]+)/g;
function convert(){output.textContent=source.value.replace(protectedPattern,t=>{if(t.startsWith("{")||/^(https?:\/\/|www\.)/.test(t)||!/[A-Za-z]/.test(t[0]))return t;return dictionary[t.toLowerCase()]??word(t)})}
source.addEventListener("input",convert);mode.addEventListener("change",convert);document.querySelector("#copy").addEventListener("click",()=>navigator.clipboard.writeText(output.textContent));convert();
