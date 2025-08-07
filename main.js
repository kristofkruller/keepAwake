const { app, Tray, Menu } = require('electron');
const path = require('path');
const { stopKeepAwake, startKeepAwake } = require('./controller.js');
let tray = null;

app.whenReady().then(() => {
  tray = new Tray(path.join(__dirname, 'mouse-48.png'));
  const contextMenu = Menu.buildFromTemplate([
    { label: 'Start KeepAwake', click: startKeepAwake },
    { label: 'Stop KeepAwake', click: stopKeepAwake },
    { type: 'separator' },
    { label: 'Kilépés', role: 'quit' }
  ]);
  tray.setToolTip('KeepAwake app');
  tray.setContextMenu(contextMenu);
});