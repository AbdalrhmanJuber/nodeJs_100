import fs from "fs";

fs.readFile("file.txt", (err, data) => {
  if(err) throw err;
  
  console.log("file read done");

  setImmediate(() => {
    console.log("after-read");
  });
});
