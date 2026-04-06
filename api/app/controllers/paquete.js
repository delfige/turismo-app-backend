const Package = require('../models/Paquete');   

function create(req, res) {

  const newPackage = new Package(req.body);

  newPackage.save()
  .then(pkg => {
    res.status(201).json(pkg);
  })
  .catch(error => {
    res.status(500).json(error);
  });

}

function listar(req, res) {

  const { destination, date } = req.query;

  let filter = { isActive: true };

  if (destination) {
  filter.destination = {
    $regex: destination,
    $options: "i" // ignora mayúsculas/minúsculas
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

  Package.find(filter)
  .then(packages => {
    res.json(packages);
  })
  .catch(error => {
    res.status(500).json(error);
  });

}
function update(req, res) {
  const { id } = req.params;

  Package.findByIdAndUpdate(id, req.body, { new: true })
    .then(pkg => {
      if (!pkg) {
        return res.status(404).json({ message: "Paquete no encontrado" });
      }
      res.json(pkg);
    })
    .catch(error => {
      res.status(500).json(error);
    });
}
function remove(req, res) {
  const { id } = req.params;

  Package.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  )
    .then(pkg => {
      if (!pkg) {
        return res.status(404).json({ message: "Paquete no encontrado" });
      }
      res.json({ message: "Paquete eliminado correctamente" });
    })
    .catch(error => {
      res.status(500).json(error);
    });
}

module.exports = {
  create,

  listar,
  update,
  remove
};
