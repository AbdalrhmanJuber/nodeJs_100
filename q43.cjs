const express = require("express");
const app = express();

app.use(express.json());

function validateUser(req, res, next) {
  if (!req.body.email) {
    return res.status(400).json({ message: "Email is required" });
  }
  next();
}

app.post("/users", validateUser, (req, res) => {
  res.json({ message: "User created", user: req.body });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

