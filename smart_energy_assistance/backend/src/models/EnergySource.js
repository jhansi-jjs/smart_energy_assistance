const mongoose = require("mongoose");

const EnergySourceSchema = new mongoose.Schema({
  type: { type: String, enum: ["solar", "wind"], required: true },
  availablePower: Number,
  wastedPower: Number,
  timeSlot: String // day / night
});

module.exports = mongoose.model("EnergySource", EnergySourceSchema);
