const express = require("express");
const app = express();
const path = require("path");


app.use("/static", express.static(path.join(__direname, "public")));


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
