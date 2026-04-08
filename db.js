const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/smart_door_lock");

    console.log("MongoDB Connected ✅");
  } catch (error) {
    console.log("Connection Error ❌", error);
  }
};

module.exports = connectDB;