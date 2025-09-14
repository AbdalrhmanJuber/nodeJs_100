import fs from 'fs';

console.time("readFileTime");

fs.readFile("big.txt", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.timeEnd("readFileTime");
})
