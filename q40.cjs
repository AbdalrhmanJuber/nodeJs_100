const express = require("express");

app = express();

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  res.json({ id });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
