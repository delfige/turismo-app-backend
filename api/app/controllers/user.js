const User = require("../models/user");



async function create(req, res) {

  try {

    const user = new User(req.body);

    await user.save();

    res.status(201).json(user);

  } catch (error) {

    res.status(500).json({
      message: "Error al crear usuario",
      error: error.message
    });

  }

}
function listar(req, res) {

  User.find()
    .then(users => {

      res.status(200).json(users);

    })
    .catch(error => {

      res.status(500).json({
        message: "Error al obtener usuarios",
        error: error
      });

    });

}

module.exports = {
  create,
  listar
};