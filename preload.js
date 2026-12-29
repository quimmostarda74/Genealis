const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  pick: () => ipcRenderer.invoke('pick'),
  write: (dir, nome, texto) => ipcRenderer.invoke('write', dir, nome, texto)
});
