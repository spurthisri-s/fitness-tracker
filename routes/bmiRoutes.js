const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {

  const {
    weight,
    height
  } = req.body;

  const bmi =
    weight /
    ((height / 100) * (height / 100));

  res.json({
    bmi: bmi.toFixed(2)
  });

});

module.exports = router;