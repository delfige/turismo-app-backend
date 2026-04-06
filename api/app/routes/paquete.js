const express = require("express");
const router = express.Router();

const packageController = require("../controllers/paquete");

/**
 * @swagger
 * /packages:
 *   post:
 *     summary: Crear un nuevo paquete turístico
 *     tags: [Packages]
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
 *   put:
 *     summary: Editar un paquete turístico
 *     tags: [Packages]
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
 *       404:
 *         description: Paquete no encontrado
 *       500:
 *         description: Error del servidor
 */
router.put("/:id", packageController.update);



module.exports = router;