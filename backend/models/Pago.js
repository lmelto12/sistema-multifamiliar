// models/Pago.js
const pool = require('../config/db'); // Asumiendo conexión a DB aquí

const Pago = {};

Pago.getAll = async (filters = {}) => {
  // Construcción dinámica de la consulta con filtros
  let query = `
    SELECT p.*, d.id_contrato, c.CI_residente, r.correo, m.tipo_mantenimiento, m.descripcion as descripcion_mantenimiento
    FROM PAGO p
    JOIN DEPARTAMENTO d ON p.id_departamento = d.id_departamento
    JOIN CONTRATO c ON d.id_contrato = c.id_contrato
    JOIN RESIDENTE r ON c.CI_residente = r.CI_residente
    LEFT JOIN MANTENIMIENTO m ON p.id_mantenimiento = m.id_mantenimiento
  `;
  const conditions = [];
  const values = [];

  if (filters.id_departamento) {
    conditions.push(`p.id_departamento = $${values.length + 1}`);
    values.push(filters.id_departamento);
  }
  if (filters.estado) {
    conditions.push(`p.estado = $${values.length + 1}`);
    values.push(filters.estado);
  }
  if (filters.fecha_inicio) {
    conditions.push(`p.fecha_pago >= $${values.length + 1}`);
    values.push(filters.fecha_inicio);
  }
  if (filters.fecha_fin) {
    conditions.push(`p.fecha_pago <= $${values.length + 1}`);
    values.push(filters.fecha_fin);
  }
  if (filters.tipo) {
    conditions.push(`p.tipo = $${values.length + 1}`);
    values.push(filters.tipo);
  }
  if (filters.id_mantenimiento) {
    conditions.push(`p.id_mantenimiento = $${values.length + 1}`);
    values.push(filters.id_mantenimiento);
  }

  if (conditions.length > 0) {
    query += ` WHERE ${conditions.join(' AND ')}`;
  }

  query += ` ORDER BY p.fecha_pago DESC`; // Ordenar por fecha de pago descendente

  const result = await pool.query(query, values);
  return result.rows;
};

Pago.getById = async (id_pago) => {
  const query = `
    SELECT p.*, d.id_contrato, c.CI_residente, r.correo, m.tipo_mantenimiento, m.descripcion as descripcion_mantenimiento
    FROM PAGO p
    JOIN DEPARTAMENTO d ON p.id_departamento = d.id_departamento
    JOIN CONTRATO c ON d.id_contrato = c.id_contrato
    JOIN RESIDENTE r ON c.CI_residente = r.CI_residente
    LEFT JOIN MANTENIMIENTO m ON p.id_mantenimiento = m.id_mantenimiento
    WHERE p.id_pago = $1
  `;
  const result = await pool.query(query, [id_pago]);
  return result.rows[0];
};

Pago.create = async (pagoData) => {
  const { id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto } = pagoData;
  const query = 'INSERT INTO PAGO (id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
  const values = [id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto];
  const result = await pool.query(query, values);
  return result.rows[0];
};

Pago.update = async (id_pago, pagoData) => {
  const { id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto } = pagoData;
  const query = 'UPDATE PAGO SET id_departamento = $1, id_mantenimiento = $2, tipo = $3, fecha_pago = $4, estado = $5, monto = $6 WHERE id_pago = $7 RETURNING *';
  const values = [id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto, id_pago];
  const result = await pool.query(query, values);
  return result.rows[0];
};

Pago.delete = async (id_pago) => {
  const query = 'DELETE FROM PAGO WHERE id_pago = $1 RETURNING *';
  const result = await pool.query(query, [id_pago]);
  return result.rows[0];
};

module.exports = Pago;