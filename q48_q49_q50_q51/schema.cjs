const express = require("express");
const mongoose = require("mongoose");

const PORT = 4000;
const app = express();
const DB_URL = "mongodb://localhost:27017";
const DB_NAME = "Application";

app.use(express.json());

mongoose
  .connect(`${DB_URL}/${DB_NAME}`)
  .then(() => {
    console.log("DATABASE CONNECTION SUCCESS");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("CONNECTION REFUSED", error.message);
  });

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ // email validation
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Index example
userSchema.index({ email: 1, createdAt: -1 });

const User = mongoose.model("User", userSchema);

//
// ROUTES
//

// CREATE user
app.post("/users", async (req, res) => {
  try {
    const user = new User({ email: req.body.email });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ user by email
app.get("/users/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE user email
app.put("/users/:email", async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { email: req.params.email },
      { email: req.body.newEmail },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE user
app.delete("/users/:email", async (req, res) => {
  try {
    const result = await User.deleteOne({ email: req.params.email });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

