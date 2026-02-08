const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  name: String,
  email: String,
  status: {
    type: String,
    default: "New"
  },
  notes: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model("Lead", leadSchema);
