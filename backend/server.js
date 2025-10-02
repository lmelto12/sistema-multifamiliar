// server.js
const express = require('express');
const cors = require('cors'); // Importa el middleware CORS
require('dotenv').config(); // Carga las variables de entorno desde .env
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Importa las rutas de los módulos
const pagosRoutes = require('./routes/pagos'); // Rutas para Pagos y Recibos
const morosidadRoutes = require('./routes/morosidad'); // Rutas para Morosidad
const reportesRoutes = require('./routes/reportes'); // Rutas para Reportes

// Inicializa la aplicación Express
const app = express();

// Puerto del servidor (desde variable de entorno o por defecto 3000)
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON en el body
app.use(express.json());

// Middleware para manejar CORS (permite solicitudes desde otros dominios, útil para React frontend)
app.use(cors());

// Ruta simple para verificar que el servidor esté corriendo
app.get('/', (req, res) => {
  res.json({ message: 'API del Sistema Multifamiliar - Backend funcionando!' });
});

// Monta las rutas de los módulos bajo el prefijo /api
app.use('/api/pagos', pagosRoutes); // Rutas de Pagos y Recibos
app.use('/api/morosidad', morosidadRoutes); // Rutas de Morosidad
app.use('/api/reportes', reportesRoutes); // Rutas de Reportes
// Aquí puedes añadir más rutas para otros módulos: /api/auth, /api/usuarios, /api/departamentos, etc.

// Configuración de Swagger
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Sistema Multifamiliar API",
      version: "1.0.0",
      description: "API para la gestión del sistema multifamiliar",
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
      },
    ],
  },
  apis: [
    "./routes/*.js", // Lee las anotaciones JSDoc en los archivos de rutas
    "./swagger/*.js" // Lee los archivos de definición de Swagger
  ], // Asegúrate de que las rutas apunten a donde tienes tus definiciones de Swagger
};

const specs = swaggerJsdoc(options);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(specs)
);

// Middleware de manejo de errores 404 (debe ir después de las rutas)
app.use((req, res, next) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware de manejo de errores general (debe ir al final)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Inicia el servidor escuchando en el puerto especificado
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
  console.log(`Documentación de la API disponible en http://localhost:${PORT}/api-docs`);
});

module.exports = app; // Exporta la app por si necesitas usarla en tests o otros archivos