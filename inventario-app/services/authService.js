import api from "./api";

export const login = async (username, password) => {
  // Llama al endpoint real POST /api/login
  const response = await api.post("/login", { username, password });
  // La API devuelve { token, usuario, mensaje }
  return response.data.token;
};
