import fs from "fs";

const readable = fs.createReadStream("big.txt");

const writable = fs.createWriteStream("big_copy.txt");

function manualPipe(src, dest) {
  src.on("data", (chunk) => { 
    // Write returns false if buffer is full
    const canContinue = dest.write(chunk);

    if (!canContinue) {
      // Pause readable until 'drain' event
      src.pause();
      dest.once("drain", () => {
        src.resume();
      });
    }
  });

  src.on("end", () => {
    dest.end();
    console.log("Finished copying file!");
  });

  src.on("error", (err) => {
    console.error("Readable error:", err);
  });

  dest.on("error", (err) => {
    console.error("Writable error:", err);
  });
}

manualPipe(readable, writable);


 
