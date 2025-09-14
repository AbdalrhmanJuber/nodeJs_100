const express = require("express");
const escape = require("escape-html"); 

const app = express();

app.get("/greet", (req, res) => {
  const name = req.query.name || "Guest";
  const safeName = escape(name); 
  res.send(`Hello, ${safeName}!`);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
