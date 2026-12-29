const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path'), fs = require('fs');
const { autoUpdater } = require('electron-updater');

function janela() {
  const w = new BrowserWindow({ width: 1280, height: 820, title: 'Genealis', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true } });
  w.loadFile('index.html');
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
ipcMain.handle('pick', async () => {
  const r = await dialog.showOpenDialog({ properties: ['openDirectory', 'createDirectory'] });
  return r.canceled ? null : r.filePaths[0];
});
ipcMain.handle('write', (e, dir, nome, texto) => fs.promises.writeFile(path.join(dir, path.basename(nome)), texto, 'utf8'));

app.whenReady().then(() => {
  janela();
  if (app.isPackaged) {
    autoUpdater.on('update-downloaded', () => dialog.showMessageBox({
      message: 'Há uma nova versão da Genealis, já descarregada.', buttons: ['Reiniciar e instalar', 'Mais tarde']
    }).then(r => { if (r.response === 0) autoUpdater.quitAndInstall(); }));
    autoUpdater.checkForUpdates().catch(() => {});
  }
});
app.on('window-all-closed', () => app.quit());
