// routes/reportes.js
const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');

// Rutas para Reportes
router.get('/ingresos', reporteController.getIngresos); // GET /api/reportes/ingresos
router.get('/egresos', reporteController.getEgresos); // GET /api/reportes/egresos
router.get('/resumen', reporteController.getResumen); // GET /api/reportes/resumen

module.exports = router;