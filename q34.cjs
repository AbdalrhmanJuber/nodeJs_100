const fs = require("node:fs/promises");

function safe(asyncFn) {
  return async (...args) => {
    try {
      const data = await asyncFn(...args);
      return [null, data];
    } catch (err) {
      return [err, null];
    }
  };
}

const readFileSafe = safe(fs.readFile);

(async () => {
  const [err, data] = await readFileSafe("big.txt");
  if (err) {
    console.error("Error reading file:", err.message);
  } else {
    console.log("File length:", data.length);
  }
})();
