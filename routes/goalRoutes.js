const express = require("express");

const Goal = require("../models/Goal");

const router = express.Router();

router.get("/", async (req, res) => {

  res.json(await Goal.find());

});

router.post("/", async (req, res) => {

  res.json(
    await Goal.create(req.body)
  );

});

module.exports = router;