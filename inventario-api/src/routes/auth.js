const express = require("express");
const jwt = require("jsonwebtoken");
const { usuarios } = require("../data/db");

const router = express.Router();

// POST /api/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Validar que vengan los campos
  if (!username || !password) {
    return res.status(400).json({
      error: "Usuario y contraseña son requeridos.",
    });
  }

  // Buscar usuario
  const usuario = usuarios.find(
    (u) => u.username === username && u.password === password
  );

  if (!usuario) {
    return res.status(401).json({
      error: "Credenciales incorrectas.",
    });
  }

  // Generar JWT
  const payload = {
    id: usuario.id,
    username: usuario.username,
    nombre: usuario.nombre,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "2h",
  });

  res.json({
    mensaje: "Autenticación exitosa",
    token,
    usuario: {
      id: usuario.id,
      username: usuario.username,
      nombre: usuario.nombre,
    },
  });
});

module.exports = router;
