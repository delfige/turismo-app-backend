const express = require("express");
const router = express.Router();

const reservationController = require("../controllers/reservacion");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");
/**
 * @swagger
 * /reservations:
 *   post:
 *     summary: Crear una reserva
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             package: "64f123abc123abc123abc123"
 *             viajeros:
 *               - nombre: "Delfina"
 *                 apellido: "Gerea"
 *                 dni: "12345678"
 *               - nombre: "Juan"
 *                 apellido: "Perez"
 *                 dni: "87654321"
 *     responses:
 *       201:
 *         description: Reserva creada correctamente
 *       400:
 *         description: No hay cupos suficientes
 *       401:
 *         description: No autorizado
 */
router.post("/", auth, reservationController.create);

/**
 * @swagger
 * /reservations:
 *   get:
 *     summary: Obtener todas las reservas
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de reservas
 */


router.get("/", auth, reservationController.listar);


/**
 * @swagger
 * /reservations/user/{userId}:
 *   get:
 *     summary: Obtener reservas de un usuario
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reservas del usuario
 */
router.get("/user/:userId", auth, reservationController.getByUser);

/**
 * @swagger
 * /reservations/{id}/cancel:
 *   put:
 *     summary: Cancelar una reserva
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la reserva
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reserva cancelada correctamente
 *       400:
 *         description: La reserva ya está cancelada
 *       404:
 *         description: Reserva no encontrada
 */
router.put("/:id/cancel", auth, reservationController.cancel);

/**
 * @swagger
 * /reservations/{id}/confirm:
 *   put:
 *     summary: Confirmar una reserva (solo admin)
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la reserva
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reserva confirmada correctamente
 *       400:
 *         description: No se puede confirmar una reserva cancelada
 *       404:
 *         description: Reserva no encontrada
 *       403:
 *         description: Acceso solo para administradores
 */
router.put("/:id/confirm", auth, admin, reservationController.confirmacion);



module.exports = router;