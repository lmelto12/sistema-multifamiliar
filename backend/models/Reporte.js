// models/Reporte.js
const pool = require('../config/db');

const Reporte = {};

// Reporte de Ingresos
// Obtiene pagos (ingresos) filtrados por fecha, tipo de servicio, tipo de mantenimiento, y departamento
Reporte.getIngresos = async (filters = {}) => {
  let query = `
    SELECT 
      p.id_pago,
      p.fecha_pago,
      p.monto,
      p.estado,
      p.tipo as tipo_pago,
      d.id_departamento,
      c.CI_residente,
      r.correo,
      s.tipo_servicio,
      m.tipo_mantenimiento,
      ac.nombre as nombre_area_alquilada,
      p.descripcion_mantenimiento -- Asumiendo que este campo puede existir o se obtiene del join con MANTENIMIENTO
    FROM PAGO p
    JOIN DEPARTAMENTO d ON p.id_departamento = d.id_departamento
    JOIN CONTRATO c ON d.id_contrato = c.id_contrato
    JOIN RESIDENTE r ON c.CI_residente = r.CI_residente
    LEFT JOIN SERVICIO s ON p.id_pago IN (SELECT id_pago FROM RECIBO r2 JOIN PAGO p2 ON r2.id_pago = p2.id_pago WHERE p2.id_servicio = s.id_servicio) -- Conexión indirecta si aplica
    LEFT JOIN MANTENIMIENTO m ON p.id_mantenimiento = m.id_mantenimiento
    LEFT JOIN alquila a ON p.id_pago = a.id_pago -- Asumiendo una tabla 'alquila' que registra alquileres y tiene id_pago
    LEFT JOIN AREA_COMUN ac ON a.id_area = ac.id_area
    WHERE p.estado = 'Pagado' -- Solo pagos efectivamente realizados
  `;
  const conditions = [];
  const values = [];

  if (filters.fecha_inicio) {
    conditions.push(`p.fecha_pago >= $${values.length + 1}`);
    values.push(filters.fecha_inicio);
  }
  if (filters.fecha_fin) {
    conditions.push(`p.fecha_pago <= $${values.length + 1}`);
    values.push(filters.fecha_fin);
  }
  if (filters.tipo_servicio) {
    conditions.push(`s.tipo_servicio = $${values.length + 1}`);
    values.push(filters.tipo_servicio);
  }
  if (filters.tipo_mantenimiento) {
    conditions.push(`m.tipo_mantenimiento = $${values.length + 1}`);
    values.push(filters.tipo_mantenimiento);
  }
  if (filters.id_departamento) {
    conditions.push(`p.id_departamento = $${values.length + 1}`);
    values.push(filters.id_departamento);
  }
  // Añadir filtro para tipo de ingreso si es necesario (e.g., alquiler de área común)
  if (filters.tipo_ingreso) {
     if (filters.tipo_ingreso === 'alquiler_area') {
         conditions.push(`ac.id_area IS NOT NULL`); // Si es alquiler, debe haber un registro en 'alquila' y 'AREA_COMUN'
     } else if (filters.tipo_ingreso === 'servicio') {
         conditions.push(`s.id_servicio IS NOT NULL`); // Si es servicio, debe haber un servicio asociado
     } else if (filters.tipo_ingreso === 'mantenimiento') {
         conditions.push(`m.id_mantenimiento IS NOT NULL`); // Si es mantenimiento, debe haber un mantenimiento asociado
     }
     // Pueden añadirse más tipos según sea necesario
  }

  if (conditions.length > 0) {
    query += ` AND ${conditions.join(' AND ')}`;
  }

  query += ` ORDER BY p.fecha_pago DESC`;

  const result = await pool.query(query, values);
  return result.rows;
};

// Reporte de Egresos
// Obtiene pagos al personal (egresos) filtrados por fecha y departamento (o personal)
Reporte.getEgresos = async (filters = {}) => {
  let query = `
    SELECT 
      pe.CI_personal,
      pe.cargo,
      pe.salario,
      pe.fecha_contra,
      SUM(p.monto) as total_pagado -- Asumiendo que hay pagos registrados en PAGO para personal (o una tabla PAGO_PERSONAL)
    FROM PERSONAL pe
    -- JOIN PAGO p ON pe.CI_personal = p.CI_beneficiario -- Ejemplo si CI_personal es el beneficiario en PAGO
    -- JOIN PAGO_PERSONAL pp ON pe.CI_personal = pp.CI_personal -- Ejemplo con tabla intermedia
    LEFT JOIN PAGO p ON pe.CI_personal = p.CI_beneficiario -- Asumiendo CI_beneficiario en PAGO
    WHERE 1=1 -- Condición base para facilitar ANDs
  `;
  const conditions = [];
  const values = [];

  // Filtros comunes (adaptar según la estructura real de pagos al personal)
  if (filters.fecha_inicio) {
    conditions.push(`p.fecha_pago >= $${values.length + 1}`);
    values.push(filters.fecha_inicio);
  }
  if (filters.fecha_fin) {
    conditions.push(`p.fecha_pago <= $${values.length + 1}`);
    values.push(filters.fecha_fin);
  }
  // Filtro por cargo o personal específico podría ser útil
  if (filters.cargo) {
    conditions.push(`pe.cargo = $${values.length + 1}`);
    values.push(filters.cargo);
  }
  if (filters.CI_personal) {
    conditions.push(`pe.CI_personal = $${values.length + 1}`);
    values.push(filters.CI_personal);
  }

  if (conditions.length > 0) {
    query += ` AND ${conditions.join(' AND ')}`;
  }

  query += ` GROUP BY pe.CI_personal, pe.cargo, pe.salario, pe.fecha_contra ORDER BY pe.cargo, pe.CI_personal`; // Agrupar por personal

  const result = await pool.query(query, values);
  return result.rows;
};

// *** OPCIÓN MÁS REALISTA PARA EGRESOS ***
// Si no se usan la tabla PAGO para egresos, sino una tabla específica como PAGO_PERSONAL
// CREATE TABLE PAGO_PERSONAL (
//   id_pago_personal SERIAL PRIMARY KEY,
//   CI_personal VARCHAR(20) REFERENCES PERSONAL(CI_personal),
//   monto DECIMAL(10,2),
//   fecha_pago DATE,
//   descripcion TEXT
// );

// En ese caso, el modelo sería:
/*
const Reporte = {};

Reporte.getIngresos = async (filters = {}) => {
  // ... mismo código que arriba ...
};

Reporte.getEgresos = async (filters = {}) => {
  let query = `
    SELECT 
      pp.id_pago_personal,
      pp.fecha_pago,
      pp.monto,
      pp.descripcion,
      pe.CI_personal,
      pe.cargo,
      pe.salario
    FROM PAGO_PERSONAL pp
    JOIN PERSONAL pe ON pp.CI_personal = pe.CI_personal
    WHERE 1=1
  `;
  const conditions = [];
  const values = [];

  if (filters.fecha_inicio) {
    conditions.push(`pp.fecha_pago >= $${values.length + 1}`);
    values.push(filters.fecha_inicio);
  }
  if (filters.fecha_fin) {
    conditions.push(`pp.fecha_pago <= $${values.length + 1}`);
    values.push(filters.fecha_fin);
  }
  if (filters.cargo) {
    conditions.push(`pe.cargo = $${values.length + 1}`);
    values.push(filters.cargo);
  }
  if (filters.CI_personal) {
    conditions.push(`pe.CI_personal = $${values.length + 1}`);
    values.push(filters.CI_personal);
  }

  if (conditions.length > 0) {
    query += ` AND ${conditions.join(' AND ')}`;
  }

  query += ` ORDER BY pp.fecha_pago DESC`;

  const result = await pool.query(query, values);
  return result.rows;
};
*/

module.exports = Reporte;