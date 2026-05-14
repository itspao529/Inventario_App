Tercer Desafío Práctico: Sistema de Inventario Inteligente (QR)
🎓 Información Académica
Institución: Universidad Don Bosco

Facultad: Facultad de Ingeniería

Escuela: Ingeniería en Computación

Asignatura: Diseño y Programación de Software Multiplataforma

Estudiantes: * Paola Castillo

Ángel Alemán

Cumplimiento del desafío: 100%

📖 Descripción del Proyecto
Este sistema es una solución integral para la gestión de inventarios mediante códigos QR. Implementa una arquitectura cliente-servidor con una API REST segura y una aplicación móvil funcional que permite:

Autenticación: Acceso seguro de usuarios con JWT.

Consulta en Tiempo Real: Escaneo de productos para verificar stock instantáneamente.

Gestión de Existencias: Actualización de inventario con validaciones para evitar stock negativo.

🛠️ Stack Tecnológico
Backend (inventario-api)
Node.js & Express: Servidor de API robusto.

JWT (JSON Web Tokens): Seguridad y protección de rutas privadas.

Arquitectura: Controladores y rutas segmentadas para mayor escalabilidad.

Frontend (Aplicación de inventario)
React Native: Desarrollo móvil multiplataforma.

React Navigation: Gestión de flujo de pantallas mediante Stack Navigator.

Lector QR: Integración con la cámara para captura de identificadores únicos.

AsyncStorage: Persistencia local del token de sesión para mantener el login.

🚀 Guía de Ejecución
1. Iniciar el Servidor (Backend)
Bash
cd inventario-api
npm install
npm start
2. Iniciar la Aplicación (Frontend)
Bash
cd "Aplicación de inventario"
npm install
npx expo start
📁 Estructura del Proyecto
inventario-api/: Contiene los endpoints de autenticación y lógica de productos.

Aplicación de inventario/:

screens/: Pantallas de Login, Products, Scanner y ProductDetails.

services/: Lógica de conexión y consumo de la API REST.

navigation/: Configuración del flujo de navegación de la app.

🎥 Video de Demostración
▶️ Ver Video del Proyecto en YouTube
