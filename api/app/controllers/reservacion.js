const Reservation = require("../models/Reservacion");
const Package = require("../models/Paquete");

function create(req, res) {

  const { user, package: packageId, travelers } = req.body;

  Package.findById(packageId)
    .then(pkg => {

      if (!pkg) {
        return res.status(404).json({ message: "Paquete no encontrado" });
      }

      if (pkg.availableSlots < travelers.length) {
        return res.status(400).json({ message: "No hay cupos suficientes" });
      }

      const totalPrice = pkg.price * travelers.length;

      const reservation = new Reservation({
        user,
        package: packageId,
        travelers,
        totalPrice
      });

      pkg.availableSlots -= travelers.length;

      return Promise.all([reservation.save(), pkg.save()]);
    })
    .then(result => {
      res.status(201).json(result[0]);
    })
    .catch(error => {
      res.status(500).json(error);
    });

}
function listar(req, res) {

  Reservation.find()
    .populate("user")
    .populate("package")
    .then(reservations => {
      res.json(reservations);
    })
    .catch(error => {
      res.status(500).json(error);
    });

}
function getByUser(req, res) {

  const { userId } = req.params;

  Reservation.find({ user: userId })
    .populate("package")
    .then(reservations => {
      res.json(reservations);
    })
    .catch(error => {
      res.status(500).json(error);
    });

}
function cancel(req, res) {

  const { id } = req.params;

  Reservation.findById(id)
    .then(reservation => {

      if (!reservation) {
        return res.status(404).json({ message: "Reserva no encontrada" });
      }

      if (reservation.status === "cancelled") {
        return res.status(400).json({ message: "La reserva ya está cancelada" });
      }

      reservation.status = "cancelled";

      return Package.findById(reservation.package)
        .then(pkg => {

          pkg.availableSlots += reservation.travelers.length;

          return Promise.all([reservation.save(), pkg.save()]);
        });
    })
    .then(result => {
      res.json(result[0]);
    })
    .catch(error => {
      res.status(500).json(error);
    });

}
module.exports = {
  create,
    getByUser,
    cancel,
  listar
};