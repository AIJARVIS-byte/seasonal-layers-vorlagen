const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
app.disableHardwareAcceleration();
function make() {
  const w = new BrowserWindow({ width: 1000, height: 800, backgroundColor: '#0d241b', title: 'Seasonal Layers' });
  w.setMenuBarVisibility(false);
  w.loadFile(path.join(__dirname, 'docs', 'index.html'));
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  // Jede Vorlage landet direkt im Downloads-Ordner, ohne Nachfrage.
  w.webContents.session.on('will-download', (e, item) => {
    item.setSavePath(path.join(app.getPath('downloads'), item.getFilename()));
    item.once('done', (_e, state) => { if (state === 'completed') shell.showItemInFolder(item.getSavePath()); });
  });
}
process.on('uncaughtException', () => {});
app.whenReady().then(make);
app.on('window-all-closed', () => app.quit());
