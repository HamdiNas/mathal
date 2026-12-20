// Génère les icônes de l'app à partir du logo مَثَل, rendu par Electron lui-même.
// - build/icon.png : bureau Windows (coins arrondis transparents)
// - public/*.png : iPhone / écran d'accueil (carré plein : iOS arrondit lui-même les coins)
// Usage : npx electron scripts/make-icon.cjs
const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const font = path.join(root, 'node_modules', '@fontsource', 'amiri', 'files', 'amiri-arabic-700-normal.woff2');
const fontUrl = 'data:font/woff2;base64,' + fs.readFileSync(font).toString('base64');

// radius : coins arrondis (px sur 512) ; glyph : taille du logo (px sur 512)
const page = ({ radius, glyph }) => `<!doctype html><html><head><style>
@font-face { font-family: Amiri; src: url(${fontUrl}) format('woff2'); font-weight: 700; }
html, body { margin: 0; width: 512px; height: 512px; background: transparent; overflow: hidden; }
.i { width: 512px; height: 512px; border-radius: ${radius}px; background: #121212; display: grid; place-items: center; }
.t { font-family: Amiri; font-weight: 700; font-size: ${glyph}px; color: #f4f3ef; line-height: 1; transform: translateY(-${Math.round(glyph * 0.056)}px); }
</style></head><body><div class="i"><div class="t" lang="ar" dir="rtl">مَثَل</div></div></body></html>`;

const OUT = [
  { file: 'build/icon.png', size: 512, radius: 112, glyph: 250 },
  { file: 'public/apple-touch-icon.png', size: 180, radius: 0, glyph: 250 },
  { file: 'public/icon-192.png', size: 192, radius: 0, glyph: 250 },
  { file: 'public/icon-512.png', size: 512, radius: 0, glyph: 250 },
  { file: 'public/icon-maskable-512.png', size: 512, radius: 0, glyph: 200 },
];

app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 512, height: 512, show: false, transparent: true, frame: false, useContentSize: true });
  for (const o of OUT) {
    await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(page(o)));
    await new Promise((r) => setTimeout(r, 500));
    const img = await win.webContents.capturePage({ x: 0, y: 0, width: 512, height: 512 });
    const out = path.join(root, o.file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, img.resize({ width: o.size, height: o.size, quality: 'best' }).toPNG());
    console.log('Icône écrite :', o.file);
  }
  app.quit();
});
