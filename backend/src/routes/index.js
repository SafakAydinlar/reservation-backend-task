const express = require("express");
const router = express.Router();

const authRoutes = require("./auth.routes");
const eventRoutes = require("./events.routes");
const reservationRoutes = require("./reservation.routes");
const adminRoutes = require("./admin.routes");

router.use("/auth", authRoutes);
router.use("/events", eventRoutes);
router.use("/reservations", reservationRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
