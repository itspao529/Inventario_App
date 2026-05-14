const jwt = require("jsonwebtoken");

const verificarToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  // Verificar que viene el header Authorization
  if (!authHeader) {
    return res.status(401).json({
      error: "Acceso denegado. Token no proporcionado.",
    });
  }

  // El header debe tener formato: Bearer <token>
  const partes = authHeader.split(" ");
  if (partes.length !== 2 || partes[0] !== "Bearer") {
    return res.status(401).json({
      error: "Formato de token inválido. Use: Bearer <token>",
    });
  }

  const token = partes[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload; // Guardamos el usuario en la request
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        error: "Token expirado. Por favor inicie sesión nuevamente.",
      });
    }
    return res.status(403).json({
      error: "Token inválido.",
    });
  }
};

module.exports = { verificarToken };
