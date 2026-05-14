# 📦 Sistema de Inventario Inteligente con QR

![React Native](https://img.shields.io/badge/React%20Native-Mobile-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![Expo](https://img.shields.io/badge/Expo-Go-black?logo=expo)
![Status](https://img.shields.io/badge/Estado-Funcional-success)

---

## 🎓 Información Académica

**Institución:** Universidad Don Bosco  
**Facultad:** Facultad de Ingeniería  
**Escuela:** Ingeniería en Computación  
**Asignatura:** Diseño y Programación de Software Multiplataforma  

### 👨‍💻 Estudiantes
- Paola Castillo
- Ángel Alemán

✅ **Cumplimiento del desafío:** 100%

---

# 📖 Descripción del Proyecto

El **Sistema de Inventario Inteligente con QR** es una solución multiplataforma para la gestión de inventarios mediante códigos QR.

El proyecto implementa una arquitectura cliente-servidor utilizando una API REST segura y una aplicación móvil desarrollada en React Native.

La aplicación permite:

- 🔐 Autenticación segura mediante JWT.
- 📷 Escaneo de códigos QR para consultar productos.
- 📦 Consulta de stock en tiempo real.
- ➕ Actualización de existencias.
- ⚠️ Validaciones para evitar stock negativo.
- 💾 Persistencia de sesión con AsyncStorage.

---

# 🛠️ Stack Tecnológico

## 🔧 Backend — `inventario-api`

- Node.js
- Express.js
- JWT (JSON Web Tokens)
- Arquitectura basada en rutas y controladores

### Funcionalidades del Backend
- Login seguro
- Protección de rutas privadas
- Gestión de productos
- Validaciones de inventario

---

## 📱 Frontend — `Aplicación de inventario`

- React Native
- Expo
- React Navigation
- AsyncStorage
- QR Scanner

### Funcionalidades del Frontend
- Inicio de sesión
- Navegación entre pantallas
- Escaneo QR
- Consulta de productos
- Actualización de stock

---

# 🚀 Guía de Ejecución

## 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/itspao529/Inventario_App.git
```

---

## 2️⃣ Ejecutar el Backend

```bash
cd inventario-api
npm install
npm start
```

Servidor ejecutándose en:

```bash
http://localhost:3000
```

---

## 3️⃣ Ejecutar el Frontend

```bash
cd "Aplicación de inventario"
npm install
npx expo start
```

Luego:

- Escanear el QR con Expo Go
- O ejecutar en emulador Android/iOS

---

# 📁 Estructura del Proyecto

```bash
inventario-api/
│
├── controllers/
├── routes/
├── middleware/
├── models/
└── server.js

Aplicación de inventario/
│
├── screens/
├── services/
├── navigation/
├── components/
└── App.js
```

---

# 📱 Pantallas Principales

- 🔑 Login
- 📦 Lista de Productos
- 📷 Escáner QR
- 📄 Detalle de Producto

---

# 🔒 Seguridad

El sistema utiliza autenticación basada en JWT para proteger las rutas privadas y garantizar el acceso seguro a la información.

El token se almacena localmente utilizando AsyncStorage para mantener la sesión activa.

---

# 🎥 Video de Demostración

▶️ [Ver video del proyecto en YouTube](https://youtu.be/LczIMR_QCvY?si=07AA37TAB1yY1OtX)

---

# 📌 Estado del Proyecto

✅ Proyecto finalizado  
✅ Aplicación funcional  
✅ API conectada correctamente  
✅ Escaneo QR operativo  

---

# 👨‍💻 Autores

**Paola Castillo**  
**Ángel Alemán**

Universidad Don Bosco — 2026
