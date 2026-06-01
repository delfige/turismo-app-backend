const Package = require('../models/Paquete');   
const Reservation = require("../models/Reservacion");
async function create(req, res) {
  try {
    const {
      title,
      destination,
      price,
      startDate,
      endDate,
      duration,
      category,
      availableSlots,
    } = req.body;

    if (
      !title ||
      !destination ||
      !price ||
      !startDate ||
      !endDate ||
      !duration ||
      !availableSlots
    ) {
      return res
        .status(400)
        .json({ message: "Faltan campos obligatorios" });
    }

    if (new Date(endDate) <= new Date(startDate)) {
      return res.status(400).json({
        message:
          "La fecha de fin debe ser mayor a la de inicio",
      });
    }

    const newPackage = new Package({
      title,
      destination,
      price,
      startDate,
      endDate,
      duration,
      category,
      availableSlots,

      image: req.file
        ? req.file.filename
        : "",
    });

    await newPackage.save();

    res.status(201).json(newPackage);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
}
async function listar(req, res) {
  try {
    const { destination, date } = req.query;

    let filter = { isActive: true };

    if (destination) {
      filter.destination = {
        $regex: destination,
        $options: "i"
      };
    }

    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setMonth(end.getMonth() + 1);

      filter.startDate = {
        $gte: start,
        $lt: end
      };
    }

    const packages = await Package.find(filter);

    res.json(packages);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;

    const pkg = await Package.findById(id);

    if (!pkg || !pkg.isActive) {
      return res.status(404).json({ message: "Paquete no encontrado" });
    }

    res.json(pkg);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function update(req, res) {
  try {
    const { id } = req.params;

    const pkg = await Package.findById(id);

    if (!pkg) {
      return res.status(404).json({ message: "Paquete no encontrado" });
    }

    // validación fechas
    if (req.body.startDate && req.body.endDate) {
      if (new Date(req.body.endDate) <= new Date(req.body.startDate)) {
        return res.status(400).json({ message: "Fechas inválidas" });
      }
    }

    // 👇 ARMAMOS EL OBJETO FINAL
    const updateData = {
      ...req.body,
    };

    // 👇 SI VIENE IMAGEN
    if (req.file) {
      updateData.image = req.file.filename; // o path
    }

    const updated = await Package.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


async function remove(req, res) {
  try {
    const { id } = req.params;

    const pkg = await Package.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!pkg) {
      return res.status(404).json({ message: "Paquete no encontrado" });
    }

    res.json({ message: "Paquete desactivado correctamente" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function Estadisticas(req, res) {
  try {
    // Traemos todos los paquetes
    const paquetes = await Package.find().lean();

    // Traemos todas las reservas
    const reservas = await Reservation.find().lean();

    const resultado = paquetes.map((paquete) => {

      // Reservas relacionadas a este paquete
      const reservasDelPaquete = reservas.filter(
        (r) => String(r.package) === String(paquete._id)
      );

      // Solo reservas confirmadas
      const reservasConfirmadas = reservasDelPaquete.filter(
        (r) => r.estado === "confirmado"
      );

      // Total de viajeros confirmados
      const totalViajeros = reservasConfirmadas.reduce(
        (acumulador, reserva) => acumulador + reserva.viajeros.length,
        0
      );

      // Capacidad total (viajeros + cupos disponibles)
      const capacidadTotal = totalViajeros + paquete.availableSlots;

      // Porcentaje de ocupación
      const porcentajeOcupacion =
        capacidadTotal === 0
          ? 0
          : Math.round((totalViajeros / capacidadTotal) * 100);

      // Estado del viaje
      let estado = "Disponible";

      if (new Date(paquete.endDate) < new Date()) {
        estado = "Finalizado";
      } else if (totalViajeros >= capacidadTotal) {
        estado = "Completo";
      } else if (paquete.availableSlots <= 5) {
        estado = "Pocos cupos";
      }

      return {
        ...paquete,

        // métricas agregadas
        cantidadReservas: reservasDelPaquete.length,
        reservasConfirmadas: reservasConfirmadas.length,
        totalViajeros,
        capacidadTotal,
        porcentajeOcupacion,
        estado,
      };
    });

    res.json(resultado);

  } catch (error) {
    console.error("Error generando estadísticas de paquetes:", error);
    res.status(500).json({
      message: "Error generando estadísticas de paquetes",
    });
  }
}

module.exports = {
  create,
  getById,
  listar,
  update,
  remove,
  Estadisticas
};
