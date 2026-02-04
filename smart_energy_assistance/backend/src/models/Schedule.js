const mongoose = require("mongoose");

const ScheduleSchema = new mongoose.Schema({
  communityId: mongoose.Schema.Types.ObjectId,
  houseId: mongoose.Schema.Types.ObjectId,
  appliance: String,
  startTime: String,
  endTime: String,
  status: String
});

module.exports = mongoose.model("Schedule", ScheduleSchema);
