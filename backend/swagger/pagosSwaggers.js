// swagger/pagosSwagger.js
const pagosSwagger = {
  '/pagos': {
    get: {
      summary: 'Obtener todos los pagos',
      description: 'Lista todos los pagos con posibilidad de filtrar por id_departamento, estado, fecha_inicio, fecha_fin, tipo, id_mantenimiento.',
      tags: ['Pagos'],
      parameters: [
        {
          name: 'id_departamento',
          in: 'query',
          description: 'ID del departamento',
          required: false,
          schema: { type: 'integer' }
        },
        {
          name: 'estado',
          in: 'query',
          description: 'Estado del pago (e.g., Pagado, Pendiente)',
          required: false,
          schema: { type: 'string' }
        },
        {
          name: 'fecha_inicio',
          in: 'query',
          description: 'Fecha de inicio para filtrar pagos (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        },
        {
          name: 'fecha_fin',
          in: 'query',
          description: 'Fecha de fin para filtrar pagos (YYYY-MM-DD)',
          required: false,
          schema: { type: 'string', format: 'date' }
        },
        {
          name: 'tipo',
          in: 'query',
          description: 'Tipo de pago (e.g., Transferencia, Efectivo)',
          required: false,
          schema: { type: 'string' }
        },
        {
          name: 'id_mantenimiento',
          in: 'query',
          description: 'ID del mantenimiento asociado',
          required: false,
          schema: { type: 'integer' }
        }
      ],
      responses: {
        200: {
          description: 'Lista de pagos',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/Pago'
                }
              }
            }
          }
        }
      }
    },
    post: {
      summary: 'Crear un nuevo pago',
      description: 'Registra un nuevo pago y genera automáticamente un recibo asociado en PDF con QR.',
      tags: ['Pagos'],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/CreatePagoInput'
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Pago y recibo creados exitosamente',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  pago: { $ref: '#/components/schemas/Pago' },
                  reciboId: { type: 'integer' },
                  pdfPath: { type: 'string' }
                }
              }
            }
          }
        },
        400: {
          description: 'Solicitud incorrecta, faltan campos obligatorios'
        }
      }
    }
  },
  '/pagos/{id}': {
    get: {
      summary: 'Obtener un pago por ID',
      description: 'Devuelve los detalles de un pago específico.',
      tags: ['Pagos'],
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'integer' },
          description: 'ID del pago'
        }
      ],
      responses: {
        200: {
          description: 'Detalles del pago',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Pago'
              }
            }
          }
        },
        404: {
          description: 'Pago no encontrado'
        }
      }
    },
    put: {
      summary: 'Actualizar un pago',
      description: 'Actualiza la información de un pago existente.',
      tags: ['Pagos'],
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'integer' },
          description: 'ID del pago'
        }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/UpdatePagoInput'
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Pago actualizado exitosamente',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  pago: { $ref: '#/components/schemas/Pago' }
                }
              }
            }
          }
        },
        400: {
          description: 'Solicitud incorrecta, faltan campos obligatorios'
        },
        404: {
          description: 'Pago no encontrado'
        }
      }
    },
    delete: {
      summary: 'Eliminar un pago',
      description: 'Elimina un pago existente.',
      tags: ['Pagos'],
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'integer' },
          description: 'ID del pago'
        }
      ],
      responses: {
        200: {
          description: 'Pago eliminado exitosamente',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  message: { type: 'string' },
                  pago: { $ref: '#/components/schemas/Pago' }
                }
              }
            }
          }
        },
        404: {
          description: 'Pago no encontrado'
        }
      }
    }
  }
};

// Definiciones de esquemas
const schemas = {
  Pago: {
    type: 'object',
    properties: {
      id_pago: { type: 'integer', example: 1 },
      id_departamento: { type: 'integer', example: 1 },
      id_mantenimiento: { type: 'integer', example: 1 },
      tipo: { type: 'string', example: 'Transferencia' },
      fecha_pago: { type: 'string', format: 'date', example: '2024-05-01' },
      estado: { type: 'string', example: 'Pagado' },
      monto: { type: 'number', format: 'decimal', example: 150.00 },
      id_contrato: { type: 'integer', example: 1 }, // Añadido desde JOIN
      CI_residente: { type: 'string', example: '999111' }, // Añadido desde JOIN
      correo: { type: 'string', example: 'juan@mail.com' }, // Añadido desde JOIN
      tipo_mantenimiento: { type: 'string', example: 'Preventivo' }, // Añadido desde JOIN
      descripcion_mantenimiento: { type: 'string', example: 'Revisión general' } // Añadido desde JOIN
    }
  },
  CreatePagoInput: {
    type: 'object',
    required: ['id_departamento', 'tipo', 'fecha_pago', 'estado', 'monto'],
    properties: {
      id_departamento: { type: 'integer', example: 1 },
      id_mantenimiento: { type: 'integer', example: 1 },
      tipo: { type: 'string', example: 'Transferencia' },
      fecha_pago: { type: 'string', format: 'date', example: '2024-05-01' },
      estado: { type: 'string', example: 'Pagado' },
      monto: { type: 'number', format: 'decimal', example: 150.00 }
    }
  },
  UpdatePagoInput: {
    type: 'object',
    required: ['id_departamento', 'tipo', 'fecha_pago', 'estado', 'monto'],
    properties: {
      id_departamento: { type: 'integer', example: 1 },
      id_mantenimiento: { type: 'integer', example: 1 },
      tipo: { type: 'string', example: 'Transferencia' },
      fecha_pago: { type: 'string', format: 'date', example: '2024-05-01' },
      estado: { type: 'string', example: 'Pagado' },
      monto: { type: 'number', format: 'decimal', example: 150.00 }
    }
  }
};

module.exports = { pagosSwagger, schemas };