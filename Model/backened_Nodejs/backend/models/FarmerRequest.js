const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema({
  location: String,
  crop: String,
  soil: String,
  fertilizer: String,
  advice: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("FarmerRequest", farmerSchema);
