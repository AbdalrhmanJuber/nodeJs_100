const express = require('express');
const app = express();

app.get('/error', (req, res, next) => {
  const err = new Error("Something went wrong!");
  next(err);
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});


