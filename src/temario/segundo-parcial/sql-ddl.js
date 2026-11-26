/* Unidad VII (parte I): SQL como lenguaje y DDL. Diapositivas "Unidad VII - Parte I" (2024), práctica de SQL (ejercicio 1) y TP 3, parte 1 y 4. */
import { note, def, table, lab, sql } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'create-table',
    module: 'm10',
    title: 'SQL y CREATE TABLE',
    keywords: 'SQL SEQUEL System R IBM ANSI ISO estándar componentes DDL DML integridad control de transacciones autorización tipos de datos char varchar int smallint numeric decimal real float date boolean CREATE TABLE NOT NULL DEFAULT UNIQUE CHECK PRIMARY KEY FOREIGN KEY REFERENCES ON DELETE ON UPDATE NO ACTION CASCADE SET NULL SET DEFAULT RESTRICT integridad referencial',
    tldr: '<mark>SQL</mark> nació en IBM como SEQUEL (System R) y lo estandarizaron ANSI (86, 89, 92, 99, 2003) e ISO. Tiene cinco componentes: <strong>DDL, DML, integridad, control de transacciones y autorización</strong>. Con <code>CREATE TABLE</code> se declaran columnas con su tipo y restricciones de columna (<strong>NOT NULL, DEFAULT, UNIQUE, CHECK</strong>) y de tabla (<strong>PRIMARY KEY, FOREIGN KEY</strong>). Cada FK define qué pasa al borrar o modificar el padre: <strong>NO ACTION</strong> (por defecto), <strong>CASCADE, SET NULL o SET DEFAULT</strong>.',
    goals: ['Enumerar los componentes de SQL.', 'Elegir tipos de datos adecuados.', 'Escribir un CREATE TABLE con restricciones de columna y de tabla.', 'Elegir la acción referencial de cada clave foránea y justificarla.'],
    body: `
      <h2>Componentes de SQL</h2>
      ${table(['Componente', 'Para qué', 'Comandos'], [
        ['DDL (definición)', 'Definir, borrar y modificar esquemas de relación.', 'CREATE, ALTER, DROP'],
        ['DML (manipulación)', 'Consultar, insertar, borrar y modificar tuplas. Basado en el álgebra y en el cálculo relacional de tuplas.', 'SELECT, INSERT, UPDATE, DELETE'],
        ['Integridad', 'Restricciones que deben cumplir los datos; se rechazan las actualizaciones que las violan.', 'PRIMARY KEY, FOREIGN KEY, CHECK…'],
        ['Control de transacciones', 'Comienzo y fin de las transacciones.', 'COMMIT, ROLLBACK'],
        ['Autorización', 'Derechos de acceso a relaciones y vistas.', 'GRANT, REVOKE'],
      ])}
      <p>El DDL permite conocer el esquema de cada relación, el dominio de cada atributo, las restricciones de integridad, los índices, la información de seguridad y la estructura física.</p>

      <h2>Tipos de datos</h2>
      ${table(['Tipo', 'Qué guarda', 'Cuándo'], [
        ['CHAR(n)', 'Texto de longitud fija n.', 'Códigos de largo fijo: CHAR(8) para un DNI con ceros.'],
        ['VARCHAR(n)', 'Texto de longitud variable, máximo n.', 'Nombres, direcciones.'],
        ['INT, SMALLINT', 'Enteros.', 'Cantidades, códigos numéricos.'],
        ['NUMERIC(p, d) o DECIMAL(p, d)', 'p dígitos, d de ellos decimales, exactos.', '<strong>Dinero</strong>: nunca con FLOAT.'],
        ['REAL, DOUBLE PRECISION, FLOAT(n)', 'Coma flotante (aproximados).', 'Mediciones científicas.'],
        ['DATE, TIME, TIMESTAMP', 'Fechas y horas.', 'Fechas de factura, auditoría.'],
        ['BOOLEAN', 'Verdadero o falso.', 'Disponible, activo.'],
      ])}
      ${note('Los tipos varían de SGBD a SGBD. SQLite (el de esta guía) es flexible: acepta cualquiera de esos nombres pero guarda por afinidad (texto, entero, real); las fechas se guardan como texto ISO <code>AAAA-MM-DD</code>.', 'tip')}

      <h2>CREATE TABLE</h2>
      ${sql(`CREATE TABLE nombre_tabla (
  columna tipo [NOT NULL] [DEFAULT valor] [UNIQUE] [CHECK (condición)],
  ...,
  [PRIMARY KEY (columnas)],
  [FOREIGN KEY (columnas) REFERENCES tabla_padre (columnas)
     [ON DELETE acción] [ON UPDATE acción]],
  [UNIQUE (columnas)], [CHECK (condición)]
);`)}
      ${table(['Restricción', 'Nivel', 'Qué hace'], [
        ['NULL / NOT NULL', 'Columna', 'Admite o rechaza nulos. Por defecto, NULL.'],
        ['DEFAULT', 'Columna', 'Valor que se usa si el INSERT no lo da.'],
        ['UNIQUE', 'Columna o tabla', 'Un solo valor por columna en la tabla: para claves candidatas alternativas.'],
        ['CHECK', 'Columna o tabla', 'Condición que cada fila debe cumplir.'],
        ['PRIMARY KEY', 'Tabla (o columna)', 'Una o más columnas como clave primaria. Una sola por tabla.'],
        ['FOREIGN KEY', 'Tabla', 'Clave foránea hacia la tabla padre: integridad referencial. Puede haber varias.'],
      ])}

      <h2>Acciones referenciales</h2>
      <p>Qué pasa cuando se intenta borrar (ON DELETE) o modificar (ON UPDATE) una fila del padre que tiene hijas:</p>
      ${table(['Acción', 'Efecto', 'Uso típico'], [
        ['<strong>NO ACTION</strong> (por defecto) / RESTRICT', 'Rechaza la operación en el padre.', 'No borrar un cliente con facturas.'],
        ['<strong>CASCADE</strong>', 'Hace lo mismo en las hijas: las borra o actualiza.', 'Borrar una factura borra sus renglones.'],
        ['<strong>SET NULL</strong>', 'Pone NULL en la FK de las hijas (la columna tiene que admitir NULL).', 'Si se elimina un departamento, sus empleados quedan sin departamento.'],
        ['<strong>SET DEFAULT</strong>', 'Pone el valor por defecto (tiene que haber uno).', 'Reasignar a una sucursal “central”.'],
      ])}
      ${lab(0)}
      ${lab(1)}`,
    labs: [
      { type: 'sql', base: 'biblioteca', title: 'CHECK y PRIMARY KEY en acción', consigna: '<p>Ejecutá. El primer INSERT funciona; el segundo repite la clave; el tercero viola el CHECK de <code>disponible</code>. Fijate que el SGBD rechaza la sentencia entera.</p>',
        inicial: "INSERT INTO ejemplares VALUES (600, 110, 'Si', 4);\nINSERT INTO ejemplares VALUES (600, 110, 'Si', 4);\n-- INSERT INTO ejemplares VALUES (601, 110, 'Tal vez', 4);" },
      { type: 'sql', base: 'empresa', title: 'CASCADE y SET NULL', consigna: '<p>En la base empresa, <code>asignacion.empleado_dni</code> tiene ON DELETE CASCADE y <code>empleado.depto_id</code> tiene ON DELETE SET NULL. Borrá al empleado 29888777 y contá cuántas asignaciones quedan (había 15). Después probá borrar el departamento 4 y mirá a sus empleados.</p>',
        inicial: 'DELETE FROM empleado WHERE dni = 29888777;\nSELECT COUNT(*) AS asignaciones FROM asignacion;',
        solucion: 'DELETE FROM empleado WHERE dni = 29888777;\nSELECT COUNT(*) AS asignaciones FROM asignacion;' },
    ],
    exercises: [
      { title: 'Crear LIBROS y EJEMPLARES', level: 1,
        prompt: '<p>Práctica de SQL, ejercicio 1: cree las tablas Libro y Ejemplares con sus claves primarias y foráneas. Ejercicio 2: cargue el primer registro de cada una.</p>',
        solution: { explain: sql(`CREATE TABLE libros (
  cod_libro     INTEGER PRIMARY KEY,
  titulo        VARCHAR(80) NOT NULL,
  cant_paginas  INTEGER CHECK (cant_paginas > 0),
  fecha_edicion DATE,
  cod_editorial INTEGER NOT NULL,
  genero        VARCHAR(30),
  FOREIGN KEY (cod_editorial) REFERENCES editoriales (cod_editorial)
    ON DELETE NO ACTION ON UPDATE CASCADE
);
CREATE TABLE ejemplares (
  cod_ejemplar INTEGER PRIMARY KEY,
  cod_libro    INTEGER NOT NULL,
  disponible   CHAR(2) NOT NULL DEFAULT 'Si' CHECK (disponible IN ('Si', 'No')),
  cant_dias    INTEGER CHECK (cant_dias > 0),
  FOREIGN KEY (cod_libro) REFERENCES libros (cod_libro)
    ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO libros VALUES (13, 'La casa de los espíritus', 363, '1994-06-17', 23, 'Novela');
INSERT INTO ejemplares VALUES (10, 13, 'No', NULL);`) + '<p>CASCADE en ejemplares: un ejemplar no tiene sentido sin su libro. NO ACTION en libros: no se borra una editorial que tiene libros.</p>' } },
      { title: 'DDL de la empresa con restricciones', official: '3.1', level: 2,
        prompt: '<p>Escriba los CREATE TABLE de EMPLEADO, ASIGNACION y FACTURA_VENTA con tipos apropiados, PK, FK con ON DELETE / ON UPDATE, NOT NULL, UNIQUE, DEFAULT y al menos dos CHECK creativos.</p>',
        solution: { explain: sql(`CREATE TABLE empleado (
  dni           INTEGER PRIMARY KEY CHECK (dni BETWEEN 1000000 AND 99999999),
  nombre        VARCHAR(30) NOT NULL,
  apellido      VARCHAR(30) NOT NULL,
  email         VARCHAR(80) UNIQUE,
  fecha_nac     DATE NOT NULL,
  salario       DECIMAL(12,2) NOT NULL CHECK (salario > 0),
  fecha_ingreso DATE NOT NULL DEFAULT CURRENT_DATE,
  depto_id      INTEGER REFERENCES departamento (id) ON DELETE SET NULL ON UPDATE CASCADE,
  CHECK (fecha_ingreso > fecha_nac)          -- creativo: no puede ingresar antes de nacer
);
CREATE TABLE asignacion (
  empleado_dni     INTEGER NOT NULL REFERENCES empleado (dni) ON DELETE CASCADE,
  proyecto_id      INTEGER NOT NULL REFERENCES proyecto (id) ON DELETE RESTRICT,
  horas            INTEGER NOT NULL DEFAULT 0 CHECK (horas BETWEEN 0 AND 60),
  rol              VARCHAR(20),
  fecha_asignacion DATE,
  PRIMARY KEY (empleado_dni, proyecto_id)
);
CREATE TABLE factura_venta (
  numero       INTEGER PRIMARY KEY,
  fecha        DATE NOT NULL,
  cliente_cuit VARCHAR(13) NOT NULL REFERENCES cliente (cuit) ON DELETE RESTRICT,
  vendedor_dni INTEGER REFERENCES empleado (dni) ON DELETE SET NULL,
  total_neto   DECIMAL(14,2) NOT NULL CHECK (total_neto >= 0),
  iva          DECIMAL(14,2) NOT NULL,
  total_bruto  DECIMAL(14,2) NOT NULL,
  forma_pago   VARCHAR(15) CHECK (forma_pago IN ('Efectivo', 'Transferencia', 'Cheque', 'Tarjeta')),
  sucursal     VARCHAR(20) NOT NULL,
  CHECK (total_bruto = total_neto + iva)      -- creativo: coherencia del total
);`) } },
    ],
    quiz: [
      { q: '¿Cuál es la acción referencial por defecto?', o: ['NO ACTION: rechaza la operación en el padre', 'CASCADE: propaga la operación a las hijas', 'SET NULL: deja en nulo la clave foránea', 'SET DEFAULT: asigna el valor por defecto'], a: 0, e: 'Así lo indican las diapositivas.' },
      { q: 'Para que SET NULL funcione, la columna foránea:', o: ['Tiene que admitir NULL', 'Tiene que tener un DEFAULT', 'Tiene que ser UNIQUE', 'Tiene que ser parte de la clave primaria'], a: 0, e: 'Si es NOT NULL, no se le puede asignar nulo.' },
      { q: '¿Qué tipo conviene para importes de dinero?', o: ['DECIMAL o NUMERIC', 'FLOAT', 'REAL', 'VARCHAR'], a: 0, e: 'Los de coma flotante son aproximados: 0,1 + 0,2 no da exactamente 0,3.' },
      { q: '¿Cuántas PRIMARY KEY puede tener una tabla?', o: ['Una, aunque puede ser compuesta', 'Tantas como claves candidatas tenga', 'Una por cada clave foránea', 'Ninguna si tiene UNIQUE'], a: 0, e: 'Las demás candidatas se declaran UNIQUE.' },
      { q: 'COMMIT y ROLLBACK pertenecen al componente de:', o: ['Control de transacciones', 'Autorización', 'Definición de datos', 'Integridad'], a: 0, e: 'GRANT y REVOKE son de autorización.' },
      { q: 'CHECK (salario > 0) es una restricción de:', o: ['Integridad de dominio, declarada en el DDL', 'Integridad referencial', 'Autorización', 'Control de concurrencia'], a: 0, e: 'Restringe los valores válidos de la columna.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VII, parte I: DDL', ref: 'Gestión de Datos 2024', points: ['Historia y componentes de SQL, tipos, CREATE TABLE, restricciones y acciones referenciales.'] }],
  },
  {
    id: 'alter-indices-vistas',
    module: 'm10',
    title: 'ALTER, DROP, índices, vistas y diccionario',
    keywords: 'ALTER TABLE ADD DROP COLUMN DROP TABLE RESTRICT CASCADE CREATE INDEX DROP INDEX índice compuesto orden de columnas CREATE VIEW DROP VIEW vista relación virtual seguridad vista actualizable diccionario de datos catálogo metadatos information_schema sqlite_master EXPLAIN plan de ejecución optimización',
    tldr: '<code>ALTER TABLE</code> cambia una tabla existente (agregar o quitar columnas y restricciones). <code>DROP TABLE</code> la elimina, con <strong>RESTRICT</strong> (rechaza si hay objetos que la referencian, por defecto) o <strong>CASCADE</strong>. Un <mark>índice</mark> acelera búsquedas a costa de las escrituras. Una <mark>vista</mark> es una relación virtual: no existe físicamente, se calcula al consultarla y sirve para seguridad. El <strong>diccionario de datos</strong> guarda los metadatos: la base es autodescriptiva.',
    goals: ['Modificar y eliminar tablas con ALTER y DROP.', 'Crear índices simples y compuestos y elegir el orden de sus columnas.', 'Crear vistas y decidir si son actualizables.', 'Consultar el diccionario de datos y leer un plan de ejecución.'],
    body: `
      <h2>ALTER TABLE y DROP TABLE</h2>
      ${sql(`ALTER TABLE productos ADD estado CHAR(15);            -- nueva columna a la derecha
ALTER TABLE departamento DROP COLUMN telefono;          -- quitar una columna
ALTER TABLE articulo ADD CONSTRAINT ck_precio CHECK (precio_venta > 0);  -- (no en SQLite)
DROP TABLE nombre_tabla [RESTRICT | CASCADE];`)}
      <p>DROP elimina la tabla y todos sus registros. <strong>RESTRICT</strong> (por defecto) rechaza la operación si otros objetos (vistas, claves foráneas) la referencian; <strong>CASCADE</strong> elimina también esos objetos.</p>
      ${note('¿Qué pasa con <code>DELETE FROM empleado</code> sin WHERE? Borra <strong>todas</strong> las filas (la tabla queda vacía pero existe), y con CASCADE arrastra las asignaciones. Es la diferencia con DROP, que borra la tabla entera. En el TP 3 se pregunta: la respuesta es “se borran todos los empleados; si hay FK con NO ACTION desde otras tablas, la sentencia falla entera”.', 'exam')}

      <h2>Índices</h2>
      ${sql(`CREATE INDEX idx_apellido ON empleado (apellido);
CREATE INDEX idx_fecha_suc ON factura_venta (fecha, sucursal);   -- compuesto
DROP INDEX idx_apellido;`)}
      <p>Un índice es un árbol B+ (Unidad I) sobre esas columnas. Acelera WHERE, JOIN y ORDER BY sobre ellas; cada INSERT, UPDATE y DELETE lo tiene que actualizar. En un índice <strong>compuesto</strong> importa el orden: (fecha, sucursal) sirve para filtrar por fecha, o por fecha y sucursal, pero no solo por sucursal (como una guía telefónica ordenada por apellido y nombre no sirve para buscar solo por nombre). Va primero la columna que más se filtra por igualdad o por rango.</p>
      ${lab(0)}

      <h2>Vistas</h2>
      ${def('Vista', 'Relación virtual que no existe físicamente en la base de datos, sino que se produce cuando la solicita un usuario. El usuario no distingue si la tabla existe físicamente o es una vista.', 'Diapositivas de la cátedra.')}
      ${sql(`CREATE VIEW cliente_nombre AS
SELECT first_name, last_name FROM customer;
DROP VIEW cliente_nombre [RESTRICT | CASCADE];`)}
      <p>Son importantes en seguridad: cada usuario ve solo lo que necesita (Unidad VIII). Una vista es <strong>actualizable</strong> (admite INSERT, UPDATE, DELETE) cuando cada fila de la vista corresponde a una sola fila de una tabla base: una sola tabla en el FROM, sin DISTINCT, GROUP BY, HAVING, funciones de agregado ni UNION, y con las columnas NOT NULL sin default incluidas si se quiere insertar.</p>
      ${lab(1)}

      <h2>Diccionario de datos</h2>
      <p>El catálogo donde el SGBD guarda los metadatos: tablas, columnas, tipos, claves, índices, vistas, usuarios y permisos. Se consulta con SQL: en el estándar, <code>information_schema</code>; en SQLite, <code>sqlite_master</code> y los <code>PRAGMA</code>.</p>
      ${lab(2)}

      <h2>Optimización: EXPLAIN</h2>
      <p><code>EXPLAIN</code> muestra el plan que eligió el optimizador (qué índices usa, en qué orden combina); <code>EXPLAIN ANALYZE</code> (PostgreSQL) además lo ejecuta y da tiempos reales. En SQLite: <code>EXPLAIN QUERY PLAN</code>. Si dice <code>SCAN</code>, recorre la tabla entera; si dice <code>SEARCH … USING INDEX</code>, usa un índice.</p>
      ${lab(3)}`,
    labs: [
      { type: 'sql', base: 'empresa', title: 'ALTER TABLE e índice', consigna: '<p>Agregá la columna email a empleado, cargale el email a un empleado, creá un índice sobre apellido y consultá.</p>',
        inicial: "ALTER TABLE empleado ADD COLUMN email VARCHAR(80);\nUPDATE empleado SET email = 'acosta@empresa.com' WHERE dni = 25333444;\nCREATE INDEX idx_apellido ON empleado (apellido);\nSELECT dni, apellido, email FROM empleado WHERE apellido = 'Costa';" },
      { type: 'sql', base: 'empresa', title: 'Vista de stock crítico', consigna: '<p>Creá la vista <code>stock_critico</code> con código, descripción, stock y stock mínimo de los artículos bajo su mínimo, y consultala.</p>',
        inicial: 'CREATE VIEW stock_critico AS\nSELECT \n\n;\nSELECT * FROM stock_critico;',
        solucion: 'CREATE VIEW stock_critico AS\nSELECT codigo, descripcion, stock, stock_minimo\nFROM articulo\nWHERE stock < stock_minimo;\nSELECT * FROM stock_critico;' },
      { type: 'sql', base: 'empresa', title: 'Preguntarle al diccionario', consigna: '<p>La base se describe a sí misma.</p>',
        inicial: "SELECT type, name, sql FROM sqlite_master WHERE type IN ('table', 'index', 'view');\n-- Probá también: PRAGMA table_info(empleado);  PRAGMA foreign_key_list(asignacion);" },
      { type: 'sql', base: 'empresa', title: 'El plan antes y después del índice', consigna: '<p>Ejecutá el plan, después descomentá el CREATE INDEX y volvé a ejecutar todo: SCAN pasa a SEARCH.</p>',
        inicial: "-- CREATE INDEX idx_fv_fecha_suc ON factura_venta (fecha, sucursal);\nEXPLAIN QUERY PLAN\nSELECT * FROM factura_venta WHERE fecha >= '2025-10-01' AND sucursal = 'Centro';" },
    ],
    exercises: [
      { title: 'ALTER TABLE', official: '3.2', level: 1,
        prompt: '<p>(a) Agregar la columna email a EMPLEADO; (b) cambiar descripcion de ARTICULO a VARCHAR(500); (c) agregar CHECK precio &gt; 0 en ARTICULO; (d) eliminar telefono de DEPARTAMENTO; (e) crear un índice sobre EMPLEADO(apellido).</p>',
        solution: { explain: sql(`ALTER TABLE empleado ADD COLUMN email VARCHAR(100);
ALTER TABLE articulo ALTER COLUMN descripcion TYPE VARCHAR(500);       -- PostgreSQL
-- ALTER TABLE articulo MODIFY descripcion VARCHAR(500);              -- MySQL
ALTER TABLE articulo ADD CONSTRAINT ck_articulo_precio CHECK (precio_venta > 0);
ALTER TABLE departamento DROP COLUMN telefono;
CREATE INDEX idx_empleado_apellido ON empleado (apellido);`) + '<p>La sintaxis para cambiar el tipo varía entre motores; SQLite no permite cambiar tipos ni agregar CHECK con ALTER (hay que recrear la tabla).</p>' } },
      { title: 'Vistas e índices del TP 3', official: '3.9', level: 2,
        prompt: '<p>(a) Vista ResumenVentas por mes: total vendido, cantidad de facturas y ticket promedio. (b) Vista StockCritico con su proveedor. (c) ¿Cuándo una vista es actualizable? ¿Estas lo son? (10b) Índice compuesto en FACTURA_VENTA(fecha, sucursal): ¿por qué ese orden?</p>',
        solution: { explain: sql(`CREATE VIEW resumen_ventas AS
SELECT strftime('%Y-%m', fecha) AS mes, SUM(total_bruto) AS total,
       COUNT(*) AS facturas, AVG(total_bruto) AS ticket_promedio
FROM factura_venta
GROUP BY strftime('%Y-%m', fecha);

CREATE VIEW stock_critico AS
SELECT a.codigo, a.descripcion, a.stock, a.stock_minimo, p.razon_social AS proveedor
FROM articulo a LEFT JOIN proveedor p ON p.rubro = a.rubro
WHERE a.stock < a.stock_minimo;`) + '<p>(c) Actualizable si cada fila de la vista viene de una sola fila de una sola tabla: sin GROUP BY, agregados, DISTINCT, UNION ni JOIN. <strong>Ninguna de las dos lo es</strong>: ResumenVentas agrupa y StockCritico combina dos tablas. (10b) Fecha primero porque las consultas filtran por rango de fechas (último trimestre) y, dentro del rango, por sucursal; el índice ordenado por fecha permite encontrar el rango, y la sucursal se resuelve dentro. Al revés solo serviría si siempre se filtrara por sucursal.</p>' } },
    ],
    quiz: [
      { q: 'DROP TABLE … RESTRICT:', o: ['Rechaza la operación si hay objetos que referencian la tabla', 'Borra la tabla y todos los objetos que la referencian', 'Borra solo las filas de la tabla', 'Borra la tabla pero conserva sus datos'], a: 0, e: 'Es la opción por defecto. CASCADE elimina los objetos dependientes.' },
      { q: 'Una vista:', o: ['Es una relación virtual que se calcula al consultarla', 'Es una copia física de una tabla', 'Es un índice sobre varias columnas', 'Solo puede definirse sobre una tabla'], a: 0, e: 'No existe físicamente.' },
      { q: '¿Cuál de estas vistas NO es actualizable?', o: ['Una que usa GROUP BY y SUM', 'Una que filtra una sola tabla con WHERE', 'Una que proyecta tres columnas de una tabla incluyendo la clave', 'Una que renombra columnas de una tabla'], a: 0, e: 'Una fila agrupada no corresponde a una fila de la tabla base.' },
      { q: 'Un índice compuesto (fecha, sucursal) NO ayuda a:', o: ['Filtrar solo por sucursal', 'Filtrar por fecha', 'Filtrar por fecha y sucursal', 'Ordenar por fecha'], a: 0, e: 'Como la guía telefónica: sirve por el primer campo, no solo por el segundo.' },
      { q: 'El diccionario de datos guarda:', o: ['Los metadatos: tablas, columnas, tipos, claves, índices y permisos', 'Una copia de respaldo de los datos', 'El registro de transacciones', 'Las consultas más usadas'], a: 0, e: 'Hace a la base autodescriptiva.' },
      { q: 'DELETE FROM empleado (sin WHERE):', o: ['Borra todas las filas, pero la tabla sigue existiendo', 'Borra la tabla y su estructura', 'Da error porque falta el WHERE', 'Borra solo la primera fila'], a: 0, e: 'DROP borra la estructura; DELETE, las filas.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VII, parte I', ref: 'Gestión de Datos 2024', points: ['ALTER TABLE, CREATE INDEX, DROP, CREATE VIEW.'] },
      { title: 'TP 3, ejercicios 2, 9 y 10', ref: 'Gestión de Datos 2026', points: ['ALTER, vistas, índices, diccionario y EXPLAIN ANALYZE.'] }],
  },
);
export default L;
