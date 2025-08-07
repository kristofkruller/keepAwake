const { formatDuration, randInt } = require('./helpers.js');

let intervalId = null;
let startTime = null;

async function moveMouse() {
  const before = await mouse.getPosition();
  const deltaX = randInt(-3, 3); // -3 és +3 közötti elmozdulás
  const deltaY = randInt(-3, 3);

  const newPos = new Point(before.x + deltaX, before.y + deltaY);

  console.log(`[${new Date().toLocaleTimeString()}] Eredeti: (${before.x}, ${before.y}) → Mozgatás: (${newPos.x}, ${newPos.y})`);

  await mouse.setPosition(newPos);
  await mouse.setPosition(before);

  console.log(`[${new Date().toLocaleTimeString()}] Visszaállítva: (${before.x}, ${before.y})`);
}

// random idozites
function scheduleNextMove() {
  const delay = randInt(50000, 70000); // 50–70 sec
  intervalId = setTimeout(async () => {
    await moveMouse();
    scheduleNextMove(); // újraindítja önmagát
  }, delay);
}

function startKeepAwake() {
  if (intervalId) {
    console.log('KeepAwake már fut.');
    return;
  }
  startTime = Date.now();
  console.log('KeepAwake elindult.');
  scheduleNextMove();
}

function stopKeepAwake() {
  if (!intervalId) {
    console.log('KeepAwake nincs futásban.');
    return;
  }
  clearTimeout(intervalId);
  intervalId = null;
  const duration = Date.now() - startTime;
  console.log(`KeepAwake leállt. Futási idő: ${formatDuration(duration)}.`);
  startTime = null;
}

module.exports = {
  stopKeepAwake,
  startKeepAwake
}