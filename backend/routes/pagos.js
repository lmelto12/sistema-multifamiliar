// routes/pagos.js
const express = require('express');
const router = express.Router();
const pagoController = require('../controllers/pagoController');

// Rutas para Pagos
router.get('/', pagoController.getAll); // GET /api/pagos
router.get('/:id', pagoController.getById); // GET /api/pagos/:id
router.post('/', pagoController.create); // POST /api/pagos
router.put('/:id', pagoController.update); // PUT /api/pagos/:id
router.delete('/:id', pagoController.delete); // DELETE /api/pagos/:id

module.exports = router;