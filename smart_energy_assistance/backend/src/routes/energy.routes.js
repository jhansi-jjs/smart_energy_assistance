const router = require("express").Router();
const { calculateWastage } = require("../services/energy.service");

router.post("/wastage", (req, res) => {
  const { solar, wind, used } = req.body;
  res.json(calculateWastage(solar, wind, used));
});

module.exports = router;
