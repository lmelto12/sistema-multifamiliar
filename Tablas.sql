-- ========================
-- TABLAS BASE
-- ========================
CREATE TABLE USUARIO (
    CI VARCHAR(20) PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    paterno VARCHAR(100) NOT NULL,
    materno VARCHAR(100),
    fecha_nacimiento DATE,
    genero CHAR(1),
    password VARCHAR(255) NOT NULL
);

CREATE TABLE PERSONAL (
    CI_personal VARCHAR(20) PRIMARY KEY,
    cargo VARCHAR(100),
    contacto VARCHAR(100),
    salario DECIMAL(10,2),
    fecha_contra DATE,
    horaEntrada TIME,
    horaSalida TIME
);

CREATE TABLE RESIDENTE (
    CI_residente VARCHAR(20) PRIMARY KEY,
    correo VARCHAR(255),
    clave_hasheada VARCHAR(255),
    autenticacion_mfa BOOLEAN,
    fecha_creacion TIMESTAMP,
    fecha_actualizacion TIMESTAMP,
    integridad_aic BOOLEAN,
    confidencialidad_aic BOOLEAN, 
    disponibilidad_aic BOOLEAN
);

-- ========================
-- TABLAS RELACIONADAS A RESIDENTE
-- ========================
CREATE TABLE ROL (
    id_rol SERIAL PRIMARY KEY,
    CI_residente VARCHAR(20) REFERENCES RESIDENTE(CI_residente),
    Nombre_rol VARCHAR(50),
    descripcion TEXT,
    permisos TEXT[]
);

CREATE TABLE MASCOTA (
    id_mascota SERIAL PRIMARY KEY,
    CI_residente VARCHAR(20) REFERENCES RESIDENTE(CI_residente),
    Nombre_mascota VARCHAR(100),
    raza VARCHAR(100)
);

-- ========================
-- TABLAS RELACIONADAS A USUARIO
-- ========================
CREATE TABLE AUDITORIA (
    id_auditoria SERIAL PRIMARY KEY,
    CI_usuario VARCHAR(20) REFERENCES USUARIO(CI),
    accion VARCHAR(100),
    afectado VARCHAR(100),
    registro TEXT
);

CREATE TABLE ACCESO (
    id_acceso SERIAL PRIMARY KEY,
    CI_usuario VARCHAR(20) REFERENCES USUARIO(CI),
    fechaAcceso DATE,
    permiso VARCHAR(50),
    ip_permitida INET
);

-- ========================
-- CAMARA y relación con ACCESO
-- ========================
CREATE TABLE CAMARA (
    id_camara SERIAL PRIMARY KEY,
    marca VARCHAR(100),
    ubicacion VARCHAR(255),
    estado VARCHAR(50),
    direccioniP INET
);

CREATE TABLE gestiona (
    id_gestiona SERIAL PRIMARY KEY,
    id_acceso INT REFERENCES ACCESO(id_acceso),
    id_camara INT REFERENCES CAMARA(id_camara)
);

-- ========================
-- ESTACIONAMIENTO y VEHICULO
-- ========================
CREATE TABLE ESTACIONAMIENTO (
    Num_estacionamiento SERIAL PRIMARY KEY,
    disponibilidad BOOLEAN,
    dimensiones VARCHAR(50)
);

CREATE TABLE VEHICULO (
    placa VARCHAR(20) PRIMARY KEY,
    CI_residente VARCHAR(20) REFERENCES RESIDENTE(CI_residente),
    Num_estacionamiento INT REFERENCES ESTACIONAMIENTO(Num_estacionamiento),
    modelo VARCHAR(100),
    color VARCHAR(50),
    marca VARCHAR(100)
);

-- ========================
-- CONTRATO y POLITICA
-- ========================
CREATE TABLE CONTRATO (
    id_contrato SERIAL PRIMARY KEY,
    CI_residente VARCHAR(20) REFERENCES RESIDENTE(CI_residente),
    tipo VARCHAR(50),
    fecha_inicio DATE,
    fecha_fin DATE
);

CREATE TABLE POLITICA (
    id_politica SERIAL PRIMARY KEY,
    tipoPolitica VARCHAR(100),
    version VARCHAR(20),
    fechaPublic DATE,
    contenidoPolitica TEXT
);

CREATE TABLE ESPECIFICA (
    id_especifica SERIAL PRIMARY KEY,
    id_contrato INT REFERENCES CONTRATO(id_contrato),
    id_politica INT REFERENCES POLITICA(id_politica)
);

CREATE TABLE METODO_PAGO (
    Metodo VARCHAR(50) PRIMARY KEY,
    id_contrato INT REFERENCES CONTRATO(id_contrato),
    numero_cuenta VARCHAR(100),
    integridad_aic BOOLEAN,
    confidencialidad_aic BOOLEAN,
    disponibilidad_aic BOOLEAN
);

-- ========================
-- DEPARTAMENTO, SERVICIO
-- ========================
CREATE TABLE DEPARTAMENTO (
    id_departamento SERIAL PRIMARY KEY,
    id_contrato INT REFERENCES CONTRATO(id_contrato),
    confidencialidad_aic BOOLEAN,
    disponibilidad_aic BOOLEAN
);

CREATE TABLE SERVICIO (
    id_servicio SERIAL PRIMARY KEY,
    id_departamento INT REFERENCES DEPARTAMENTO(id_departamento),
    precio DECIMAL(10,2),
    tipo_servicio VARCHAR(100),
    medida VARCHAR(50),
    tarifa_servicio DECIMAL(10,2)
);

-- ========================
-- INCIDENTE, ML, PREDICCION
-- ========================
CREATE TABLE INCIDENTE (
    id_incidente SERIAL PRIMARY KEY,
    tipo VARCHAR(100),
    descripcion TEXT,
    probabilidad DECIMAL(3,2),
    prioridad VARCHAR(50),
    fecha_reporte DATE
);

CREATE TABLE MODELO_ML (
    id_modelo_ml SERIAL PRIMARY KEY,
    nombre VARCHAR(100),
    version VARCHAR(20),
    precision DECIMAL(5,4),
    fecha_entrenamiento DATE,
    estado VARCHAR(50)
);

CREATE TABLE PREDICCION (
    id_prediccion SERIAL PRIMARY KEY,
    id_departamento INT REFERENCES DEPARTAMENTO(id_departamento),
    id_modelo_ml INT REFERENCES MODELO_ML(id_modelo_ml),
    id_incidente INT REFERENCES INCIDENTE(id_incidente),
    entrada_datos JSONB,
    resultados TEXT,
    confianza DECIMAL(5,4),
    timestamp TIMESTAMP
);

-- ========================
-- MANTENIMIENTO y RELACIONES
-- ========================
CREATE TABLE MANTENIMIENTO (
    id_mantenimiento SERIAL PRIMARY KEY,
    tipo_mantenimiento VARCHAR(100),
    descripcion TEXT,
    precio DECIMAL(10,2)
);

CREATE TABLE DISPOSITIVO (
    id_dispositivo SERIAL PRIMARY KEY,
    CI_residente VARCHAR(20) REFERENCES RESIDENTE(CI_residente),
    tipo VARCHAR(100),
    dir_mac MACADDR,
    ultima_conexion TIMESTAMP
);

CREATE TABLE PAGO (
    id_pago SERIAL PRIMARY KEY,
    id_departamento INT REFERENCES DEPARTAMENTO(id_departamento),
    id_mantenimiento INT REFERENCES MANTENIMIENTO(id_mantenimiento),
    tipo VARCHAR(50),
    fecha_pago DATE,
    estado VARCHAR(50),
    monto DECIMAL(10,2)
);

CREATE TABLE RECIBO (
    id_recibo SERIAL PRIMARY KEY,
    id_pago INT REFERENCES PAGO(id_pago),
    id_dispositivo INT REFERENCES DISPOSITIVO(id_dispositivo),
    razonsocial VARCHAR(255),
    monto DECIMAL(10,2),
    fecha DATE,
    estado VARCHAR(50),
    detalle TEXT
);

-- ========================
-- VOTACION, ADMINISTRADOR, VISITANTE
-- ========================
CREATE TABLE TOKEN_VISITA (
    id_token SERIAL PRIMARY KEY,
    codigo_tem VARCHAR(100),
    fecha_exp DATE
);

CREATE TABLE VOTACION (
    id_votacion SERIAL PRIMARY KEY,
    tipoVotacion VARCHAR(100),
    descripcionVota TEXT,
    fechaIni DATE,
    fechaFin DATE
);

CREATE TABLE ADMINISTRADOR (
    CI_administrador VARCHAR(20) PRIMARY KEY,
    CI_personal VARCHAR(20) REFERENCES PERSONAL(CI_personal),
    id_votacion INT REFERENCES VOTACION(id_votacion),
    clave_hasheada VARCHAR(255),
    autenticacion_mfa BOOLEAN,
    fecha_creacion TIMESTAMP,
    fecha_actualizacion TIMESTAMP,
    integridad_aic BOOLEAN,
    confidencialidad_aic BOOLEAN,
    disponibilidad_aic BOOLEAN
);

CREATE TABLE VISITANTE (
    CI_visitante VARCHAR(20) PRIMARY KEY,
    CI_residente VARCHAR(20) REFERENCES RESIDENTE(CI_residente),
    id_token INT REFERENCES TOKEN_VISITA(id_token),
    fecha DATE,
    hora_entrada TIME,
    hora_salida TIME
);

CREATE TABLE BACKUP (
    id_backup SERIAL PRIMARY KEY,
    CI_administrador VARCHAR(20) REFERENCES ADMINISTRADOR(CI_administrador),
    tipo VARCHAR(50),
    fecha_hora TIMESTAMP,
    tamano BIGINT,
    ruta_almac VARCHAR(255),
    estado VARCHAR(50)
);

CREATE TABLE Se_usa (
    id_se_usa SERIAL PRIMARY KEY,
    id_votacion INT REFERENCES VOTACION(id_votacion),
    id_dispositivo INT REFERENCES DISPOSITIVO(id_dispositivo)
);

-- ========================
-- EDIFICIO, ACTIVO, SENSOR
-- ========================
CREATE TABLE COMENTARIO (
    id_comentario SERIAL PRIMARY KEY,
    id_dispositivo INT REFERENCES DISPOSITIVO(id_dispositivo),
    contenido TEXT,
    fecha TIMESTAMP
);

CREATE TABLE EDIFICIO (
    id_edificio SERIAL PRIMARY KEY,
    id_departamento INT REFERENCES DEPARTAMENTO(id_departamento),
    Nombre VARCHAR(255),
    direccion TEXT,
    total_pisos INT
);

CREATE TABLE ACTIVO (
    id_activo SERIAL PRIMARY KEY,
    id_edificio INT REFERENCES EDIFICIO(id_edificio),
    Tipo VARCHAR(100),
    ubicacion VARCHAR(255),
    descripcion TEXT,
    estado VARCHAR(50),
    fecha_Adquisicion DATE
);

CREATE TABLE SENSOR (
    id_sensor SERIAL PRIMARY KEY,
    id_departamento INT REFERENCES DEPARTAMENTO(id_departamento),
    id_activo INT REFERENCES ACTIVO(id_activo),
    Tipo VARCHAR(100),
    ubicacion VARCHAR(255),
    fecha_instalacion DATE
);

CREATE TABLE SENSOR_DATA (
    id_data SERIAL PRIMARY KEY,
    id_sensor INT REFERENCES SENSOR(id_sensor),
    Valor DECIMAL(10,4),
    timestamp TIMESTAMP,
    unidad_medida VARCHAR(50)
);

-- ========================
-- AREA COMUN y RELACIONES
-- ========================
CREATE TABLE AREA_COMUN (
    id_area SERIAL PRIMARY KEY,
    id_edificio INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    estado VARCHAR(20) NOT NULL CHECK (estado IN ('ACTIVO', 'INACTIVO', 'MANTENIMIENTO')),
    tipoarea VARCHAR(50) NOT NULL,
    dimension VARCHAR(20),
    horaapertura TIME NOT NULL,
    horacierre TIME NOT NULL,
    capacidad_personas INT NOT NULL,
    costo_por_hora DECIMAL(10,2) NOT NULL,
    CONSTRAINT fk_edificio FOREIGN KEY (id_edificio) REFERENCES EDIFICIO(id_edificio)
);

CREATE TABLE necesita (
    id_necesita SERIAL PRIMARY KEY,
    id_area INT REFERENCES AREA_COMUN(id_area),
    id_mantenimiento INT REFERENCES MANTENIMIENTO(id_mantenimiento)
);

CREATE TABLE requiere (
    id_requiere SERIAL PRIMARY KEY,
    id_activo INT REFERENCES ACTIVO(id_activo),
    id_mantenimiento INT REFERENCES MANTENIMIENTO(id_mantenimiento)
);

CREATE TABLE realiza (
    id_realiza SERIAL PRIMARY KEY,
    CI_personal VARCHAR(20) REFERENCES PERSONAL(CI_personal),
    id_mantenimiento INT REFERENCES MANTENIMIENTO(id_mantenimiento)
);

CREATE TABLE alquila (
    id_alquila SERIAL PRIMARY KEY,
    CI_personal VARCHAR(20) REFERENCES PERSONAL(CI_residente),
    id_mantenimiento INT REFERENCES MANTENIMIENTO(id_area)
);

-- ========================
-- CONSUMO
-- ========================
CREATE TABLE CONSUMO (
    id_consumo SERIAL PRIMARY KEY,
    id_servicio INT REFERENCES SERVICIO(id_servicio),
    id_departamento INT REFERENCES DEPARTAMENTO(id_departamento),
    Costo DECIMAL(10,2),
    fecha DATE,
    cantidad DECIMAL(10,2)
);
