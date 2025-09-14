import fs from "fs";
import zlib from "zlib";

const input = fs.createReadStream("big.txt");
const output = fs.createWriteStream("big.txt.gz");

input.pipe(zlib.createGzip()).pipe(output);

output.on("finish", () => {
  console.log("File compressed to big.txt.gz");
});
