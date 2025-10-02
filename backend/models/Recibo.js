// models/Recibo.js
const pool = require('../config/db');

const Recibo = {};

Recibo.getByPagoId = async (id_pago) => {
  const query = 'SELECT * FROM RECIBO WHERE id_pago = $1';
  const result = await pool.query(query, [id_pago]);
  return result.rows[0]; // Un pago debería tener un solo recibo asociado
};

Recibo.create = async (reciboData) => {
  const { id_pago, id_dispositivo, razonsocial, monto, fecha, estado, detalle } = reciboData;
  const query = 'INSERT INTO RECIBO (id_pago, id_dispositivo, razonsocial, monto, fecha, estado, detalle) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *';
  const values = [id_pago, id_dispositivo, razonsocial, monto, fecha, estado, detalle];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// Opcional: Actualizar o eliminar recibo si es necesario
Recibo.update = async (id_recibo, reciboData) => {
  const { id_pago, id_dispositivo, razonsocial, monto, fecha, estado, detalle } = reciboData;
  const query = 'UPDATE RECIBO SET id_pago = $1, id_dispositivo = $2, razonsocial = $3, monto = $4, fecha = $5, estado = $6, detalle = $7 WHERE id_recibo = $8 RETURNING *';
  const values = [id_pago, id_dispositivo, razonsocial, monto, fecha, estado, detalle, id_recibo];
  const result = await pool.query(query, values);
  return result.rows[0];
};

Recibo.delete = async (id_recibo) => {
  const query = 'DELETE FROM RECIBO WHERE id_recibo = $1 RETURNING *';
  const result = await pool.query(query, [id_recibo]);
  return result.rows[0];
};

module.exports = Recibo;