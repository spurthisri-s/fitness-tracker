const express = require("express");

const Diet = require("../models/Diet");

const router = express.Router();

router.get("/", async (req, res) => {

  res.json(await Diet.find());

});

router.post("/", async (req, res) => {

  res.json(
    await Diet.create(req.body)
  );

});

module.exports = router;