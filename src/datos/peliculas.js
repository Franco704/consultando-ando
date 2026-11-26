/* Base "películas": las películas de Pixar con las que practica SQLBolt (en la presentación "Aprender SQL" de RollingCode,
   compartida por Daniel Escalante). Títulos, directores, años y duraciones son los reales; puntajes y recaudaciones son
   aproximados, en millones de dólares, solo para practicar. Monsters University no tiene taquilla cargada a propósito (LEFT JOIN). */
export const PELICULAS = {
  id: 'peliculas',
  nombre: 'Películas',
  descripcion: 'Las películas de Pixar con su taquilla: la base para practicar desde el primer SELECT.',
  tablas: ['peliculas', 'taquilla'],
  sql: `
PRAGMA foreign_keys = ON;
CREATE TABLE peliculas (
  id        INTEGER PRIMARY KEY,
  titulo    VARCHAR(40) NOT NULL,
  director  VARCHAR(40) NOT NULL,
  anio      INTEGER NOT NULL,
  minutos   INTEGER CHECK (minutos > 0)
);
CREATE TABLE taquilla (
  pelicula_id    INTEGER PRIMARY KEY REFERENCES peliculas(id) ON DELETE CASCADE,
  puntaje        DECIMAL(3,1) CHECK (puntaje BETWEEN 0 AND 10),
  ventas_eeuu    INTEGER,
  ventas_resto   INTEGER
);
INSERT INTO peliculas VALUES
 (1, 'Toy Story', 'John Lasseter', 1995, 81), (2, 'Bichos', 'John Lasseter', 1998, 95),
 (3, 'Toy Story 2', 'John Lasseter', 1999, 93), (4, 'Monsters, Inc.', 'Pete Docter', 2001, 92),
 (5, 'Buscando a Nemo', 'Andrew Stanton', 2003, 107), (6, 'Los Increíbles', 'Brad Bird', 2004, 116),
 (7, 'Cars', 'John Lasseter', 2006, 117), (8, 'Ratatouille', 'Brad Bird', 2007, 115),
 (9, 'WALL-E', 'Andrew Stanton', 2008, 104), (10, 'Up', 'Pete Docter', 2009, 101),
 (11, 'Toy Story 3', 'Lee Unkrich', 2010, 103), (12, 'Cars 2', 'John Lasseter', 2011, 120),
 (13, 'Valiente', 'Brenda Chapman', 2012, 102), (14, 'Monsters University', 'Dan Scanlon', 2013, 110);
INSERT INTO taquilla VALUES
 (1, 8.3, 192, 170), (2, 7.2, 163, 200), (3, 7.9, 245, 239), (4, 8.1, 290, 272), (5, 8.2, 380, 555),
 (6, 8.0, 261, 370), (7, 7.2, 244, 218), (8, 8.0, 206, 417), (9, 8.4, 224, 297), (10, 8.3, 293, 438),
 (11, 8.3, 415, 648), (12, 6.2, 191, 370), (13, 7.1, 237, 302);
`,
};
