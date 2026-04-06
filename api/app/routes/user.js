const express = require("express");
const router = express.Router();

const userController = require("../controllers/user");

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             name: "Delfina"
 *             email: "delfina@mail.com"
 *             password: "123456"
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 */
router.post("/", userController.create);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */
router.get("/", userController.listar);

module.exports = router;