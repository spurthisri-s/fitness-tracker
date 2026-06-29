const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  targetWeight: Number,
  targetCalories: Number,
  status: String
});

module.exports = mongoose.model("Goal", goalSchema);