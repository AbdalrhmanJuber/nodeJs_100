
const express = require("express");
const rateLimiter = require("./rateLimit.cjs");

const app = express();

app.use(rateLimiter);

app.get("/", (_, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
