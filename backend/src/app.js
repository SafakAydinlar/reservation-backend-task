const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));


const authRoutes = require("./routes/auth.routes");
const eventRoutes = require("./routes/events.routes");
const reservationRoutes = require("./routes/reservation.routes");


app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/reservation", reservationRoutes);


module.exports = app;
