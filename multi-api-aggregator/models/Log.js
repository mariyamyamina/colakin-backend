const mongoose = require("mongoose");

const LogSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  apiResponses: { type: Object },
});

module.exports = mongoose.model("Log", LogSchema);
