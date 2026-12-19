// Test de fumée de la version compilée : charge dist/index.html avec les mêmes réglages
// que l'application, relève les violations de la CSP et vérifie que l'interface s'affiche.
// N'active pas le démarrage automatique. Usage : npx electron scripts/smoke.cjs
const { app, BrowserWindow } = require('electron');
const path = require('node:path');

app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
  const problems = [];
  win.webContents.on('console-message', (e) => {
    if (e.level === 'error' || /Content Security Policy|Refused/.test(e.message)) problems.push(e.message);
  });
  await win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  await new Promise((r) => setTimeout(r, 1500));
  const text = await win.webContents.executeJavaScript('document.body.innerText.slice(0, 80)');
  const fonts = await win.webContents.executeJavaScript('document.fonts.ready.then(() => [...document.fonts].filter(f => f.status === "loaded").length)');
  console.log('Interface :', JSON.stringify(text));
  console.log('Polices chargées :', fonts);
  console.log(problems.length ? 'PROBLÈMES :\n' + problems.join('\n') : 'Aucune violation de la CSP ni erreur.');
  app.quit();
});
