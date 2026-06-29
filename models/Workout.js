const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  title: String,
  duration: Number,
  calories: Number
});

module.exports = mongoose.model("Workout", workoutSchema);