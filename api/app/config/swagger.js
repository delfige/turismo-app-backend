const swaggerJsDoc = require("swagger-jsdoc");
const path = require("path");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Turismo",
      version: "1.0.0",
      description: "Documentación de la API de turismo"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ]
  },
  apis: [path.join(__dirname, "../routes/*.js")]
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;