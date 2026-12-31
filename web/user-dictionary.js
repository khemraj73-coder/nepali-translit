// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai
export const USER_DICTIONARY_STORAGE_KEY = "nepali-translit:user-dictionary:v1";
const KEY_PATTERN = /^[a-z~]+(?:'[a-z]+)?$/i;
const MAX_ENTRIES = 1000;
const MAX_VALUE_LENGTH = 256;

function validEntries(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
  return Object.entries(value)
    .filter(([key, output]) =>
      KEY_PATTERN.test(key) &&
      typeof output === "string" &&
      output.trim().length > 0 &&
      output.length <= MAX_VALUE_LENGTH
    )
    .slice(0, MAX_ENTRIES)
    .map(([key, output]) => [key.toLowerCase(), output]);
}

/** Load the user's private word choices from browser storage. */
export function loadUserDictionary(storage) {
  if (!storage) return new Map();
  try {
    const raw = storage.getItem(USER_DICTIONARY_STORAGE_KEY);
    if (!raw) return new Map();
    return new Map(validEntries(JSON.parse(raw)));
  } catch {
    return new Map();
  }
}

/** Save valid personal word choices locally; returns false if storage is unavailable. */
export function saveUserDictionary(storage, dictionary) {
  if (!storage) return false;
  try {
    const entries = dictionary instanceof Map ? Object.fromEntries(dictionary) : dictionary;
    storage.setItem(USER_DICTIONARY_STORAGE_KEY, JSON.stringify(Object.fromEntries(validEntries(entries))));
    return true;
  } catch {
    return false;
  }
}

/** Remove only this app's personal dictionary entry from browser storage. */
export function clearUserDictionary(storage) {
  if (!storage) return false;
  try {
    storage.removeItem(USER_DICTIONARY_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
