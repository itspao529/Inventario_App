const usuarios = [
  { id: 1, username: "admin", password: "1234", nombre: "Administrador" },
  { id: 2, username: "bodeguero", password: "bodega123", nombre: "Juan Pérez" },
];

const productos = [
  { id: 1, name: "Laptop Dell Inspiron 15", stock: 12, qrCode: "PROD-001", descripcion: "Laptop Dell Inspiron 15, Intel Core i5, 8GB RAM, 512GB SSD" },
  { id: 2, name: "Mouse Logitech MX Master", stock: 30, qrCode: "PROD-002", descripcion: "Mouse inalámbrico Logitech MX Master 3S, 8000 DPI" },
  { id: 3, name: "Teclado Mecánico RGB", stock: 4, qrCode: "PROD-003", descripcion: "Teclado mecánico switches azules, retroiluminación RGB" },
  { id: 4, name: "Monitor Samsung 24\"", stock: 8, qrCode: "PROD-004", descripcion: "Monitor Samsung Full HD 24 pulgadas, 75Hz, panel IPS" },
  { id: 5, name: "Auriculares Sony WH-1000XM5", stock: 15, qrCode: "PROD-005", descripcion: "Auriculares over-ear con cancelación activa de ruido" },
  { id: 6, name: "Webcam Logitech C920", stock: 20, qrCode: "PROD-006", descripcion: "Cámara web Full HD 1080p, micrófono estéreo integrado" },
  { id: 7, name: "Disco Duro Externo 2TB", stock: 9, qrCode: "PROD-007", descripcion: "Disco duro externo Seagate 2TB USB 3.0" },
  { id: 8, name: "Hub USB-C 7 en 1", stock: 25, qrCode: "PROD-008", descripcion: "Hub USB-C con HDMI 4K, 3x USB-A, SD card, carga 100W" },
  { id: 9, name: "iPad Air 5ta Gen", stock: 6, qrCode: "PROD-009", descripcion: "Apple iPad Air 10.9 pulgadas, 256GB, WiFi, chip M1" },
  { id: 10, name: "Silla Ergonómica", stock: 3, qrCode: "PROD-010", descripcion: "Silla de oficina ergonómica con soporte lumbar ajustable" },
  { id: 11, name: "Impresora HP LaserJet", stock: 5, qrCode: "PROD-011", descripcion: "Impresora láser monocromática HP LaserJet Pro M404n" },
  { id: 12, name: "Router WiFi 6 AX3000", stock: 11, qrCode: "PROD-012", descripcion: "Router TP-Link WiFi 6, doble banda, hasta 3000 Mbps" },
  { id: 13, name: "Switch 24 Puertos", stock: 7, qrCode: "PROD-013", descripcion: "Switch Cisco Catalyst 24 puertos Gigabit administrable" },
  { id: 14, name: "UPS 1500VA", stock: 4, qrCode: "PROD-014", descripcion: "UPS APC Back-UPS 1500VA, 900W, 8 tomas protegidas" },
  { id: 15, name: "Proyector Epson", stock: 2, qrCode: "PROD-015", descripcion: "Proyector Epson PowerLite, WXGA 1280x800, HDMI/USB" },
];

module.exports = { usuarios, productos };
