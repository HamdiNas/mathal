// Processus principal de l'application de bureau.
// - Fenêtre sans barre de titre système (la barre de navigation de l'app en tient lieu).
// - Lancement automatique à l'ouverture de session Windows (activé par défaut, réglable).
// - Notification de rappel quand une séance est à faire.
const { app, BrowserWindow, Notification, ipcMain, session, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

// Le mode développement (serveur local) n'existe jamais dans l'application installée.
const isDev = !app.isPackaged && process.argv.includes('--dev');
const DEV_URL = 'http://localhost:5173';
const APP_PAGE = pathToFileURL(path.join(__dirname, '..', 'dist', 'index.html')).href;
const APP_ID = 'com.mathal.app';
let win = null;

// Une seule instance : relancer l'app ramène la fenêtre existante au premier plan.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  });
}

// ── Lancement au démarrage de Windows ──
// En développement, Windows doit relancer electron.exe avec le dossier de l'app en argument.
const loginItem = (openAtLogin) =>
  app.isPackaged
    ? { openAtLogin, path: process.execPath }
    : { openAtLogin, path: process.execPath, args: [path.resolve(__dirname, '..')] };

const getAutoStart = () => app.getLoginItemSettings(loginItem(false)).openAtLogin;
const setAutoStart = (on) => app.setLoginItemSettings(loginItem(on));

/** Au tout premier lancement, on active le démarrage automatique (le rappel demandé). */
function initAutoStartOnce() {
  const flag = path.join(app.getPath('userData'), 'autostart-initialise');
  if (fs.existsSync(flag)) return;
  setAutoStart(true);
  fs.writeFileSync(flag, new Date().toISOString());
}

function createWindow() {
  win = new BrowserWindow({
    width: 1180,
    height: 840,
    minWidth: 760,
    minHeight: 600,
    title: 'Mathal',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    backgroundColor: '#f4f3ef',
    autoHideMenuBar: true,
    titleBarStyle: 'hidden',
    titleBarOverlay: { color: '#f4f3ef', symbolColor: '#121212', height: 56 },
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      webviewTag: false,
      devTools: !app.isPackaged,
    },
  });
  win.once('ready-to-show', () => win.show());
  // Les liens externes s'ouvrent dans le navigateur, jamais dans l'app.
  // Seuls les liens https sont acceptés (aucun file:, ms-*, etc.).
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternal(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  // La fenêtre ne quitte jamais l'application : toute navigation est bloquée.
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.on('will-redirect', (e) => e.preventDefault());
  win.webContents.on('will-attach-webview', (e) => e.preventDefault());
  if (isDev) win.loadURL(DEV_URL);
  else win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  win.on('closed', () => (win = null));
}

const isSafeExternal = (url) => {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
};

/** Les messages ne sont acceptés que s'ils viennent de la page de l'application. */
function fromApp(event) {
  const url = event.senderFrame?.url ?? '';
  if (isDev) return url.startsWith(DEV_URL + '/');
  return url.split(/[?#]/)[0] === APP_PAGE;
}
const guard = (handler) => (event, ...args) => {
  if (!fromApp(event)) throw new Error('Origine refusée');
  return handler(event, ...args);
};
const text = (v, max) => String(v ?? '').slice(0, max);

ipcMain.handle('autostart:get', guard(() => getAutoStart()));
ipcMain.handle('autostart:set', guard((_e, on) => {
  setAutoStart(Boolean(on));
  return getAutoStart();
}));
ipcMain.handle('notify', guard((_e, payload) => {
  const title = text(payload?.title, 80);
  const body = text(payload?.body, 240);
  if (!Notification.isSupported()) return false;
  const n = new Notification({ title, body, silent: false });
  n.on('click', () => {
    if (!win) return createWindow();
    win.show();
    win.focus();
  });
  n.show();
  return true;
}));

app.whenReady().then(() => {
  app.setAppUserModelId(APP_ID); // nécessaire aux notifications Windows
  // Aucune autorisation sensible (caméra, micro, position, presse-papiers…) n'est jamais accordée.
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
  session.defaultSession.setPermissionCheckHandler(() => false);
  initAutoStartOnce();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
