const fs = require("node:fs/promises");

async function readfileAsync() {
  try {
    const data = await fs.readFile("big.txt");
    console.log(data.length);
  } catch (err) {
    console.error("Error reading file:", err);
  }
}


readfileAsync();
