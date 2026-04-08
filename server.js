const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors()); // optional, avoids cross-origin issues
app.use(express.json()); // allows JSON body parsing
app.use(express.static("public")); // serve HTML/CSS/JS frontend
app.use(express.static(path.join(__dirname, "module/public")));


// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/smart_door_lock")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB Connection Error ❌", err));

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  pin: { type: String, required: true },
});

// User Model
const User = mongoose.model("User", userSchema);

// Test route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "module/public/index.html"));
});

// Add User API
app.post("/add-user", async (req, res) => {
  try {
    const { username, pin } = req.body;

    if (!username || !pin) {
      return res.status(400).send("Missing data ❌");
    }

    const newUser = new User({ username, pin });
    await newUser.save();

    res.send("User saved successfully ✅");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving user ❌");
  }
});

// Login API
app.post("/login", async (req, res) => {
  try {
    const { username, pin } = req.body;

    if (!username || !pin) {
      return res.status(400).send("Missing data ❌");
    }

    const user = await User.findOne({ username, pin });

    if (user) {
      res.send("Access Granted ✅");
    } else {
      res.send("Invalid Username or PIN ❌");
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error ❌");
  }
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT} 🚀`);
});