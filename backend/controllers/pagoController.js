// controllers/pagoController.js
const Pago = require('../models/Pago');
const { crearReciboYPDF } = require('../helpers/facturacionHelper');

const pagoController = {};

pagoController.getAll = async (req, res) => {
  try {
    const filters = req.query; // Filtros vienen como query params
    const pagos = await Pago.getAll(filters);
    res.json(pagos);
  } catch (error) {
    console.error('Error en getAllPagos:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

pagoController.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const pago = await Pago.getById(id);
    if (!pago) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }
    res.json(pago);
  } catch (error) {
    console.error('Error en getPagoById:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

pagoController.create = async (req, res) => {
  try {
    const { id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto } = req.body;
    // Validaciones básicas
    if (!id_departamento || !tipo || !fecha_pago || !estado || monto === undefined) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const nuevoPago = await Pago.create({ id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto });

    // *** Generar Recibo y PDF ***
    const { recibo, rutaPDF } = await crearReciboYPDF(nuevoPago);
    console.log(`Recibo generado para pago ${nuevoPago.id_pago} en ${rutaPDF}`); // Log informativo

    // Opcional: Enviar la ruta del PDF o el ID del recibo en la respuesta
    res.status(201).json({ message: 'Pago y recibo creados exitosamente', pago: nuevoPago, reciboId: recibo.id_recibo, pdfPath: rutaPDF });
  } catch (error) {
    console.error('Error en createPago:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

pagoController.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto } = req.body;
    // Validaciones básicas
    if (!id_departamento || !tipo || !fecha_pago || !estado || monto === undefined) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const pagoActualizado = await Pago.update(id, { id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto });
    if (!pagoActualizado) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }
    res.json({ message: 'Pago actualizado exitosamente', pago: pagoActualizado });
  } catch (error) {
    console.error('Error en updatePago:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

pagoController.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const pagoEliminado = await Pago.delete(id);
    if (!pagoEliminado) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }
    res.json({ message: 'Pago eliminado exitosamente', pago: pagoEliminado });
  } catch (error) {
    console.error('Error en deletePago:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = pagoController;