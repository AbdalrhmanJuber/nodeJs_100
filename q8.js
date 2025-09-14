import fs from "node:fs";

fs.writeFile("out.txt", "Hello,", (err) => {
  if (err) console.error(err);
  else {
    console.log("file written successfully");
  }
});

fs.appendFile("out.txt", "World.", (err) => {
  if (err) throw err;
  console.log('The "data to append" was appended to file!');
});
