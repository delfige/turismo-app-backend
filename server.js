
require("dotenv").config();
const app = require("./api/app/app");
const Database = require("./api/app/config/database");
const CONFIG = require("./api/app/config/config");


Database.connect()
  .then(() => {
    console.log("Base de datos conectada ✅");

    
    app.listen(CONFIG.PORT, (err) => {
      if (err) return console.log(err);
      console.log(`Servidor corriendo en el puerto: ${CONFIG.PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error conectando a la base de datos:", err);
  });