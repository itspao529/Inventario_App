# inventario-api

API REST para el Sistema de Inventario Inteligente — Desafío 3.

## Instalación y ejecución

```bash
cd inventario-api
npm install
npm run dev        # con recarga automática (nodemon)
# ó
npm start          # sin nodemon
```

El servidor queda en: `http://localhost:3000`

---

## Endpoints

| Método | Ruta                       | Auth | Descripción                        |
|--------|----------------------------|------|------------------------------------|
| POST   | /api/login                 | No   | Autentica y devuelve JWT           |
| GET    | /api/productos             | Sí   | Lista todos los productos          |
| GET    | /api/productos/:id         | Sí   | Detalle de un producto por ID      |
| GET    | /api/productos/qr/:qrCode  | Sí   | Busca producto por código QR       |
| PUT    | /api/productos/:id         | Sí   | Descuenta stock del producto       |

---

## Autenticación

Todas las rutas protegidas requieren el header:
```
Authorization: Bearer <token>
```

---

## Usuarios de prueba

| Usuario    | Contraseña  |
|------------|-------------|
| admin      | 1234        |
| bodeguero  | bodega123   |

---

## Códigos QR de prueba

| Producto         | QR Code   |
|------------------|-----------|
| Laptop Dell      | PROD-001  |
| Mouse Logitech   | PROD-002  |
| Teclado Mecánico | PROD-003  |
| Monitor Samsung  | PROD-004  |
| Auriculares Sony | PROD-005  |
