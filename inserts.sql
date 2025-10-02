-- ========================
-- USUARIOS Y PERSONAL
-- ========================
INSERT INTO USUARIO (CI, Nombre, paterno, materno, fecha_nacimiento, genero, password) VALUES
('12345678', 'Carlos', 'Perez', 'Gomez', '1990-05-14', 'M', 'pass123'),
('87654321', 'Ana', 'Lopez', 'Martinez', '1988-10-20', 'F', 'pass456');

INSERT INTO PERSONAL (CI_personal, cargo, contacto, salario, fecha_contra, horaEntrada, horaSalida) VALUES
('555111', 'Guardia', '77777777', 2500.00, '2023-01-01', '08:00', '18:00'),
('555222', 'Conserje', '66666666', 2200.00, '2022-05-10', '09:00', '17:00');

-- ========================
-- RESIDENTES Y RELACIONADOS
-- ========================
INSERT INTO RESIDENTE (CI_residente, correo, clave_hasheada, autenticacion_mfa, fecha_creacion, fecha_actualizacion, integridad_aic, confidencialidad_aic, disponibilidad_aic) VALUES
('999111', 'juan@mail.com', 'hash1', TRUE, NOW(), NOW(), TRUE, TRUE, TRUE),
('999222', 'maria@mail.com', 'hash2', FALSE, NOW(), NOW(), TRUE, FALSE, TRUE);

INSERT INTO ROL (CI_residente, Nombre_rol, descripcion, permisos) VALUES
('999111', 'Propietario', 'Dueño de departamento', ARRAY['acceso','pago']),
('999222', 'Inquilino', 'Arrendatario temporal', ARRAY['acceso']);

INSERT INTO MASCOTA (CI_residente, Nombre_mascota, raza) VALUES
('999111', 'Firulais', 'Labrador'),
('999222', 'Mishi', 'Siames');

-- ========================
-- ACCESO Y CAMARAS
-- ========================
INSERT INTO ACCESO (CI_usuario, fechaAcceso, permiso, ip_permitida) VALUES
('12345678', '2024-01-10', 'entrada', '192.168.1.10'),
('87654321', '2024-01-11', 'salida', '192.168.1.11');

INSERT INTO CAMARA (marca, ubicacion, estado, direccioniP) VALUES
('Hikvision', 'Puerta principal', 'Activa', '192.168.0.101'),
('Dahua', 'Parqueo', 'Activa', '192.168.0.102');

INSERT INTO gestiona (id_acceso, id_camara) VALUES
(1, 1),
(2, 2);

-- ========================
-- ESTACIONAMIENTO Y VEHICULO
-- ========================
INSERT INTO ESTACIONAMIENTO (disponibilidad, dimensiones) VALUES
(TRUE, '2.5x5m'),
(FALSE, '2.6x5m');

INSERT INTO VEHICULO (placa, CI_residente, Num_estacionamiento, modelo, color, marca) VALUES
('ABC123', '999111', 1, 'Corolla', 'Blanco', 'Toyota'),
('XYZ789', '999222', 2, 'Civic', 'Rojo', 'Honda');

-- ========================
-- CONTRATOS Y POLITICAS
-- ========================
INSERT INTO CONTRATO (CI_residente, tipo, fecha_inicio, fecha_fin) VALUES
('999111', 'Compra', '2023-01-01', '2033-01-01'),
('999222', 'Alquiler', '2024-02-01', '2025-02-01');

INSERT INTO POLITICA (tipoPolitica, version, fechaPublic, contenidoPolitica) VALUES
('Seguridad', 'v1', '2023-01-01', 'Politica de seguridad general'),
('Convivencia', 'v1', '2023-06-01', 'Reglas de convivencia');

INSERT INTO ESPECIFICA (id_contrato, id_politica) VALUES
(1, 1),
(2, 2);

INSERT INTO METODO_PAGO (Metodo, id_contrato, numero_cuenta, integridad_aic, confidencialidad_aic, disponibilidad_aic) VALUES
('Transferencia', 1, '123-456-789', TRUE, TRUE, TRUE),
('Efectivo', 2, NULL, TRUE, FALSE, TRUE);

-- ========================
-- DEPARTAMENTO Y SERVICIO
-- ========================
INSERT INTO DEPARTAMENTO (id_contrato, confidencialidad_aic, disponibilidad_aic) VALUES
(1, TRUE, TRUE),
(2, TRUE, FALSE);

INSERT INTO SERVICIO (id_departamento, precio, tipo_servicio, medida, tarifa_servicio) VALUES
(1, 50.00, 'Agua', 'm3', 1.5),
(1, 100.00, 'Luz', 'kWh', 0.8);

-- ========================
-- INCIDENTES Y ML
-- ========================
INSERT INTO INCIDENTE (tipo, descripcion, probabilidad, prioridad, fecha_reporte) VALUES
('Corte de luz', 'Falla eléctrica en sector A', 0.75, 'Alta', '2024-04-10'),
('Fuga de agua', 'Ruptura de cañería', 0.60, 'Media', '2024-04-15');

INSERT INTO MODELO_ML (nombre, version, precision, fecha_entrenamiento, estado) VALUES
('PredIncidentes', '1.0', 0.9231, '2024-03-01', 'Activo');

INSERT INTO PREDICCION (id_departamento, id_modelo_ml, id_incidente, entrada_datos, resultados, confianza, timestamp) VALUES
(1, 1, 1, '{"uso_luz":200}', 'Posible corte', 0.88, NOW()),
(1, 1, 2, '{"consumo_agua":500}', 'Fuga detectada', 0.92, NOW());

-- ========================
-- MANTENIMIENTO, PAGO, RECIBO
-- ========================
INSERT INTO MANTENIMIENTO (tipo_mantenimiento, descripcion, precio) VALUES
('Preventivo', 'Revisión general', 150.00),
('Correctivo', 'Cambio de cableado', 300.00);

INSERT INTO PAGO (id_departamento, id_mantenimiento, tipo, fecha_pago, estado, monto) VALUES
(1, 1, 'Transferencia', '2024-05-01', 'Pagado', 150.00),
(2, 2, 'Efectivo', '2024-05-05', 'Pendiente', 300.00);

INSERT INTO RECIBO (id_pago, id_dispositivo, razonsocial, monto, fecha, estado, detalle) VALUES
(1, NULL, 'Condominio SA', 150.00, '2024-05-01', 'Pagado', 'Revisión general'),
(2, NULL, 'Condominio SA', 300.00, '2024-05-05', 'Pendiente', 'Cambio cableado');

-- ========================
-- VOTACION, ADMINISTRADOR, VISITANTE
-- ========================
INSERT INTO VOTACION (tipoVotacion, descripcionVota, fechaIni, fechaFin) VALUES
('Extraordinaria', 'Votación sobre nuevas reglas', '2024-06-01', '2024-06-05');

INSERT INTO ADMINISTRADOR (CI_administrador, CI_personal, id_votacion, clave_hasheada, autenticacion_mfa, fecha_creacion, fecha_actualizacion, integridad_aic, confidencialidad_aic, disponibilidad_aic) VALUES
('111111', '555111', 1, 'adminhash', TRUE, NOW(), NOW(), TRUE, TRUE, TRUE);

INSERT INTO TOKEN_VISITA (codigo_tem, fecha_exp) VALUES
('ABC123TOKEN', '2024-06-30');

INSERT INTO VISITANTE (CI_visitante, CI_residente, id_token, fecha, hora_entrada, hora_salida) VALUES
('VIS111', '999111', 1, '2024-06-15', '10:00', '12:00');

-- ========================
-- BACKUP y OTROS
-- ========================
INSERT INTO BACKUP (CI_administrador, tipo, fecha_hora, tamano, ruta_almac, estado) VALUES
('111111', 'Completo', NOW(), 2048, '/backups/backup1.bak', 'Correcto');

INSERT INTO Se_usa (id_votacion, id_dispositivo) VALUES
(1, NULL);

INSERT INTO COMENTARIO (id_dispositivo, contenido, fecha) VALUES
(NULL, 'Todo funcionando bien', NOW());

INSERT INTO EDIFICIO (id_departamento, Nombre, direccion, total_pisos) VALUES
(1, 'Torre A', 'Av. Principal 123', 10);

INSERT INTO ACTIVO (id_edificio, Tipo, ubicacion, descripcion, estado, fecha_Adquisicion) VALUES
(1, 'Ascensor', 'Hall Central', 'Ascensor principal', 'Operativo', '2020-01-01');

INSERT INTO SENSOR (id_departamento, id_activo, Tipo, ubicacion, fecha_instalacion) VALUES
(1, 1, 'Temperatura', 'Sala de control', '2021-05-01');

INSERT INTO SENSOR_DATA (id_sensor, Valor, timestamp, unidad_medida) VALUES
(1, 22.5, NOW(), 'C');

INSERT INTO AREA_COMUN (id_edificio, nombre, descripcion, estado, tipoarea, dimension, horaapertura, horacierre, capacidad_personas, costo_por_hora) VALUES
(1, 'Salón de Eventos', 'Espacio amplio para celebraciones y reuniones', 'ACTIVO', 'SALON', '150m2', '08:00:00', '22:00:00', 50, 25000),
(1, 'Gimnasio', 'Equipado para entrenamiento completo', 'ACTIVO', 'GIMNASIO', '80m2', '06:00:00', '22:00:00', 15, 0),
(1, 'Sala de Juegos', 'Área de entretenimiento familiar', 'INACTIVO', 'RECREACION', '60m2', '09:00:00', '21:00:00', 25, 10000);

INSERT INTO necesita (id_area, id_mantenimiento) VALUES
(1, 1);

INSERT INTO requiere (id_activo, id_mantenimiento) VALUES
(1, 2);

INSERT INTO realiza (CI_personal, id_mantenimiento) VALUES
('555111', 1);

INSERT INTO alquila (CI_residente, id_area, fecha, hora_inicio, hora_fin, costo) 
VALUES 
('999111', 1, '2024-01-15', '08:00:00', '10:00:00', 500.00),
('999222', 2, '2024-01-16', '14:00:00', '16:30:00', 750.50),


INSERT INTO CONSUMO (id_servicio, id_departamento, Costo, fecha, cantidad) VALUES
(1, 1, 75.00, '2024-04-20', 50.00),
(2, 1, 120.00, '2024-04-22', 150.00);

