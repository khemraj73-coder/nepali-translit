import test from "node:test";
import assert from "node:assert/strict";
import { isNewer, parseVersion, pickAsset } from "../web/updater.js";

test("version comparison", () => {
  assert.deepEqual(parseVersion("v1.3.0"), [1, 3, 0]);
  assert.equal(isNewer("v1.3.1", "1.3.0"), true);
  assert.equal(isNewer("v1.3.0", "1.3.0"), false);
  assert.equal(isNewer("v1.2.9", "1.3.0"), false);
  assert.equal(isNewer("nightly", "1.3.0"), false);
});
test("asset picker returns direct files, never zips", () => {
  const assets = ["a-win.zip", "KRB-Setup-1.exe", "x-mac-arm64.zip", "x-mac-arm64.dmg", "x.AppImage", "x.deb", "x.apk", "x.ipa"].map((name) => ({ name }));
  assert.equal(pickAsset(assets, "Windows NT 10").name, "KRB-Setup-1.exe");
  assert.equal(pickAsset(assets, "Macintosh").name, "x-mac-arm64.dmg");
  assert.equal(pickAsset(assets, "X11; Linux").name, "x.AppImage");
  assert.equal(pickAsset(assets, "Linux; Android 14").name, "x.apk");
  assert.equal(pickAsset(assets, "iPhone").name, "x.ipa");
  assert.equal(pickAsset([{ name: "only.zip" }], "Windows"), null);
});
