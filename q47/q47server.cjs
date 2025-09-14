const express = require("express");
const mongoose = require("mongoose");

const PORT = 4000;
const app = express();
const DB_URL = "mongodb://localhost:27017";
const DB_NAME = "Application";

mongoose
  .connect(`${DB_URL}/${DB_NAME}`)
  .then(() => {
    console.log("DATABASE CONNECTION SUCCESS");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("CONNECTION RFUSED", error.message);
  });
