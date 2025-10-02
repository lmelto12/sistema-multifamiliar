// swagger/morosidadSwagger.js
const morosidadSwagger = {
  '/morosidad/reporte': {
    get: {
      summary: 'Obtener reporte de pagos morosos',
      description: 'Lista los pagos pendientes que han superado el límite de días de retraso (por defecto 90 días).',
      tags: ['Morosidad'],
      parameters: [
        {
          name: 'dias_limite',
          in: 'query',
          description: 'Número de días límite para considerar un pago como moroso (por defecto 90).',
          required: false,
          schema: { type: 'integer', default: 90 }
        }
      ],
      responses: {
        200: {
          description: 'Lista de pagos morosos',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/PagoMoroso'
                }
              }
            }
          }
        }
      }
    }
  },
  '/morosidad/verificar-notificaciones': {
    post: {
      summary: 'Verificar y enviar notificaciones de morosidad',
      description: 'Ejecuta manualmente la verificación de pagos morosos y envía notificaciones según el intervalo configurado.',
      tags: ['Morosidad'],
      responses: {
        200: {
          description: 'Verificación completada',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' }
                }
              }
            }
          }
        }
      }
    }
  }
};

const schemas = {
  PagoMoroso: {
    type: 'object',
    properties: {
      id_pago: { type: 'integer', example: 2 },
      id_departamento: { type: 'integer', example: 2 },
      fecha_vencimiento: { type: 'string', format: 'date', example: '2024-02-01' },
      monto: { type: 'number', format: 'decimal', example: 300.00 },
      estado: { type: 'string', example: 'Pendiente' },
      tipo: { type: 'string', example: 'Efectivo' },
      id_contrato: { type: 'integer', example: 2 },
      CI_residente: { type: 'string', example: '999222' },
      correo: { type: 'string', example: 'maria@mail.com' },
      dias_retraso: { type: 'integer', example: 120 } // Días desde la fecha_vencimiento
    }
  }
};

module.exports = { morosidadSwagger, schemas };