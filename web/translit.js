// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
/** Apply reviewed exact-word Nepali spelling corrections. */
export function correctOrthography(text, corrections = {}) {
  return text.replace(/[\u0900-\u097F]+/gu, (word) => corrections[word] ?? word);
}
/**
 * Find a spaced host + "ma" phrase only when its joined key is in the dictionary.
 * Returns null for unknown hosts so the UI never guesses a grammatical fusion.
 */
export function findKnownLocativePhrase(parts, index, dictionary = {}) {
  const host = parts[index];
  const whitespace = parts[index + 1];
  const postposition = parts[index + 2];
  if (typeof host !== "string" || !/^[A-Za-z]+$/.test(host)) return null;
  if (typeof whitespace !== "string" || !/^\s+$/.test(whitespace)) return null;
  if (typeof postposition !== "string" || !/^ma$/i.test(postposition)) return null;
  const key = (host + postposition).toLowerCase();
  if (!Object.hasOwn(dictionary, key)) return null;
  return { key, phrase: host + whitespace + postposition, whitespace, postposition, nextIndex: index + 2 };
}
/** Shared browser-side transliteration implementation. */
export function translit(text, mode, mapping, dictionary, userDict = {}, orthographyCorrections = {}) {
  if (typeof text !== "string") throw new TypeError("text must be a string");
  if (mode !== "strict" && mode !== "lenient") throw new RangeError("mode must be strict or lenient");
  const custom = Object.fromEntries(Object.entries(userDict).map(([key, value]) => [key.toLowerCase(), value]));
  const keys = Object.keys({ ...mapping.vowels, ...mapping.consonants, ...mapping.special })
    .sort((a, b) => b.length - a.length);
  const word = (input) => {
    let value = input.replaceAll("M", "ṃ").replaceAll("H", "ḥ").toLowerCase();
    if (dictionary[value]) return dictionary[value];
    if (mode === "lenient") {
      value = value.replace(/chu$/, "chhu").replace(/chan$/, "chhan").replace(/cha$/, "chha");
    }
    const tokens = [];
    for (let i = 0; i < value.length;) {
      const key = keys.find((candidate) => value.startsWith(candidate, i));
      if (key) { tokens.push(key); i += key.length; }
      else { tokens.push(value[i]); i += 1; }
    }
    let output = "";
    for (let i = 0; i < tokens.length;) {
      const token = tokens[i];
      const next = tokens[i + 1];
      if (mapping.consonants[token]) {
        output += mapping.consonants[token];
        if (mapping.vowels[next] !== undefined) {
          if (next !== "a") output += mapping.matras[next];
          i += 2;
        } else {
          if (mapping.consonants[next]) output += "्";
          i += 1;
        }
      } else if (mapping.vowels[token] !== undefined) {
        output += mapping.vowels[token]; i += 1;
      } else {
        output += mapping.special[token] ?? token; i += 1;
      }
    }
    return output.replace(/अ$/, "");
  };
  const fuseLocative = (source) => source.replace(/\b([a-z]+)(\s+)ma\b/gi, (whole, host) => {
    const combined = (host + "ma").toLowerCase();
    if (Object.hasOwn(custom, combined)) return custom[combined];
    return dictionary[combined] ? correctOrthography(dictionary[combined], orthographyCorrections) : whole;
  });
  const pattern = /(\{[^}]*\}|https?:\/\/\S+|www\.\S+|[A-Za-z~]+(?:'[A-Za-z]+)?|\d+(?:[.,:/-]\d+)*|\s+|[^A-Za-z]+)/g;
  return fuseLocative(String(text)).replace(pattern, (token) => {
    if (mapping.special[token]) return mapping.special[token];
    if (token.startsWith("{") || /^(https?:\/\/|www\.)/.test(token)) return token;
    if (/^\d/.test(token)) return token;
    if (!/[A-Za-z]/.test(token[0])) return Array.from(token, (char) => mapping.special[char] ?? char).join("");
    const key = token.toLowerCase();
    if (Object.hasOwn(custom, key)) return custom[key];
    const converted = dictionary[key] ?? word(token);
    return correctOrthography(converted, orthographyCorrections);
  });
}
