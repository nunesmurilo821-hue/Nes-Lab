// NES Lab para desktop (licença MIT)
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const janela = new BrowserWindow({
    width: 1280, height: 860, title: 'NES Lab', backgroundColor: '#1d2440',
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false }
  });
  janela.loadFile(path.join(__dirname, 'index.html'));
});
app.on('window-all-closed', () => app.quit());
