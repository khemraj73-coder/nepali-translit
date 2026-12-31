// SPDX-License-Identifier: LicenseRef-KRB-Source-Available
// Copyright (c) 2026 Khemraj Bhattarai
// KRB Nepali Translit desktop shell (Windows, macOS, Linux).
// Serves the bundled offline web app from a private app:// origin so fetch() and ES modules work.
// No telemetry, no network access except links the user opens in their own browser.
const { app, BrowserWindow, Menu, protocol, net, shell } = require("electron");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } }
]);

const APP_ROOT = path.join(__dirname, "app");
let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1100,
    height: 820,
    minWidth: 380,
    minHeight: 560,
    backgroundColor: "#eef1f7",
    title: "KRB Nepali Translit",
    icon: path.join(APP_ROOT, "web", "icons", "icon-512.png"),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false }
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^(https?|mailto):/.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith("app://")) {
      event.preventDefault();
      if (/^(https?|mailto):/.test(url)) shell.openExternal(url);
    }
  });
  win.on("closed", () => { win = null; });
  win.loadURL("app://translit/web/index.html");
  if (process.env.KRB_SMOKE === "1") runSmoke(win);
}

// CI runtime smoke: type "namaste" into the real app window and expect नमस्ते, then exit 0/1.
function runSmoke(target) {
  const fail = (why) => { console.error("SMOKE FAIL: " + why); app.exit(1); };
  setTimeout(() => fail("timeout"), 45000);
  target.webContents.on("did-fail-load", (_e, code, desc) => fail("load " + code + " " + desc));
  target.webContents.on("did-finish-load", async () => {
    try {
      for (let i = 0; i < 40; i += 1) {
        const ready = await target.webContents.executeJavaScript(`(()=>{const s=document.querySelector("#source");if(!s)return false;s.value="namaste";s.dispatchEvent(new Event("input",{bubbles:true}));return document.querySelector("#output").textContent`+`})()`);
        if (ready === "नमस्ते") { console.log("SMOKE OK: " + process.platform + " namaste -> " + ready); return app.exit(0); }
        await new Promise((r) => setTimeout(r, 500));
      }
      fail("output never became नमस्ते");
    } catch (error) { fail(String(error)); }
  });
}

const menuTemplate = [
  ...(process.platform === "darwin" ? [{ role: "appMenu" }] : []),
  { role: "editMenu" },
  { role: "viewMenu" },
  { role: "windowMenu" },
  { role: "help", submenu: [
    { label: "Project page", click: () => shell.openExternal("https://github.com/khemraj73-coder/nepali-translit") },
    { label: "KRB · Khemraj Bhattarai (Khemraj73@gmail.com)", click: () => shell.openExternal("mailto:Khemraj73@gmail.com") }
  ] }
];

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!win) return createWindow();
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.whenReady().then(() => {
    protocol.handle("app", (request) => {
      const { pathname } = new URL(request.url);
      const target = path.normalize(path.join(APP_ROOT, decodeURIComponent(pathname)));
      if (!target.startsWith(APP_ROOT)) return new Response("Not found", { status: 404 });
      return net.fetch(pathToFileURL(target).toString());
    });
    Menu.setApplicationMenu(Menu.buildFromTemplate(menuTemplate));
    createWindow();
    app.on("activate", () => { if (!win) createWindow(); });
  });
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
}
