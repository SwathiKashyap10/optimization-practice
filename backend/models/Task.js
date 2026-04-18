const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    index: true // Optimization: fast search
  },
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending",
    index: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);