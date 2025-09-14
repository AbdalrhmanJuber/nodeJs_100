const fs = require("node:fs/promises");

async function readFileAsync() {
  try {
    const [data1, data2] = await Promise.all([
      fs.readFile("big.txt"),
      fs.readFile("big_copy.txt"),
    ]);
    console.log(data1.length + data2.length);
  } catch (err) {
    console.error(err);
  }
}

readFileAsync();

