// models/Morosidad.js
const pool = require('../config/db');

const Morosidad = {};

// Obtiene pagos pendientes que han superado el límite de días (90 por defecto)
// y opcionalmente calcula días de retraso
Morosidad.getPagosMorosos = async (diasLimite = 90) => {
  const query = `
    SELECT 
      p.id_pago,
      p.id_departamento,
      p.fecha_pago as fecha_vencimiento,
      p.monto,
      p.estado,
      p.tipo,
      d.id_contrato,
      c.CI_residente,
      r.correo,
      -- Calcula días de retraso desde la fecha_pago
      (CURRENT_DATE - p.fecha_pago) AS dias_retraso
    FROM 
      PAGO p
    JOIN 
      DEPARTAMENTO d ON p.id_departamento = d.id_departamento
    JOIN 
      CONTRATO c ON d.id_contrato = c.id_contrato
    JOIN 
      RESIDENTE r ON c.CI_residente = r.CI_residente
    WHERE 
      p.estado = 'Pendiente' -- Solo pagos pendientes
      AND (CURRENT_DATE - p.fecha_pago) > $1 -- Días de retraso mayores al límite
    ORDER BY 
      p.fecha_pago ASC; -- Ordenar por fecha de vencimiento más antigua
  `;
  const values = [diasLimite];
  const result = await pool.query(query, values);
  return result.rows;
};

// Opcional: Si se quiere llevar un registro de notificaciones enviadas
// CREATE TABLE NOTIFICACION_MOROSIDAD (
//   id_notificacion SERIAL PRIMARY KEY,
//   id_pago INT REFERENCES PAGO(id_pago),
//   fecha_envio TIMESTAMP DEFAULT NOW(),
//   medio VARCHAR(50), -- 'email', 'sms', etc.
//   contenido TEXT
// );

// Morosidad.registrarNotificacion = async (id_pago, medio, contenido) => {
//   const query = 'INSERT INTO NOTIFICACION_MOROSIDAD (id_pago, medio, contenido) VALUES ($1, $2, $3) RETURNING *';
//   const values = [id_pago, medio, contenido];
//   const result = await pool.query(query, values);
//   return result.rows[0];
// };

module.exports = Morosidad;