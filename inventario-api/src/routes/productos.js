const express = require("express");
const { productos } = require("../data/db");
const { verificarToken } = require("../middleware/auth");

const router = express.Router();

// GET /api/productos — Devuelve listado completo (protegido)
router.get("/productos", verificarToken, (req, res) => {
  res.json(productos);
});

// GET /api/productos/:id — Devuelve un producto específico (protegido)
router.get("/productos/:id", verificarToken, (req, res) => {
  const id = parseInt(req.params.id);
  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({
      error: "Producto no encontrado.",
    });
  }

  res.json(producto);
});

// GET /api/productos/qr/:qrCode — Busca por código QR (protegido)
router.get("/productos/qr/:qrCode", verificarToken, (req, res) => {
  const { qrCode } = req.params;
  const producto = productos.find((p) => p.qrCode === qrCode);

  if (!producto) {
    return res.status(404).json({
      error: "Código QR no válido o producto no encontrado.",
    });
  }

  res.json(producto);
});

// PUT /api/productos/:id — Actualiza stock (protegido)
router.put("/productos/:id", verificarToken, (req, res) => {
  const id = parseInt(req.params.id);
  const { cantidad } = req.body;

  // Validaciones de entrada
  if (cantidad === undefined || cantidad === null) {
    return res.status(400).json({
      error: "El campo 'cantidad' es requerido.",
    });
  }

  const cantidadNum = parseInt(cantidad);

  if (isNaN(cantidadNum) || cantidadNum <= 0) {
    return res.status(400).json({
      error: "La cantidad debe ser un número entero positivo.",
    });
  }

  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    return res.status(404).json({
      
      error: "Producto no encontrado.",
    });
  }

  // Validar que no quede stock negativo
  if (producto.stock - cantidadNum < 0) {
    return res.status(400).json({
      error: `Stock insuficiente. Stock actual: ${producto.stock}, solicitado: ${cantidadNum}.`,
    });
  }

  producto.stock -= cantidadNum;

  res.json({
    mensaje: "Stock actualizado correctamente.",
    producto,
  });
});

module.exports = router;
