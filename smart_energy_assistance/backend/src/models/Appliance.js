const mongoose = require("mongoose");

const ApplianceSchema = new mongoose.Schema({
  houseId: mongoose.Schema.Types.ObjectId,
  name: String,
  watts: Number,
  hours: Number,
  isHeavy: Boolean
});

module.exports = mongoose.model("Appliance", ApplianceSchema);
