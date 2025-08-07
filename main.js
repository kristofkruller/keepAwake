const { app, Tray, Menu } = require('electron');
const path = require('path');
const { mouse, Point } = require('@nut-tree-fork/nut-js');

let tray = null;
let intervalId = null;
let startTime = null;

async function moveMouse() {
  const pos = await mouse.getPosition();

  console.log(`[${new Date().toLocaleTimeString()}] Egér pozíció (${pos.x}, ${pos.y}) ...`);

  await mouse.setPosition(new Point(pos.x + 1, pos.y));
  await mouse.setPosition(pos);
}

function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
}


function startKeepAwake() {
  if (intervalId) {
    console.log('KeepAwake már fut.');
    return;
  }
  startTime = Date.now();
  console.log('KeepAwake elindult.');
  moveMouse();
  intervalId = setInterval(moveMouse, 60000);
}

function stopKeepAwake() {
  if (!intervalId) {
    console.log('KeepAwake nincs futásban.');
    return;
  }
  clearInterval(intervalId);
  intervalId = null;
  const duration = Date.now() - startTime;
  console.log(`KeepAwake leállt. Futási idő: ${formatDuration(duration)}.`);
  startTime = null;
}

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