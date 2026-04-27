const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  destination: {
    type: String,
    required: true,
    index: true
  },

  description: {
    type: String
  },

  price: {
    type: Number,
    required: true
  },

  startDate: {
    type: Date,
    required: true
  },

  endDate: {
    type: Date,
    required: true
  },

  duration: {
    type: Number,
    required: true
  },

  availableSlots: {
    type: Number,
    default: 0
  },
    category: {
    type: String
  },

  image: {
    type: String
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Paquete", packageSchema);