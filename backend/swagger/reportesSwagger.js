// swagger/reportesSwagger.js
const reportesSwagger = {
  '/reportes/ingresos': {
    get: {
      summary: 'Obtener reporte de ingresos',
      description: 'Lista los pagos registrados como ingresos (estado = Pagado), filtrados por fecha, tipo de servicio, tipo de mantenimiento y departamento.',
      tags: ['Reportes'],
      parameters: [
        {
          name: 'fecha_inicio',
          in: 'query',
          description: 'Fecha de inicio para filtrar ingresos (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        },
        {
          name: 'fecha_fin',
          in: 'query',
          description: 'Fecha de fin para filtrar ingresos (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        },
        {
          name: 'tipo_servicio',
          in: 'query',
          description: 'Tipo de servicio (e.g., Agua, Luz)',
          required: false,
          schema: { type: 'string' }
        },
        {
          name: 'tipo_mantenimiento',
          in: 'query',
          description: 'Tipo de mantenimiento (e.g., Preventivo, Correctivo)',
          required: false,
          schema: { type: 'string' }
        },
        {
          name: 'id_departamento',
          in: 'query',
          description: 'ID del departamento',
          required: false,
          schema: { type: 'integer' }
        },
        {
          name: 'tipo_ingreso', // Opcional, para distinguir entre servicio, mantenimiento, alquiler
          in: 'query',
          description: 'Tipo de ingreso (e.g., servicio, mantenimiento, alquiler_area)',
          required: false,
          schema: { type: 'string' }
        }
      ],
      responses: {
        200: {
          description: 'Lista de ingresos',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/Ingreso'
                }
              }
            }
          }
        }
      }
    }
  },
  '/reportes/egresos': {
    get: {
      summary: 'Obtener reporte de egresos',
      description: 'Lista los pagos al personal (egresos), filtrados por fecha, cargo o CI del personal.',
      tags: ['Reportes'],
      parameters: [
        {
          name: 'fecha_inicio',
          in: 'query',
          description: 'Fecha de inicio para filtrar egresos (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        },
        {
          name: 'fecha_fin',
          in: 'query',
          description: 'Fecha de fin para filtrar egresos (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        },
        {
          name: 'cargo',
          in: 'query',
          description: 'Cargo del personal',
          required: false,
          schema: { type: 'string' }
        },
        {
          name: 'CI_personal',
          in: 'query',
          description: 'CI del personal',
          required: false,
          schema: { type: 'string' }
        }
      ],
      responses: {
        200: {
          description: 'Lista de egresos',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                items: {
                  // Usar el esquema correcto según la implementación real (PAGO o PAGO_PERSONAL)
                  $ref: '#/components/schemas/Egreso'
                }
              }
            }
          }
        }
      }
    }
  },
  '/reportes/resumen': {
    get: {
      summary: 'Obtener resumen de ingresos y egresos',
      description: 'Calcula el total de ingresos, egresos y el balance neto para un periodo específico.',
      tags: ['Reportes'],
      parameters: [
        {
          name: 'fecha_inicio',
          in: 'query',
          description: 'Fecha de inicio del periodo (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        },
        {
          name: 'fecha_fin',
          in: 'query',
          description: 'Fecha de fin del periodo (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        }
      ],
      responses: {
        200: {
          description: 'Resumen de ingresos y egresos',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Resumen'
              }
            }
          }
        }
      }
    }
  }
};

const schemas = {
  Ingreso: {
    type: 'object',
    properties: {
      id_pago: { type: 'integer', example: 1 },
      fecha_pago: { type: 'string', format: 'date', example: '2024-05-01' },
      monto: { type: 'number', format: 'decimal', example: 150.00 },
      estado: { type: 'string', example: 'Pagado' },
      tipo_pago: { type: 'string', example: 'Transferencia' },
      id_departamento: { type: 'integer', example: 1 },
      CI_residente: { type: 'string', example: '999111' },
      correo: { type: 'string', example: 'juan@mail.com' },
      tipo_servicio: { type: 'string', example: 'Agua' },
      tipo_mantenimiento: { type: 'string', example: 'Preventivo' },
      nombre_area_alquilada: { type: 'string', example: 'Salón de Eventos' }
    }
  },
  // Esquema para egresos (ajustar según la implementación real)
  Egreso: {
    type: 'object',
    properties: {
      CI_personal: { type: 'string', example: '555111' },
      cargo: { type: 'string', example: 'Guardia' },
      salario: { type: 'number', format: 'decimal', example: 2500.00 },
      fecha_contra: { type: 'string', format: 'date', example: '2023-01-01' },
      total_pagado: { type: 'number', format: 'decimal', example: 2500.00 } // Si se agrupa por personal
      // id_pago_personal: { type: 'integer', example: 1 }, // Si se usa tabla PAGO_PERSONAL
      // monto: { type: 'number', format: 'decimal', example: 2500.00 }, // Si se usa tabla PAGO_PERSONAL
      // descripcion: { type: 'string', example: 'Pago nómina Mayo 2024' } // Si se usa tabla PAGO_PERSONAL
    }
  },
  Resumen: {
    type: 'object',
    properties: {
      periodo: {
        type: 'object',
        properties: {
          fecha_inicio: { type: 'string', format: 'date', example: '2024-05-01' },
          fecha_fin: { type: 'string', format: 'date', example: '2024-05-31' }
        }
      },
      total_ingresos: { type: 'number', format: 'decimal', example: 15000.00 },
      total_egresos: { type: 'number', format: 'decimal', example: 8000.00 },
      balance: { type: 'number', format: 'decimal', example: 7000.00 } // total_ingresos - total_egresos
    }
  }
};

module.exports = { reportesSwagger, schemas };