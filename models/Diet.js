const mongoose = require("mongoose");

const dietSchema = new mongoose.Schema({
  meal: String,
  calories: Number,
  description: String
});

module.exports = mongoose.model("Diet", dietSchema);