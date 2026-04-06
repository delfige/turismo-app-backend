const express = require("express");

const bodyParser = require("body-parser");
const userRoutes = require("./routes/user");
const packageRoutes = require("./routes/paquete")
const reservationRoutes = require("./routes/reservacion");



const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const swaggerJsDoc = require("swagger-jsdoc");



const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use("/packages", packageRoutes);
app.use("/users", userRoutes);
app.use("/reservations", reservationRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
module.exports = app;