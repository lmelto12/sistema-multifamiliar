// controllers/reporteController.js
const Reporte = require('../models/Reporte');

const reporteController = {};

// Obtener reporte de ingresos
reporteController.getIngresos = async (req, res) => {
  try {
    const filters = req.query; // Filtros vienen como query params
    const ingresos = await Reporte.getIngresos(filters);
    res.json(ingresos);
  } catch (error) {
    console.error('Error en getIngresos:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Obtener reporte de egresos
reporteController.getEgresos = async (req, res) => {
  try {
    const filters = req.query; // Filtros vienen como query params
    const egresos = await Reporte.getEgresos(filters);
    res.json(egresos);
  } catch (error) {
    console.error('Error en getEgresos:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Opcional: Obtener un resumen (suma total) de ingresos y egresos en un periodo
reporteController.getResumen = async (req, res) => {
  try {
    const { fecha_inicio, fecha_fin } = req.query;

    // Obtener ingresos totales
    const ingresosFiltrados = await Reporte.getIngresos({ fecha_inicio, fecha_fin });
    const totalIngresos = ingresosFiltrados.reduce((sum, item) => sum + parseFloat(item.monto || 0), 0);

    // Obtener egresos totales
    const egresosFiltrados = await Reporte.getEgresos({ fecha_inicio, fecha_fin });
    // Ajustar esta línea si se usa la tabla PAGO_PERSONAL
    const totalEgresos = egresosFiltrados.reduce((sum, item) => sum + parseFloat(item.total_pagado || item.monto || 0), 0);

    res.json({
      periodo: { fecha_inicio, fecha_fin },
      total_ingresos: totalIngresos,
      total_egresos: totalEgresos,
      balance: totalIngresos - totalEgresos
    });
  } catch (error) {
    console.error('Error en getResumen:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = reporteController;