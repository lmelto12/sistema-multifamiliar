//app.js
const express = require('express');
const cron = require('node-cron'); // Si usas cron para morosidad
const morosidadHelper = require('./helpers/morosidadHelper');

const app = express();

// Middleware
app.use(express.json());

// Rutas de los módulos
app.use('/api/pagos', require('./routes/pagos')); // Control de Pagos y Recibos
app.use('/api/morosidad', require('./routes/morosidad')); // Control de Morosidad
app.use('/api/reportes', require('./routes/reportes')); // Reportes (futuro)
app.use('/api/pagos-personal', require('./routes/pagosPersonal')); // Pagos a Personal (futuro)
app.use('/api/pasarelas', require('./routes/pasarelasPago')); // Integración Pasarelas (futuro)

// Tarea programada para morosidad (opcional, si se usa cron)
cron.schedule('0 2 * * *', () => {
  console.log('Tarea cronológica de verificación de morosidad ejecutada.');
  morosidadHelper.verificarYMandarNotificaciones().catch(error => {
    console.error('Error en la tarea cronológica de morosidad:', error);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});