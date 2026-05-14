import api from "./api";

// GET /api/productos
export const getProducts = async () => {
  const response = await api.get("/productos");
  return response.data;
};

// GET /api/productos/:id
export const getProductById = async (id) => {
  const response = await api.get(`/productos/${id}`);
  return response.data;
};

// GET /api/productos/qr/:qrCode
export const getProductByQRCode = async (qrCode) => {
  const response = await api.get(`/productos/qr/${qrCode}`);
  return response.data;
};

// PUT /api/productos/:id  — body: { cantidad }
export const updateProductStock = async (id, quantity) => {
  const response = await api.put(`/productos/${id}`, { cantidad: quantity });
  // La API devuelve { mensaje, producto }
  return response.data.producto;
};
