const User = require("../models/user");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function create(req, res) {
  try {
    const { nombre, apellido, email, password } = req.body;

   
    if (!nombre || !apellido || !email || !password) {
      return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }

    
    const emailNormalizado = email.toLowerCase();

    
    const existingUser = await User.findOne({ email: emailNormalizado });
    if (existingUser) {
      return res.status(400).json({ message: "El usuario ya existe" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      nombre,
      apellido,
      email: emailNormalizado,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({
      message: "Usuario creado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error al crear usuario",
      error: error.message
    });
  }
}
async function listar(req, res) {
  try {
    const search = req.query.search || "";

    const users = await User.find({
      $or: [
        { nombre: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ]
    });

    res.json(users);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const token = jwt.sign(
      { id: user._id, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        nombre: user.nombre,
        apellido: user.apellido,
        email: user.email,
        rol: user.rol
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


async function getProfile(req, res) {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
async function updateUser(req, res) {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(
      id,
      req.body,
      { returnDocument: "after" } // 👈 reemplazo de new: true
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}




async function deleteUser(req, res) {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.status(200).json({ message: "Usuario desactivado correctamente" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  create,
  listar,
  login,
  getProfile,
  updateUser,
  deleteUser
};