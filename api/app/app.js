require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const userRoutes = require("./routes/user");
const packageRoutes = require("./routes/paquete");
const reservationRoutes = require("./routes/reservacion");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express(); 

// -------------------
// MIDDLEWARES
// -------------------

app.use(cors({
  origin: "http://localhost:3000"
}));

      
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const path = require("path");

app.use(
  "/uploads",
  express.static(path.resolve(__dirname, "../uploads"))
);
// ROUTES
// -------------------

app.use("/packages", packageRoutes);
app.use("/users", userRoutes);
app.use("/reservations", reservationRoutes);

// -------------------
// SWAGGER
// -------------------

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = app;