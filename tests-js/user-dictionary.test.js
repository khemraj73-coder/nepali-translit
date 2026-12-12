import assert from "node:assert/strict";
import test from "node:test";
import {
  USER_DICTIONARY_STORAGE_KEY,
  clearUserDictionary,
  loadUserDictionary,
  saveUserDictionary,
} from "../web/user-dictionary.js";

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
    values,
  };
}

test("personal dictionary persists valid entries and normalizes Roman keys", () => {
  const storage = memoryStorage();
  const words = new Map([["Namaste", "नमस्कार"], ["gharma", "घरमा"]]);
  assert.equal(saveUserDictionary(storage, words), true);
  assert.deepEqual([...loadUserDictionary(storage)], [["namaste", "नमस्कार"], ["gharma", "घरमा"]]);
});

test("personal dictionary ignores malformed and unsafe entries", () => {
  const storage = memoryStorage({
    [USER_DICTIONARY_STORAGE_KEY]: JSON.stringify({
      "valid-key": "ठीक",
      "not valid": "अमान्य",
      empty: "  ",
      number: 42,
      long: "x".repeat(257),
    }),
  });
  assert.deepEqual([...loadUserDictionary(storage)], [["valid-key", "ठीक"]]);
});

test("corrupt storage and unavailable storage fail safely", () => {
  assert.deepEqual([...loadUserDictionary(null)], []);
  assert.equal(saveUserDictionary(null, new Map()), false);
  assert.equal(clearUserDictionary(null), false);
  const broken = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("full"); }, removeItem() { throw new Error("blocked"); } };
  assert.deepEqual([...loadUserDictionary(broken)], []);
  assert.equal(saveUserDictionary(broken, new Map()), false);
  assert.equal(clearUserDictionary(broken), false);
});

test("clear removes only this app's personal dictionary", () => {
  const storage = memoryStorage({ unrelated: "keep" });
  saveUserDictionary(storage, new Map([["namaste", "नमस्कार"]]));
  assert.equal(clearUserDictionary(storage), true);
  assert.equal(loadUserDictionary(storage).size, 0);
  assert.equal(storage.getItem("unrelated"), "keep");
});
