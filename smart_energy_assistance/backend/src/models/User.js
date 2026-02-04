const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, enum: ["admin", "user"] },
  houseId: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model("User", UserSchema);
