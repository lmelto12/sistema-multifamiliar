// routes/morosidad.js
const express = require('express');
const router = express.Router();
const morosidadController = require('../controllers/morosidadController');

// Rutas para Morosidad
router.get('/reporte', morosidadController.getReporteMorosidad); // GET /api/morosidad/reporte
router.post('/verificar-notificaciones', morosidadController.verificarYMandarNotificaciones); // POST /api/morosidad/verificar-notificaciones

module.exports = router;