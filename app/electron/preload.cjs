// Pont minimal et sûr entre l'interface et le système (aucun accès direct à Node côté interface).
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  getAutoStart: () => ipcRenderer.invoke('autostart:get'),
  setAutoStart: (on) => ipcRenderer.invoke('autostart:set', on),
  notify: (title, body) => ipcRenderer.invoke('notify', { title, body }),
});
