const mongoose = require("mongoose");

const CommunitySchema = new mongoose.Schema({
  name: String,
  maxPowerLimit: Number,
  currentLoad: Number
});

module.exports = mongoose.model("Community", CommunitySchema);
