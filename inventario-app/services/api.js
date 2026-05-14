// INSTRUCCIÓN: Reemplaza TU_IP_LOCAL por la IP de tu PC en la red WiFi.
// En Windows ejecuta: ipconfig  → busca "Dirección IPv4"
// En Mac/Linux ejecuta: ifconfig → busca inet
//
// Ejemplo: http://192.168.1.105:3000/api

import axios from "axios";
import { getToken } from "../storage/tokenStorage";

const API_URL = "http://192.168.31.89:3000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor: adjunta automáticamente el token JWT en cada solicitud
api.interceptors.request.use(
  async (config) => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor: maneja errores de respuesta de forma centralizada
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      if (status === 401) {
        return Promise.reject("Token inválido o expirado. Inicie sesión nuevamente.");
      }
      if (status === 403) {
        return Promise.reject("No tiene permisos para esta acción.");
      }
      if (status === 404) {
        return Promise.reject(data.error || "Recurso no encontrado.");
      }
      if (status === 400) {
        return Promise.reject(data.error || "Solicitud incorrecta.");
      }
      return Promise.reject(data.error || "Error del servidor.");
    }

    // Sin respuesta del servidor (sin conexión, IP incorrecta, etc.)
    return Promise.reject(
      "No se pudo conectar al servidor. Verifique su conexión o la IP configurada."
    );
  }
);

export default api;
