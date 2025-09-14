import fs from "fs";
import readline from "readline";

const stream = fs.createReadStream("input.txt");

const rl = readline.createInterface({
  input: stream
});

let lineCount = 0;

rl.on("line", () => {
  lineCount++;
});

rl.on("close", () => {
  console.log("Number of lines:", lineCount);
});
