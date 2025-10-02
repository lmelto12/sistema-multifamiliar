// controllers/morosidadController.js
const Morosidad = require('../models/Morosidad');
const morosidadHelper = require('../helpers/morosidadHelper');

const morosidadController = {};

// Obtener reporte de pagos morosos
morosidadController.getReporteMorosidad = async (req, res) => {
  try {
    const diasLimite = parseInt(req.query.dias_limite) || 90; // Permitir filtrar por días límite
    const pagosMorosos = await Morosidad.getPagosMorosos(diasLimite);
    res.json(pagosMorosos);
  } catch (error) {
    console.error('Error en getReporteMorosidad:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Endpoint para activar manualmente la verificación y envío de notificaciones
morosidadController.verificarYMandarNotificaciones = async (req, res) => {
  try {
    await morosidadHelper.verificarYMandarNotificaciones();
    res.json({ message: 'Verificación de morosidad completada. Notificaciones enviadas si fue necesario.' });
  } catch (error) {
    console.error('Error en verificarYMandarNotificaciones:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = morosidadController;