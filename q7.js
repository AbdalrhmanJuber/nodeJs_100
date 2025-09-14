import fs from "fs";

// --- Sync version (blocks the event loop) ---
console.log("Reading sync...")
const dataSync = fs.readFileSync("file.txt");
console.log("Sync bytes:", dataSync.length);

// --- Async version (non-blocking) ---
fs.readFile("file.txt", (err, data) => {
  if (err) throw err;
  console.log("Async bytes:", data.length);
});

console.log("Reading async..."); // runs before async log
