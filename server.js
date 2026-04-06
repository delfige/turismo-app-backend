require("dotenv").config();
const app = require("./api/app/app");

require("dotenv").config();

const connectDB = require("./api/app/config/database");
connectDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});