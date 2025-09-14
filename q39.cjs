const express = require("express");

const app = express();

app.get("/ok", (req, res) => {
  res.send("Ok route is working!!");
});

app.listen(3000, () => {
  console.log("Server is working in port 3000");
});
