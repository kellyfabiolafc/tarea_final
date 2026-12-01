-- SOLPERU 

-- CREAR BASE DE DATOS

CREATE DATABASE solperu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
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
    genero CHAR(1) NOT NULL,
    fechanacimiento DATE NOT NULL,
    tipocontrato ENUM('directo', 'tercero') NOT NULL,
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
(dni, apellidos, nombres, genero, fechanacimiento, tipocontrato)
VALUES
-- TRABAJADORES CANDIDATOS
('70000001', 'Mendoza Torres', 'Carlos', 'M', '1985-03-15', 'directo'),
('70000002', 'Flores Ramos', 'María', 'F', '1990-07-20', 'directo'),
('70000003', 'García López', 'Luis', 'M', '1988-05-12', 'tercero'),
('70000004', 'Pérez Castro', 'Ana', 'F', '1992-08-25', 'directo'),
('70000005', 'Díaz Rojas', 'Pedro', 'M', '1987-02-10', 'tercero'),
('70000006', 'Vargas Ruiz', 'Rosa', 'F', '1995-11-18', 'directo'),
('70000007', 'Ramírez Silva', 'Jorge', 'M', '1989-04-22', 'directo'),
('70000008', 'Castillo Vega', 'Elena', 'F', '1993-09-14', 'tercero'),
('70000009', 'Morales Sánchez', 'Miguel', 'M', '1986-06-30', 'directo'),
-- TRABAJADORES NO CANDIDATOS
('70000010', 'Torres Medina', 'José', 'M', '1998-01-12', 'directo'),
('70000011', 'Quispe Huamán', 'Lucía', 'F', '1996-02-18', 'tercero'),
('70000012', 'Rojas Flores', 'Daniel', 'M', '1994-03-25', 'directo'),
('70000013', 'Salazar Núñez', 'Andrea', 'F', '1999-04-16', 'tercero'),
('70000014', 'Gómez Vargas', 'Ricardo', 'M', '1988-05-20', 'directo'),
('70000015', 'Herrera Cruz', 'Patricia', 'F', '1991-06-15', 'directo'),
('70000016', 'Chávez Reyes', 'Fernando', 'M', '1997-07-23', 'tercero'),
('70000017', 'Vásquez León', 'Gabriela', 'F', '1995-08-11', 'directo'),
('70000018', 'Paredes Soto', 'David', 'M', '1993-09-17', 'tercero'),
('70000019', 'Cabrera Ortiz', 'Valeria', 'F', '2000-10-08', 'directo'),
('70000020', 'Navarro Romero', 'Antonio', 'M', '1987-11-21', 'directo'),
('70000021', 'Aguilar Campos', 'Carmen', 'F', '1992-12-14', 'tercero'),
('70000022', 'Molina Santos', 'Diego', 'M', '1998-01-19', 'directo'),
('70000023', 'Espinoza Reyes', 'Diana', 'F', '1996-02-24', 'tercero'),
('70000024', 'Medina Castillo', 'Roberto', 'M', '1989-03-10', 'directo'),
('70000025', 'Alvarado Ruiz', 'Isabel', 'F', '1994-04-28', 'directo'),
('70000026', 'Cárdenas Ponce', 'Manuel', 'M', '1990-05-13', 'tercero'),
('70000027', 'Fuentes Ríos', 'Camila', 'F', '2001-06-07', 'directo'),
('70000028', 'Guerrero Díaz', 'Javier', 'M', '1997-07-16', 'tercero'),
('70000029', 'Palacios Vera', 'Sofía', 'F', '1999-08-29', 'directo');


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

-- VERIFICAR LOS REGISTROS
SELECT * FROM trabajadores ORDER BY id;
SELECT COUNT(*) AS total_procesos FROM procesos;
SELECT COUNT(*) AS total_trabajadores FROM trabajadores;
SELECT COUNT(*) AS total_candidatos FROM candidatos;
SELECT COUNT(*) AS total_propuestas FROM propuestas;
SELECT COUNT(*) AS total_sufragios FROM sufragios;
