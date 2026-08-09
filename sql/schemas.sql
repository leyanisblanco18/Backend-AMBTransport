CREATE TABLE tipo_documento (
  id_tipo INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE propietario (
  id_propietario INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cedula VARCHAR(10) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  apellido VARCHAR(100) NOT NULL,
  nro_telefono VARCHAR(10) NOT NULL
);

CREATE TABLE bus(
  id_bus INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
  placa VARCHAR(6) UNIQUE NOT NULL,
  nro_chasis VARCHAR(17) UNIQUE NULL,
  clase VARCHAR(50) NOT NULL,
  marca VARCHAR(50) NOT NULL,
  modelo INTEGER NOT NULL,
  capacidad SMALLINT NULL,
  nro_motor VARCHAR(30) NULL,
  tipo_motor VARCHAR(50) NULL,
  carroceria VARCHAR(50)  NULL,
  fecha_expedicion DATE NULL,
  organismo_expedidor VARCHAR(100) NULL,
  id_empresa INTEGER NOT NULL REFERENCES empresa_transporte(id_empresa),
  id_propietario INTEGER NULL REFERENCES propietario(id_propietario)
);

CREATE TABLE documento(
  id_documento INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  fecha_inicio DATE NOT NULL,
  fecha_vencimiento DATE NOT NULL,
  id_bus INTEGER NOT NULL REFERENCES bus(id_bus),
  id_tipo INTEGER NOT NULL REFERENCES tipo_documento(id_tipo)
);


