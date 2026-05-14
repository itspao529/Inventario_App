require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/productos");

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Rutas
app.use("/api", authRoutes);
app.use("/api", productRoutes);

// Ruta base de prueba
app.get("/", (req, res) => {
  res.json({ mensaje: "API de Inventario funcionando correctamente" });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

 
