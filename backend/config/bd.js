// config/db.js
const { Pool } = require('pg'); // Importa la clase Pool de la librería pg
require('dotenv').config(); // Carga las variables de entorno desde .env

// Crea una nueva instancia de Pool con la configuración de la base de datos
// Lee las credenciales desde las variables de entorno definidas en .env
const pool = new Pool({
  user: process.env.DB_USER || 'postgres', 
  host: process.env.DB_HOST || 'localhost', 
  database: process.env.DB_NAME || 'sistema_multifamiliar_db', 
  password: process.env.DB_PASSWORD || 'tu_contraseña_aqui', 
  port: process.env.DB_PORT || 5432, // Puerto de PostgreSQL 
});

// Opcional: Agregar listeners para eventos del pool (útil para debugging)
pool.on('connect', () => {
  console.log('Conectado al pool de PostgreSQL');
});

pool.on('error', (err) => {
  console.error('Error en el pool de PostgreSQL', err);
});

// Exporta el pool para que pueda ser usado en otros archivos (como models/Pago.js)
module.exports = pool;