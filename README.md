Tercer Desafío Práctico: Sistema de Inventario Inteligente (QR)
🎓 Información Académica
Institución: Universidad Don Bosco

Facultad: Facultad de Ingeniería

Escuela: Ingeniería en Computación

Asignatura: Diseño y Programación de Software Multiplataforma

Estudiantes: * Paola Castillo
             * Angel Aleman


Cumplimiento del desafío: 100%

📖 Descripción del Proyecto
Este sistema es una solución integral para la gestión de inventarios mediante códigos QR. Implementa una arquitectura cliente-servidor con una API REST segura y una aplicación móvil funcional que permite:

Autenticación de usuarios con JWT.

Escaneo de productos para consulta de stock en tiempo real.

Actualización de existencias con validaciones de seguridad para evitar stock negativo.

🛠️ Stack Tecnológico
Backend (inventario-api)
Node.js & Express: Servidor de API.

JWT (JSON Web Tokens): Seguridad y protección de rutas.

Estructura: Controladores y rutas segmentadas para escalabilidad.

Frontend (Aplicación de inventario)
React Native: Desarrollo móvil multiplataforma.

React Navigation: Gestión de flujo de pantallas (Stack Navigator).

Lector QR: Integración con cámara para captura de identificadores.

AsyncStorage: Persistencia local del token de sesión.

🚀 Guía de Ejecución
1. Iniciar el Servidor (Backend)
cd inventario-api
npm install
npm start

2. Iniciar la Aplicación (Frontend)
cd "Aplicación de inventario"
npm install
npx expo start

📁 Estructura del Proyecto
inventario-api/: Endpoints de autenticación y gestión de productos.

Aplicación de inventario/:

screens/: Login, Products, Scanner y ProductDetails.

services/: Lógica de conexión con la API.

navigation/: Flujo de navegación de la app.

🎥 Video de Demostración

https://youtu.be/LczIMR_QCvY?si=he7KfIlEW5WH1wEA
