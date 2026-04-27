const Package = require('../models/Paquete');   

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
      availableSlots
    } = req.body;
 
    if (!title || !destination || !price || !startDate || !endDate || !duration  || !availableSlots) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

   
    if (new Date(endDate) <= new Date(startDate)) {
      return res.status(400).json({ message: "La fecha de fin debe ser mayor a la de inicio" });
    }

    const newPackage = new Package(req.body);

    await newPackage.save();

    res.status(201).json(newPackage);

  } catch (error) {
    res.status(500).json({ error: error.message });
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

    // Validar fechas si vienen
    if (req.body.startDate && req.body.endDate) {
      if (new Date(req.body.endDate) <= new Date(req.body.startDate)) {
        return res.status(400).json({ message: "Fechas inválidas" });
      }
    }

    const updated = await Package.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}async function remove(req, res) {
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

module.exports = {
  create,
  getById,
  listar,
  update,
  remove
};
