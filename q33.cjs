const fs = require("node:fs/promises");

/* allSettled never rejects — it reports the outcome of every promise, even errors.
race rejects or resolves immediately based on whichever promise settles first */


async function readAsyncFileAllSettled() {
  try {
    const [data1, data2] = await Promise.allSettled([
      fs.readFile("big.txt"),
      fs.readFile("missing.txt"),
    ]);
    console.log("data1", data1.value);
    console.log("data2", data2.value);
  } catch (err) {
    console.error(err);
  }
}

async function readAsyncFileRace() {
  try {
    const [data1, data2] = await Promise.race([
      fs.readFile("big.txt"),
      fs.readFile("missing.txt"),
    ]);
    console.log("data1", data1);
    console.log("data2", data2);
  } catch (err) {
    console.error(err);
  }
}
/* readAsyncFile(); */
readAsyncFileRace();
