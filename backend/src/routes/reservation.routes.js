const express = require("express");
const router = express.Router();
const ReservationController = require("../controllers/reservation.controller");
const authMiddleware = require("../middlewares/auth.middleware");


router.use(authMiddleware);


router.post("/", ReservationController.createReservation);


router.patch("/:id/confirm", ReservationController.confirmReservation);


router.delete("/:id", ReservationController.cancelReservation);


router.get("/", ReservationController.getMyReservations);

module.exports = router;
