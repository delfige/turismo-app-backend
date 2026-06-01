const Reservation = require("../models/Reservacion");
const Package = require("../models/Paquete");
const User = require("../models/user");

async function create(req, res) {
  try {

    const { package: packageId, viajeros } = req.body;

    if (!packageId || !viajeros || viajeros.length === 0) {
      return res.status(400).json({ message: "Datos incompletos" });
    }

    const pkg = await Package.findById(packageId);

    if (!pkg || !pkg.isActive) {
      return res.status(404).json({
        message: "Paquete no encontrado"
      });
    }

    if (pkg.availableSlots < viajeros.length) {
      return res.status(400).json({
        message: "No hay cupos suficientes"
      });
    }

    // 👇 USUARIO FINAL
    const usuarioFinal = req.body.usuario || req.user.id;

    // 👇 VALIDAR USER
    const user = await User.findById(usuarioFinal);

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado",
      });
    }

    if (!user.isActive) {
      return res.status(400).json({
        message: "No se puede reservar para un usuario inactivo",
      });
    }

    const preciototal = pkg.price * viajeros.length;

    const reservation = new Reservation({
      usuario: usuarioFinal,
      package: packageId,
      viajeros,
      preciototal
    });

    pkg.availableSlots -= viajeros.length;

    await Promise.all([
      reservation.save(),
      pkg.save()
    ]);

    res.status(201).json(reservation);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}




function listar(req, res) {
  Reservation.find()
    .populate("usuario")
    .populate("package")
    .lean()
    .then(reservations => {
      res.json(reservations);
    })
    .catch(error => {
      console.log("ERROR LISTAR RESERVAS:", error);
      res.status(500).json(error);
    });
}
function getByUser(req, res) {

  const { userId } = req.params;

  Reservation.find({ usuario: userId })
    .populate("package")
    .then(reservations => {
      res.json(reservations);
    })
    .catch(error => {
      res.status(500).json(error);
    });

}

async function confirmacion(req, res) {
  try {
    const { id } = req.params;

    const reservation = await Reservation.findById(id);

    if (!reservation) {
      return res.status(404).json({ message: "Reserva no encontrada" });
    }

    if (reservation.estado === "cancelado") {
      return res.status(400).json({ message: "No se puede confirmar una reserva cancelada" });
    }

    reservation.estado = "confirmado";

    await reservation.save();

    res.json(reservation);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


function cancel(req, res) {

  const { id } = req.params;

  Reservation.findById(id)
    .then(reservation => {

      if (!reservation) {
        return res.status(404).json({ message: "Reserva no encontrada" });
      }

      if (reservation.estado === "cancelado") {
        return res.status(400).json({ message: "La reserva ya está cancelada" });
      }

      return Package.findById(reservation.package)
        .then(pkg => {

          if (!pkg) {
            return res.status(404).json({ message: "Paquete no encontrado" });
          }

          
          pkg.availableSlots += reservation.viajeros.length;

          reservation.estado = "cancelado";

          return Promise.all([reservation.save(), pkg.save()]);
        });
    })
    .then(result => {
      if (!result) return; 
      res.json(result[0]);
    })
    .catch(error => {
      console.error(error); 
      res.status(500).json({ error: error.message });
    });
  }

  
module.exports = {
  create,
    getByUser,
    confirmacion,
    cancel,
    listar
};