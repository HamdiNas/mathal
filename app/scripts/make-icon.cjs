// Génère build/icon.png (512×512) à partir du logo, rendu par Electron lui-même.
// Usage : npx electron scripts/make-icon.cjs
const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const path = require('node:path');

const font = path.join(__dirname, '..', 'node_modules', '@fontsource', 'amiri', 'files', 'amiri-arabic-700-normal.woff2');
const fontUrl = 'data:font/woff2;base64,' + fs.readFileSync(font).toString('base64');
const html = `<!doctype html><html><head><style>
@font-face { font-family: Amiri; src: url(${fontUrl}) format('woff2'); font-weight: 700; }
html, body { margin: 0; width: 512px; height: 512px; background: transparent; overflow: hidden; }
.i { width: 512px; height: 512px; border-radius: 112px; background: #121212; display: grid; place-items: center; }
.t { font-family: Amiri; font-weight: 700; font-size: 250px; color: #f4f3ef; line-height: 1; transform: translateY(-14px); }
</style></head><body><div class="i"><div class="t" lang="ar" dir="rtl">مَثَل</div></div></body></html>`;

app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 512, height: 512, show: false, transparent: true, frame: false, useContentSize: true });
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));
  await new Promise((r) => setTimeout(r, 600));
  const img = await win.webContents.capturePage({ x: 0, y: 0, width: 512, height: 512 });
  const out = path.join(__dirname, '..', 'build', 'icon.png');
  fs.writeFileSync(out, img.resize({ width: 512, height: 512 }).toPNG());
  console.log('Icône écrite :', out);
  app.quit();
});
