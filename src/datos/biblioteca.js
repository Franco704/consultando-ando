/* Base "biblioteca": la práctica de SQL de la cátedra (Trabajos Prácticos de SQL, Gestión de Datos), lista para SQLite.
   Correcciones a los datos del enunciado, para que cumplan sus propias claves:
   - El ejemplar 22 aparecía dos veces (libros 13 y 34): el del libro 34 pasa a ser el 21.
   - LIBRO_AUTOR repetía (234, 13): el segundo es (234, 14), Campanella, coautora del Manual de Informática Jurídica.
   - LIBRO_AUTOR tenía (5, 18), pero el libro 5 no existe: se quitó (violaba la integridad referencial).
   - La tabla EDITORIALES no trae datos en el enunciado: se completó con las editoriales de cada libro.
   - Fechas en formato ISO (AAAA-MM-DD), que es como SQLite las compara y las procesa con strftime. */
export const BIBLIOTECA = {
  id: 'biblioteca',
  nombre: 'Biblioteca',
  descripcion: 'La práctica de SQL de la cátedra: libros, ejemplares, autores, socios y préstamos.',
  tablas: ['editoriales', 'libros', 'autores', 'libro_autor', 'socios', 'ejemplares', 'prestamos'],
  sql: `
PRAGMA foreign_keys = ON;
CREATE TABLE editoriales (
  cod_editorial INTEGER PRIMARY KEY,
  nombre        VARCHAR(40) NOT NULL,
  localidad     VARCHAR(40),
  pais          VARCHAR(30) NOT NULL,
  direccion     VARCHAR(50),
  cod_postal    VARCHAR(10),
  telefono      VARCHAR(20)
);
CREATE TABLE libros (
  cod_libro     INTEGER PRIMARY KEY,
  titulo        VARCHAR(80) NOT NULL,
  cant_paginas  INTEGER CHECK (cant_paginas > 0),
  fecha_edicion DATE,
  cod_editorial INTEGER NOT NULL REFERENCES editoriales(cod_editorial),
  genero        VARCHAR(30)
);
CREATE TABLE autores (
  cod_autor    INTEGER PRIMARY KEY,
  apellido     VARCHAR(40) NOT NULL,
  nombres      VARCHAR(40),
  nacionalidad VARCHAR(30)
);
CREATE TABLE libro_autor (
  cod_libro INTEGER NOT NULL REFERENCES libros(cod_libro),
  cod_autor INTEGER NOT NULL REFERENCES autores(cod_autor),
  PRIMARY KEY (cod_libro, cod_autor)
);
CREATE TABLE socios (
  cod_socio  INTEGER PRIMARY KEY,
  apellido   VARCHAR(40) NOT NULL,
  nombres    VARCHAR(40) NOT NULL,
  dni        VARCHAR(12) UNIQUE,
  domicilio  VARCHAR(50),
  localidad  VARCHAR(40),
  cod_postal VARCHAR(10),
  provincia  VARCHAR(30)
);
CREATE TABLE ejemplares (
  cod_ejemplar INTEGER PRIMARY KEY,
  cod_libro    INTEGER NOT NULL REFERENCES libros(cod_libro),
  disponible   CHAR(2) NOT NULL CHECK (disponible IN ('Si', 'No')),
  cant_dias    INTEGER
);
CREATE TABLE prestamos (
  cod_ejemplar     INTEGER NOT NULL REFERENCES ejemplares(cod_ejemplar),
  cod_socio        INTEGER NOT NULL REFERENCES socios(cod_socio),
  fecha_prestamo   DATE NOT NULL,
  fecha_devolucion DATE,
  PRIMARY KEY (cod_ejemplar, cod_socio, fecha_prestamo)
);
INSERT INTO editoriales VALUES
 (5, 'Plaza & Janés', 'Barcelona', 'España', 'Travessera de Gràcia 47', '08021', '+34 93 366 0300'),
 (7, 'Depalma', 'Buenos Aires', 'Argentina', 'Talcahuano 494', '1013', '011 4371 0000'),
 (11, 'Abeledo-Perrot', 'Buenos Aires', 'Argentina', 'Lavalle 1280', '1048', '011 4382 0000'),
 (12, 'Kier', 'Buenos Aires', 'Argentina', 'Santa Fe 1260', '1059', '011 4811 0000'),
 (13, 'Editorial UNSTA', 'San Miguel de Tucumán', 'Argentina', '9 de Julio 165', '4000', '0381 410 7900'),
 (23, 'Sudamericana', 'Buenos Aires', 'Argentina', 'Humberto I 545', '1103', '011 4300 0000'),
 (24, 'Astrea', 'Buenos Aires', 'Argentina', 'Lavalle 1208', '1048', '011 4382 1880'),
 (78, 'Seix Barral', 'Barcelona', 'España', 'Diagonal 662', '08034', '+34 93 492 8000');
INSERT INTO libros VALUES
 (13, 'La casa de los espíritus', 363, '1994-06-17', 23, 'Novela'),
 (24, 'Sobre Héroes y Tumbas', 552, '1992-12-01', 78, 'Novela'),
 (25, 'Protección Jurídica del Software', 244, '2000-09-04', 11, 'Derecho'),
 (34, 'Derecho Informático', 341, '1994-07-01', 7, 'Derecho'),
 (77, 'Ingeniería y Derecho - Tomo II', 295, '1998-12-01', 7, 'Derecho'),
 (99, 'El Ejército y la Política en la Argentina 1928-1945', 441, '1991-08-04', 23, 'Historia'),
 (110, 'Fundamentos de Bases de Datos', 371, '2001-03-01', 13, 'Informática'),
 (123, 'Homeopatía para Todos', 249, '1995-06-01', 12, 'Salud'),
 (234, 'Manual de Informática Jurídica', 310, '1996-02-10', 24, 'Derecho'),
 (344, 'Hacia la Fundación', 446, '1997-12-10', 5, 'Ciencia Ficción'),
 (345, 'Fundación e Imperio', 327, '2001-05-01', 5, 'Ciencia Ficción'),
 (346, 'Segunda Fundación', 315, '2001-02-28', 5, 'Ciencia Ficción'),
 (456, 'Manual de Introducción al Derecho', 597, '1994-06-29', 11, 'Derecho');
INSERT INTO autores VALUES
 (1, 'Borges', 'José Luis', 'Argentino'), (2, 'Potash', 'Robert A.', 'Norteamericano'),
 (3, 'Sábato', 'Ernesto', 'Argentino'), (4, 'Casella', 'José V.', 'Argentino'),
 (5, 'Faro', 'Miguel H.', 'Argentino'), (6, 'Fernández Delpech', 'Horacio', 'Argentino'),
 (7, 'De la Vega', 'Herminia N.', 'Argentino'), (8, 'Rovarini', 'Pablo César', 'Argentino'),
 (9, 'Mouchet', 'Carlos', 'Argentino'), (10, 'Zorraquín Becú', 'Ricardo', 'Argentino'),
 (11, 'Asimov', 'Isaac', 'Norteamericano'), (12, 'Guibourg', 'Ricardo A.', 'Argentino'),
 (13, 'Allende', 'Jorge O.', 'Argentino'), (14, 'Campanella', 'Elena M.', 'Argentino'),
 (15, 'Gibson', 'Sheila', 'Norteamericano'), (16, 'Gibson', 'Robin', 'Norteamericano'),
 (17, 'Correa', 'Carlos A.', 'Argentino'), (18, 'Batto', 'Hilda N.', 'Argentino'),
 (19, 'Czar de Zalduendo', 'Susana', 'Argentino'), (20, 'Nazar Espeche', 'Félix A.', 'Argentino'),
 (21, 'Allende', 'Isabel', 'Chileno');
INSERT INTO libro_autor VALUES
 (99, 2), (24, 3), (77, 4), (77, 5), (25, 6), (110, 7), (110, 8), (456, 9), (456, 10),
 (346, 11), (344, 11), (345, 11), (234, 12), (234, 13), (234, 14), (123, 15), (123, 16),
 (34, 17), (34, 18), (34, 19), (34, 20), (13, 21);
INSERT INTO socios VALUES
 (1, 'De la Vega', 'Herminia N.', '16435678', 'Rivadavia 435', 'S.M. de Tucumán', '4000', 'Tucumán'),
 (2, 'Romano', 'Hugo', '15467843', 'Laprida 789', 'S.M. de Tucumán', '4000', 'Tucumán'),
 (3, 'Lemir', 'Carlos A.', '15789666', 'Venezuela 771', 'S.M. de Tucumán', '4000', 'Tucumán'),
 (4, 'Tejerizo', 'Raúl', '22332221', 'Universo 122', 'Yerba Buena', '4107', 'Tucumán'),
 (5, 'Perez', 'José Luis', '27883333', 'Güemes 332', 'Metán', '4355', 'Salta'),
 (6, 'Domínguez', 'Patricia', '12443221', 'Uttinger 889', 'Santa María', '4876', 'Catamarca'),
 (7, 'Seisdedos', 'Juan', '23444544', '25 de Mayo 998', 'Monteros', '4165', 'Tucumán'),
 (8, 'Rovarini', 'Pablo César', '23874991', 'Córdoba 211', 'S.M. de Tucumán', '4000', 'Tucumán'),
 (9, 'López Avila', 'María Cristina', '22223445', 'Tucumán 33', 'Salta', '4400', 'Salta');
INSERT INTO ejemplares VALUES
 (10, 13, 'No', NULL), (22, 13, 'Si', 5), (11, 24, 'No', NULL), (46, 25, 'Si', 10), (111, 25, 'Si', 7),
 (21, 34, 'No', NULL), (36, 34, 'Si', 3), (34, 77, 'No', NULL), (37, 77, 'Si', 4), (234, 99, 'No', NULL),
 (347, 110, 'No', NULL), (348, 110, 'Si', 3), (349, 110, 'Si', 5), (222, 110, 'Si', 6), (33, 123, 'No', NULL),
 (75, 234, 'Si', 7), (55, 344, 'Si', 2), (99, 345, 'Si', 7), (44, 345, 'Si', 10), (56, 346, 'No', NULL),
 (59, 456, 'No', NULL);
INSERT INTO prestamos VALUES
 (11, 1, '2001-12-12', '2001-12-21'), (22, 2, '2002-01-10', '2002-02-15'), (46, 2, '2002-01-10', '2002-01-11'),
 (111, 3, '2002-01-12', '2002-01-28'), (36, 4, '2002-02-02', '2002-02-10'), (36, 5, '2002-03-18', '2002-03-21'),
 (37, 7, '2002-03-19', '2002-03-31'), (44, 8, '2002-03-22', '2002-03-25'), (75, 9, '2002-04-05', '2002-04-09'),
 (348, 5, '2002-04-11', '2002-04-12'), (348, 6, '2002-04-14', '2002-04-22'), (348, 8, '2002-04-28', '2002-05-02');
`,
};
