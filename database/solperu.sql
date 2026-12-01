-- CREAR BASE DE DATOS

CREATE DATABASE solperu;
USE solperu;


-- TABLA PROCESOS

CREATE TABLE procesos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    objetivo VARCHAR(200) NOT NULL,
    periodo_inicio DATE NOT NULL,
    periodo_fin DATE NOT NULL,
    fecha DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    habilitado BOOLEAN NOT NULL DEFAULT TRUE,
    create_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


-- TABLA TRABAJADORES

CREATE TABLE trabajadores (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    dni CHAR(8) NOT NULL UNIQUE,
    apellidos VARCHAR(100) NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    create_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


-- TABLA CANDIDATOS

CREATE TABLE candidatos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    proceso_id INT UNSIGNED NOT NULL,
    trabajador_id INT UNSIGNED NOT NULL,
    slogan VARCHAR(150) NOT NULL,
    create_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (proceso_id) REFERENCES procesos(id),
    FOREIGN KEY (trabajador_id) REFERENCES trabajadores(id),

    UNIQUE (proceso_id, trabajador_id),
    UNIQUE (proceso_id, id)
);


-- TABLA PROPUESTAS

CREATE TABLE propuestas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    candidato_id INT UNSIGNED NOT NULL,
    descripcion VARCHAR(250) NOT NULL,
    create_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (candidato_id) REFERENCES candidatos(id)
);


-- TABLA SUFRAGIOS

CREATE TABLE sufragios (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    proceso_id INT UNSIGNED NOT NULL,
    trabajador_id INT UNSIGNED NOT NULL,
    candidato_id INT UNSIGNED NOT NULL,
    create_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (proceso_id) REFERENCES procesos(id),
    FOREIGN KEY (trabajador_id) REFERENCES trabajadores(id),
    FOREIGN KEY (proceso_id, candidato_id) REFERENCES candidatos(proceso_id, id),

    UNIQUE (proceso_id, trabajador_id)
);

-- REGISTRAR PROCESOS ELECTORALES

INSERT INTO procesos
(objetivo, periodo_inicio, periodo_fin, fecha, hora_inicio, hora_fin, habilitado)
VALUES
('Comité de Seguridad', '2027-01-01', '2027-06-30', '2026-12-01', '08:00:00', '23:59:00', 1),
('Comité de Bienestar', '2027-01-01', '2027-06-30', '2026-12-01', '08:00:00', '23:59:00', 1),
('Comité de Capacitación', '2027-01-01', '2027-06-30', '2026-12-01', '08:00:00', '23:59:00', 0);

-- REGISTRAR 29 TRABAJADORES

INSERT INTO trabajadores
(dni, apellidos, nombres)
VALUES
-- TRABAJADORES CANDIDATOS
('70000001', 'Mendoza Torres', 'Carlos'),
('70000002', 'Flores Ramos', 'María'),
('70000003', 'García López', 'Luis'),
('70000004', 'Pérez Castro', 'Ana'),
('70000005', 'Díaz Rojas', 'Pedro'),
('70000006', 'Vargas Ruiz', 'Rosa'),
('70000007', 'Ramírez Silva', 'Jorge'),
('70000008', 'Castillo Vega', 'Elena'),
('70000009', 'Morales Sánchez', 'Miguel'),
-- TRABAJADORES NO CANDIDATOS
('70000010', 'Torres Medina', 'José'),
('70000011', 'Quispe Huamán', 'Lucía'),
('70000012', 'Rojas Flores', 'Daniel'),
('70000013', 'Salazar Núñez', 'Andrea'),
('70000014', 'Gómez Vargas', 'Ricardo'),
('70000015', 'Herrera Cruz', 'Patricia'),
('70000016', 'Chávez Reyes', 'Fernando'),
('70000017', 'Vásquez León', 'Gabriela'),
('70000018', 'Paredes Soto', 'David'),
('70000019', 'Cabrera Ortiz', 'Valeria'),
('70000020', 'Navarro Romero', 'Antonio'),
('70000021', 'Aguilar Campos', 'Carmen'),
('70000022', 'Molina Santos', 'Diego'),
('70000023', 'Espinoza Reyes', 'Diana'),
('70000024', 'Medina Castillo', 'Roberto'),
('70000025', 'Alvarado Ruiz', 'Isabel'),
('70000026', 'Cárdenas Ponce', 'Manuel'),
('70000027', 'Fuentes Ríos', 'Camila'),
('70000028', 'Guerrero Díaz', 'Javier'),
('70000029', 'Palacios Vera', 'Sofía');


-- REGISTRAR 9 CANDIDATOS

INSERT INTO candidatos
(proceso_id, trabajador_id, slogan)
VALUES
-- COMITÉ DE SEGURIDAD
(1, 1, 'Seguridad para todos'),
(1, 2, 'Trabajando unidos'),
(1, 3, 'Prevención y compromiso'),
-- COMITÉ DE BIENESTAR
(2, 4, 'Bienestar para todos'),
(2, 5, 'Juntos avanzamos'),
(2, 6, 'Un mejor futuro'),
-- COMITÉ DE CAPACITACIÓN
(3, 7, 'Aprender para crecer'),
(3, 8, 'Nuevas oportunidades'),
(3, 9, 'Educación y progreso');

-- REGISTRAR 27 PROPUESTAS

INSERT INTO propuestas
(candidato_id, descripcion)
VALUES
-- CANDIDATO 1
(1, 'Mejorar los equipos de protección personal'),
(1, 'Realizar inspecciones de seguridad'),
(1, 'Implementar señalización preventiva'),
-- CANDIDATO 2
(2, 'Organizar capacitaciones de seguridad'),
(2, 'Mejorar los protocolos de emergencia'),
(2, 'Promover la prevención de accidentes'),
-- CANDIDATO 3
(3, 'Realizar simulacros de emergencia'),
(3, 'Identificar riesgos laborales'),
(3, 'Mejorar las condiciones de trabajo'),
-- CANDIDATO 4
(4, 'Mejorar el servicio de alimentación'),
(4, 'Organizar actividades recreativas'),
(4, 'Promover campañas de salud'),
-- CANDIDATO 5
(5, 'Impulsar actividades deportivas'),
(5, 'Promover la integración laboral'),
(5, 'Mejorar los espacios de descanso'),
-- CANDIDATO 6
(6, 'Gestionar beneficios para los trabajadores'),
(6, 'Organizar actividades familiares'),
(6, 'Promover el bienestar emocional'),
-- CANDIDATO 7
(7, 'Implementar cursos de informática'),
(7, 'Organizar talleres especializados'),
(7, 'Promover capacitaciones continuas'),
-- CANDIDATO 8
(8, 'Gestionar convenios educativos'),
(8, 'Promover cursos de liderazgo'),
(8, 'Implementar capacitaciones virtuales'),
-- CANDIDATO 9
(9, 'Organizar talleres de comunicación'),
(9, 'Promover certificaciones profesionales'),
(9, 'Desarrollar habilidades laborales');

-- MODIFICAR TABLA
ALTER TABLE trabajadores
ADD COLUMN genero CHAR(1) NULL AFTER nombres,
ADD COLUMN fechanacimiento DATE NULL AFTER genero,
ADD COLUMN tipocontrato ENUM('directo', 'tercero') NULL AFTER fechanacimiento;

-- ACTUALIZAR LOS 9 TRABAJADORES CANDIDATOS

UPDATE trabajadores SET genero='M', fechanacimiento='1985-03-15', tipocontrato='directo' WHERE id=1;
UPDATE trabajadores SET genero='F', fechanacimiento='1990-07-20', tipocontrato='directo' WHERE id=2;
UPDATE trabajadores SET genero='M', fechanacimiento='1988-05-12', tipocontrato='tercero' WHERE id=3;
UPDATE trabajadores SET genero='F', fechanacimiento='1992-08-25', tipocontrato='directo' WHERE id=4;
UPDATE trabajadores SET genero='M', fechanacimiento='1987-02-10', tipocontrato='tercero' WHERE id=5;
UPDATE trabajadores SET genero='F', fechanacimiento='1995-11-18', tipocontrato='directo' WHERE id=6;
UPDATE trabajadores SET genero='M', fechanacimiento='1989-04-22', tipocontrato='directo' WHERE id=7;
UPDATE trabajadores SET genero='F', fechanacimiento='1993-09-14', tipocontrato='tercero' WHERE id=8;
UPDATE trabajadores SET genero='M', fechanacimiento='1986-06-30', tipocontrato='directo' WHERE id=9;


-- ACTUALIZAR LOS 20 TRABAJADORES NO CANDIDATOS

UPDATE trabajadores SET genero='M', fechanacimiento='1998-01-12', tipocontrato='directo' WHERE id=10;
UPDATE trabajadores SET genero='F', fechanacimiento='1996-02-18', tipocontrato='tercero' WHERE id=11;
UPDATE trabajadores SET genero='M', fechanacimiento='1994-03-25', tipocontrato='directo' WHERE id=12;
UPDATE trabajadores SET genero='F', fechanacimiento='1999-04-16', tipocontrato='tercero' WHERE id=13;
UPDATE trabajadores SET genero='M', fechanacimiento='1988-05-20', tipocontrato='directo' WHERE id=14;
UPDATE trabajadores SET genero='F', fechanacimiento='1991-06-15', tipocontrato='directo' WHERE id=15;
UPDATE trabajadores SET genero='M', fechanacimiento='1997-07-23', tipocontrato='tercero' WHERE id=16;
UPDATE trabajadores SET genero='F', fechanacimiento='1995-08-11', tipocontrato='directo' WHERE id=17;
UPDATE trabajadores SET genero='M', fechanacimiento='1993-09-17', tipocontrato='tercero' WHERE id=18;
UPDATE trabajadores SET genero='F', fechanacimiento='2000-10-08', tipocontrato='directo' WHERE id=19;
UPDATE trabajadores SET genero='M', fechanacimiento='1987-11-21', tipocontrato='directo' WHERE id=20;
UPDATE trabajadores SET genero='F', fechanacimiento='1992-12-14', tipocontrato='tercero' WHERE id=21;
UPDATE trabajadores SET genero='M', fechanacimiento='1998-01-19', tipocontrato='directo' WHERE id=22;
UPDATE trabajadores SET genero='F', fechanacimiento='1996-02-24', tipocontrato='tercero' WHERE id=23;
UPDATE trabajadores SET genero='M', fechanacimiento='1989-03-10', tipocontrato='directo' WHERE id=24;
UPDATE trabajadores SET genero='F', fechanacimiento='1994-04-28', tipocontrato='directo' WHERE id=25;
UPDATE trabajadores SET genero='M', fechanacimiento='1990-05-13', tipocontrato='tercero' WHERE id=26;
UPDATE trabajadores SET genero='F', fechanacimiento='2001-06-07', tipocontrato='directo' WHERE id=27;
UPDATE trabajadores SET genero='M', fechanacimiento='1997-07-16', tipocontrato='tercero' WHERE id=28;
UPDATE trabajadores SET genero='F', fechanacimiento='1999-08-29', tipocontrato='directo' WHERE id=29;

