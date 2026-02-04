const mongoose = require("mongoose");

const HouseSchema = new mongoose.Schema({
  communityId: mongoose.Schema.Types.ObjectId,
  houseNumber: Number,
  currentLoad: Number
});

module.exports = mongoose.model("House", HouseSchema);
