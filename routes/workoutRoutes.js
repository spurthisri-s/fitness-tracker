const express = require("express");

const Workout = require("../models/Workout");

const router = express.Router();

router.get("/", async (req, res) => {

  const workouts =
  await Workout.find();

  res.json(workouts);

});

router.post("/", async (req, res) => {

  const workout =
  await Workout.create(req.body);

  res.json(workout);

});

module.exports = router;