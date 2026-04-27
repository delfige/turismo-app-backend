const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth"); 
const admin = require("../middleware/admin");
const packageController = require("../controllers/paquete");

/**
 * @swagger
 * /packages:
 *   post:
 *     summary: Crear un nuevo paquete turístico (solo admin)
 *     tags: [Packages]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             title: "Viaje a Bali"
 *             destination: "Bali"
 *             description: "7 días en Bali"
 *             price: 2500
 *             startDate: "2026-07-10"
 *             endDate: "2026-07-17"
 *             duration: 7
 *             availableSlots: 20
 *             image: "bali.jpg"
 *             category: "playa"
 *             isActive: true
 *     responses:
 *       201:
 *         description: Paquete creado correctamente
 *       500:
 *         description: Error del servidor
 */
router.post("/", packageController.create);

/**
 * @swagger
 * /packages:
 *   get:
 *     summary: Obtener paquetes turísticos
 *     tags: [Packages]
 *     parameters:
 *       - in: query
 *         name: destination
 *         schema:
 *           type: string
 *         description: Filtrar por destino
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           example: "2026-07-01"
 *         description: Filtrar por fecha (mes)
 *     responses:
 *       200:
 *         description: Lista de paquetes
 *       500:
 *         description: Error del servidor
 */
router.get("/", packageController.listar);


/**
 * @swagger
 * /packages/{id}:
 *   get:
 *     summary: Obtener un paquete por ID
 *     tags: [Packages]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del paquete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Paquete encontrado
 *       404:
 *         description: Paquete no encontrado
 */
router.get("/:id", packageController.getById);

/**
 * @swagger
 * /packages/{id}:
 *   put:
 *     summary: Editar un paquete turístico (solo admin)
 *     tags: [Packages]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del paquete
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             title: "Viaje a Bali actualizado"
 *             price: 3000
 *             availableSlots: 15
 *     responses:
 *       200:
 *         description: Paquete actualizado correctamente
 */
router.put("/:id", auth, admin, packageController.update);

/**
 * @swagger
 * /packages/{id}:
 *   delete:
 *     summary: Eliminar (desactivar) un paquete (solo admin)
 *     tags: [Packages]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del paquete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Paquete eliminado correctamente
 *       404:
 *         description: Paquete no encontrado
 */
router.delete("/:id", auth, admin, packageController.remove);



module.exports = router;