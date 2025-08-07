const spawn = require("cross-spawn");

console.log("Teszt: npm start...");

const proc = spawn("npm", ["start"], { stdio: "pipe" });

let hadError = false;

proc.stdout.on("data", data => {
  const output = data.toString();
  process.stdout.write(output);
});

proc.stderr.on("data", data => {
  const error = data.toString();
  hadError = true;
  process.stderr.write(error);
});

setTimeout(() => {
  proc.kill("SIGTERM");

  if (hadError) {
    console.error("❌ Hiba történt az indítás során.");
    process.exit(1);
  } else {
    console.log("✅ npm start hibamentesen elindult.");
    process.exit(0);
  }
}, 5000); // 5 másodperc elég, hogy Electron hibát dobjon ha gond van
