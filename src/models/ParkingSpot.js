const mongoose = require("mongoose");

const ParkingSpotSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  latitude: Number,
  longitude: Number,
  status: {
    type: String,
    enum: ["available", "full"],
    default: "available",
  },
  images: {
    type: [String],
    default: [],
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("ParkingSpot", ParkingSpotSchema);
