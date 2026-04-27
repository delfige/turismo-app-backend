const mongoose = require("mongoose");

const viajerosSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  apellido: {
    type: String,
    required: true
  },
  dni: {
    type: String,
    required: true
  }
});

const reservationSchema = new mongoose.Schema({

  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  package: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Paquete",
    required: true
  },

  viajeros: [viajerosSchema],

  preciototal: {
    type: Number,
    required: true
  },
  
  estado: {
    type: String,
    enum: ["pendiente", "confirmado", "cancelado"],
    default: "pendiente"
  }

}, { timestamps: true });

module.exports = mongoose.model("Reservation", reservationSchema);