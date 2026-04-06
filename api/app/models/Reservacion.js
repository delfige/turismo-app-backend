const mongoose = require("mongoose");

const travelerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  dni: {
    type: String,
    required: true
  }
});

const reservationSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  package: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Paquete",
    required: true
  },

  travelers: [travelerSchema],

  totalPrice: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Reservation", reservationSchema);