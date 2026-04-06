const express = require("express");
const router = express.Router();

const reservationController = require("../controllers/reservacion");

router.post("/", reservationController.create);
router.get("/", reservationController.listar);
router.get("/user/:userId", reservationController.getByUser);
router.put("/:id/cancel", reservationController.cancel);


module.exports = router;