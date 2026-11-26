/* Unidad VII (parte III): combinaciones, subconsultas, división y DML. Práctica de SQL (biblioteca, ejercicios 3 a 5)
   y TP 3, ejercicios 3, 4, 6, 7 y 8. */
import { note, table, lab, sql } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'joins',
    module: 'm12',
    title: 'Combinaciones: INNER, LEFT y autocombinación',
    keywords: 'JOIN INNER JOIN LEFT JOIN RIGHT JOIN FULL OUTER JOIN ON USING NATURAL JOIN producto cartesiano FROM a, b WHERE autocombinación self join alias varias tablas IS NULL anti join',
    tldr: 'Una <mark>combinación</mark> junta filas de varias tablas por una condición, normalmente <strong>clave foránea = clave primaria</strong>. Se puede escribir al estilo viejo (<code>FROM a, b WHERE a.x = b.x</code>, como en los parciales de la cátedra) o con <code>JOIN … ON</code>. <strong>INNER</strong> deja solo las filas con pareja; <strong>LEFT</strong> conserva todas las de la izquierda con NULL; LEFT + <code>IS NULL</code> encuentra las que <strong>no tienen</strong> pareja. Una tabla combinada consigo misma (con dos alias) es una <strong>autocombinación</strong>.',
    goals: ['Combinar dos o más tablas con las dos sintaxis.', 'Elegir entre INNER y LEFT JOIN.', 'Encontrar filas sin pareja con LEFT JOIN … IS NULL.', 'Resolver autocombinaciones con alias.'],
    body: `
      <h2>Dos sintaxis, el mismo resultado</h2>
      ${sql(`-- Estilo de los parciales de la cátedra: producto + selección
SELECT f.nro_factura, f.total_factura, df.cantidad
FROM factura f, detalle_factura df
WHERE f.nro_factura = df.nro_factura AND df.cod_art <> 1021;

-- Estilo ANSI 92: la condición de combinación separada del filtro
SELECT f.nro_factura, f.total_factura, df.cantidad
FROM factura f
JOIN detalle_factura df ON f.nro_factura = df.nro_factura
WHERE df.cod_art <> 1021;`)}
      ${note('Si te olvidás la condición de combinación en el estilo viejo, obtenés el producto cartesiano: cada factura con cada renglón. Con n tablas hacen falta al menos n − 1 condiciones de combinación.', 'warn')}
      ${table(['Tipo', 'Devuelve'], [['INNER JOIN (o JOIN)', 'Solo las filas que tienen pareja en las dos tablas.'], ['LEFT [OUTER] JOIN', 'Todas las de la izquierda; las sin pareja, con NULL a la derecha.'], ['RIGHT JOIN', 'Todas las de la derecha.'], ['FULL [OUTER] JOIN', 'Todas las de las dos.'], ['CROSS JOIN', 'El producto cartesiano.']])}

      <h2>Práctica de la biblioteca</h2>
      ${lab(0)}
      ${lab(1)}
      ${lab(2)}
      ${lab(3)}

      <h2>Autocombinación</h2>
      <p>La misma tabla dos veces, con alias distintos. Ejercicio 5.1: autores con el mismo apellido y distinto nombre.</p>
      ${lab(4)}

      <h2>LEFT JOIN para contar ceros y encontrar ausencias</h2>
      ${lab(5)}
      ${lab(6)}`,
    labs: [
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.2: préstamos de marzo de 2002', consigna: '<p>Listá código de ejemplar, código de libro, título, apellido y nombres del socio de los préstamos de marzo de 2002, en orden descendente por código de ejemplar.</p>',
        solucion: "SELECT p.cod_ejemplar, e.cod_libro, l.titulo, s.apellido, s.nombres\nFROM prestamos p\nJOIN ejemplares e ON e.cod_ejemplar = p.cod_ejemplar\nJOIN libros l ON l.cod_libro = e.cod_libro\nJOIN socios s ON s.cod_socio = p.cod_socio\nWHERE p.fecha_prestamo BETWEEN '2002-03-01' AND '2002-03-31'\nORDER BY p.cod_ejemplar DESC;" },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.5: libros con más de un ejemplar', consigna: '<p>Títulos, cantidad de páginas y nombre de editorial de los libros que tienen más de un ejemplar.</p>',
        solucion: 'SELECT l.titulo, l.cant_paginas, ed.nombre AS editorial\nFROM libros l\nJOIN editoriales ed ON ed.cod_editorial = l.cod_editorial\nJOIN ejemplares e ON e.cod_libro = l.cod_libro\nGROUP BY l.cod_libro, l.titulo, l.cant_paginas, ed.nombre\nHAVING COUNT(*) > 1;' },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.8: editoriales extranjeras', consigna: '<p>Título del libro y nombre de la editorial de los libros de editoriales extranjeras (no argentinas).</p>',
        solucion: "SELECT l.titulo, ed.nombre\nFROM libros l\nJOIN editoriales ed ON ed.cod_editorial = l.cod_editorial\nWHERE ed.pais <> 'Argentina';" },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.10: libros con más de dos autores', consigna: '<p>Código, nombre y apellido del autor y título del libro, para los libros que tienen más de dos autores.</p>',
        solucion: 'SELECT a.cod_autor, a.nombres, a.apellido, l.titulo\nFROM libros l\nJOIN libro_autor la ON la.cod_libro = l.cod_libro\nJOIN autores a ON a.cod_autor = la.cod_autor\nWHERE l.cod_libro IN (SELECT cod_libro FROM libro_autor GROUP BY cod_libro HAVING COUNT(*) > 2);',
        explicacion: 'Primero se encuentran los libros con más de dos autores (subconsulta agrupada) y después se listan todos sus autores. Agrupar directamente perdería los nombres de los autores.' },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.1: mismo apellido, distinto nombre', consigna: '<p>Datos completos de los autores que tienen el mismo apellido que otro autor pero distinto nombre. (La solución del enunciado hace <code>SELECT *</code> y devuelve las columnas de los dos alias: con <code>DISTINCT a.*</code> queda prolijo.)</p>',
        solucion: 'SELECT DISTINCT a.*\nFROM autores a, autores b\nWHERE a.apellido = b.apellido\n  AND a.nombres <> b.nombres;' },
      { type: 'sql', base: 'empresa', title: 'TP 3, 6.2: departamentos con cantidad de empleados', consigna: '<p>Todos los departamentos con su cantidad de empleados, incluidos los que no tienen ninguno.</p>',
        solucion: 'SELECT d.nombre, COUNT(e.dni) AS empleados\nFROM departamento d\nLEFT JOIN empleado e ON e.depto_id = d.id\nGROUP BY d.id, d.nombre;' },
      { type: 'sql', base: 'empresa', title: 'TP 3, 6.6: proveedores sin órdenes de compra', consigna: '<p>Usá LEFT JOIN e IS NULL. Mostrá cuit y razón social.</p>',
        solucion: 'SELECT p.cuit, p.razon_social\nFROM proveedor p\nLEFT JOIN orden_compra oc ON oc.proveedor_cuit = p.cuit\nWHERE oc.numero IS NULL;' },
    ],
    exercises: [
      { title: 'JOINs del TP 3', official: '3.6', level: 2,
        prompt: '<p>(1) Empleados con su departamento (INNER). (3) Empleados asignados a proyectos con nombre del proyecto y horas. (4) Facturas con detalle de artículos, nombre del cliente y vendedor.</p>',
        solution: { explain: sql(`SELECT e.apellido, e.nombre, d.nombre AS departamento
FROM empleado e JOIN departamento d ON d.id = e.depto_id;

SELECT e.apellido, p.nombre AS proyecto, a.horas
FROM asignacion a
JOIN empleado e ON e.dni = a.empleado_dni
JOIN proyecto p ON p.id = a.proyecto_id;

SELECT f.numero, f.fecha, c.razon_social, v.apellido AS vendedor,
       ar.descripcion, d.cantidad, d.precio_unitario, d.subtotal
FROM factura_venta f
JOIN cliente c ON c.cuit = f.cliente_cuit
LEFT JOIN empleado v ON v.dni = f.vendedor_dni
JOIN detalle_fv d ON d.factura_numero = f.numero
JOIN articulo ar ON ar.codigo = d.articulo_codigo
ORDER BY f.numero;`) + '<p>En la primera, Romano (sin departamento) no aparece: es INNER. El vendedor va con LEFT JOIN porque vendedor_dni admite NULL.</p>' } },
    ],
    quiz: [
      { q: 'Si combinás 4 tablas con el estilo FROM a, b, c, d, ¿cuántas condiciones de combinación hacen falta como mínimo?', o: ['3', '4', '1', '6'], a: 0, e: 'n − 1. Si falta alguna, hay producto cartesiano.' },
      { q: '¿Cómo se listan los proveedores que no tienen órdenes?', o: ['LEFT JOIN orden_compra y WHERE oc.numero IS NULL', 'INNER JOIN orden_compra y WHERE oc.numero IS NULL', 'RIGHT JOIN proveedor y WHERE p.cuit IS NULL', "INNER JOIN y WHERE oc.numero = ''"], a: 0, e: 'Anti-join: las filas sin pareja quedan con NULL.' },
      { q: 'Una autocombinación requiere:', o: ['Dos alias distintos para la misma tabla', 'Una clave foránea hacia otra tabla', 'Usar NATURAL JOIN', 'Una vista auxiliar'], a: 0, e: 'Para distinguir los dos “roles” de la tabla.' },
      { q: 'Con LEFT JOIN y un departamento sin empleados, COUNT(e.dni) da:', o: ['0', '1', 'NULL', 'Error'], a: 0, e: 'Hay una fila con e.dni NULL, que COUNT(columna) ignora.' },
      { q: 'INNER JOIN entre empleado y departamento:', o: ['Omite a los empleados sin departamento', 'Muestra a todos los empleados', 'Muestra los departamentos sin empleados', 'Devuelve el producto cartesiano'], a: 0, e: 'Solo filas con pareja.' },
    ],
    sources: [{ title: 'Práctica de SQL', ref: 'Cátedra Gestión de Datos', points: ['Consultas 5.1, 5.2, 5.5, 5.8 y 5.10.'] }, { title: 'TP 3, ejercicio 6', ref: 'Gestión de Datos 2026', points: ['INNER, LEFT, self-join y LEFT + IS NULL.'] }],
  },
  {
    id: 'subconsultas',
    module: 'm12',
    title: 'Subconsultas, EXISTS y división',
    keywords: 'subconsulta subquery escalar IN NOT IN EXISTS NOT EXISTS correlacionada ANY ALL UNION INTERSECT EXCEPT división todos doble NOT EXISTS COUNT DISTINCT HAVING NULL ventana window RANK OVER',
    tldr: 'Una <mark>subconsulta</mark> es un SELECT dentro de otro. Puede devolver un valor (escalar, para comparar con <code>&gt;</code>), una lista (para <code>IN</code>) o usarse con <code>EXISTS</code> (¿hay al menos una fila?). Es <strong>correlacionada</strong> si usa columnas de la consulta de afuera y se reevalúa por cada fila. La <strong>división</strong> (“todos”) se escribe con <strong>doble NOT EXISTS</strong> o contando con <code>HAVING COUNT(DISTINCT …) = (SELECT COUNT(*) …)</code>.',
    goals: ['Escribir subconsultas escalares, con IN y con EXISTS.', 'Reconocer y escribir subconsultas correlacionadas.', 'Elegir NOT EXISTS sobre NOT IN cuando puede haber NULL.', 'Simular la división del álgebra en SQL.'],
    body: `
      <h2>Tres usos</h2>
      ${table(['Uso', 'Devuelve', 'Ejemplo'], [['Escalar', 'Un valor', '<code>WHERE salario &gt; (SELECT AVG(salario) FROM empleado)</code>'], ['Con IN / NOT IN', 'Una columna', '<code>WHERE codigo NOT IN (SELECT articulo_codigo FROM detalle_fv)</code>'], ['Con EXISTS / NOT EXISTS', 'Verdadero si hay filas', '<code>WHERE EXISTS (SELECT 1 FROM proyecto p WHERE p.depto_id = d.id AND …)</code>']])}
      ${lab(0)}
      ${lab(1)}
      ${note('<strong>NOT IN y NULL</strong>: si la subconsulta devuelve algún NULL, <code>x NOT IN (…)</code> nunca es verdadero y la consulta queda vacía sin aviso. <code>NOT EXISTS</code> no tiene ese problema. Es una de las preguntas del TP 3 (“¿usa EXISTS vs IN de forma apropiada?”).', 'warn')}

      <h2>Correlacionadas</h2>
      <p>La subconsulta usa una columna de la fila de afuera, así que se evalúa una vez por fila. TP 3, 7.4: para cada departamento, el empleado con mayor salario.</p>
      ${lab(2)}

      <h2>La práctica de la biblioteca</h2>
      ${lab(3)}
      ${lab(4)}

      <h2>División en SQL</h2>
      <p>“Artículos que se vendieron en <strong>todas</strong> las sucursales.” Dos formas:</p>
      ${sql(`-- 1. Doble negación: no existe una sucursal donde este artículo no se haya vendido
SELECT a.codigo FROM articulo a
WHERE NOT EXISTS (
  SELECT DISTINCT s.sucursal FROM factura_venta s
  WHERE NOT EXISTS (
    SELECT * FROM detalle_fv d JOIN factura_venta f ON f.numero = d.factura_numero
    WHERE d.articulo_codigo = a.codigo AND f.sucursal = s.sucursal));

-- 2. Contando: en cuántas sucursales se vendió = cuántas sucursales hay`)}
      ${lab(5)}

      <h2>Un paso más: funciones de ventana</h2>
      <p>El integrador pide rankings con <code>RANK() OVER (ORDER BY …)</code>: a diferencia de GROUP BY, la ventana calcula un valor por grupo <strong>sin colapsar las filas</strong>. SQLite y PostgreSQL las soportan.</p>
      ${lab(6)}`,
    labs: [
      { type: 'sql', base: 'empresa', title: 'TP 3, 7.1: salario superior al promedio', consigna: '<p>Apellido y salario de los empleados que ganan más que el promedio general.</p>',
        solucion: 'SELECT apellido, salario\nFROM empleado\nWHERE salario > (SELECT AVG(salario) FROM empleado);' },
      { type: 'sql', base: 'empresa', title: 'TP 3, 7.3: artículos que nunca se vendieron', consigna: '<p>Código y descripción de los artículos que nunca aparecieron en una factura.</p>',
        solucion: 'SELECT codigo, descripcion\nFROM articulo\nWHERE codigo NOT IN (SELECT articulo_codigo FROM detalle_fv);' },
      { type: 'sql', base: 'empresa', title: 'TP 3, 7.4: el mejor pago de cada departamento', consigna: '<p>Para cada departamento, el o los empleados con mayor salario (subconsulta correlacionada). Mostrá depto_id, apellido y salario.</p>',
        solucion: 'SELECT e.depto_id, e.apellido, e.salario\nFROM empleado e\nWHERE e.salario = (SELECT MAX(e2.salario) FROM empleado e2 WHERE e2.depto_id = e.depto_id);' },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.7: varios autores y no prestable', consigna: '<p>Código de ejemplar y título de los ejemplares que no pueden prestarse, de libros con más de un autor. (La solución del enunciado agrupa por libro y pierde ejemplares; usá una subconsulta.)</p>',
        solucion: "SELECT e.cod_ejemplar, l.titulo\nFROM ejemplares e\nJOIN libros l ON l.cod_libro = e.cod_libro\nWHERE e.disponible = 'No'\n  AND l.cod_libro IN (SELECT cod_libro FROM libro_autor GROUP BY cod_libro HAVING COUNT(*) > 1);" },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.9: socios sin préstamos en abril de 2002', consigna: '<p>Nombre y apellido de los socios que no pidieron libros en abril de 2002.</p>',
        solucion: "SELECT s.nombres, s.apellido\nFROM socios s\nWHERE NOT EXISTS (\n  SELECT * FROM prestamos p\n  WHERE p.cod_socio = s.cod_socio\n    AND p.fecha_prestamo BETWEEN '2002-04-01' AND '2002-04-30');" },
      { type: 'sql', base: 'empresa', title: 'TP 3, 8.4: vendidos en todas las sucursales', consigna: '<p>Resolvé la división contando: código de los artículos vendidos en todas las sucursales.</p>',
        solucion: 'SELECT d.articulo_codigo\nFROM detalle_fv d\nJOIN factura_venta f ON f.numero = d.factura_numero\nGROUP BY d.articulo_codigo\nHAVING COUNT(DISTINCT f.sucursal) = (SELECT COUNT(DISTINCT sucursal) FROM factura_venta);' },
      { type: 'sql', base: 'empresa', title: 'Ranking de vendedores con ventana', consigna: '<p>TP 3, 8.1: monto vendido por cada vendedor y su puesto en el ranking.</p>',
        inicial: 'SELECT vendedor_dni, SUM(total_bruto) AS vendido,\n       RANK() OVER (ORDER BY SUM(total_bruto) DESC) AS puesto\nFROM factura_venta\nGROUP BY vendedor_dni;' },
    ],
    exercises: [
      { title: 'EXISTS y sucursales sobre el promedio', official: '3.7', level: 2,
        prompt: '<p>(2) Departamentos que tienen al menos un proyecto con presupuesto mayor a $1.000.000 (EXISTS). (5) Sucursales cuyo total de ventas supera el promedio general por sucursal.</p>',
        solution: { explain: sql(`SELECT d.id, d.nombre
FROM departamento d
WHERE EXISTS (SELECT 1 FROM proyecto p
              WHERE p.depto_id = d.id AND p.presupuesto > 1000000);

SELECT sucursal, SUM(total_bruto) AS total
FROM factura_venta
GROUP BY sucursal
HAVING SUM(total_bruto) > (SELECT AVG(t) FROM
         (SELECT SUM(total_bruto) AS t FROM factura_venta GROUP BY sucursal));`) + '<p>“Promedio general” se interpreta como el promedio de los totales por sucursal; si fuera el ticket promedio, la subconsulta sería <code>SELECT AVG(total_bruto)</code> y la comparación cambiaría de sentido. Aclaralo en el examen.</p>' } },
    ],
    quiz: [
      { q: 'Una subconsulta correlacionada:', o: ['Usa columnas de la consulta externa y se evalúa por cada fila', 'Se ejecuta una sola vez antes que la consulta externa', 'Solo puede usarse con IN', 'Devuelve siempre una tabla completa'], a: 0, e: 'Por ejemplo, el MAX del departamento de cada empleado.' },
      { q: 'Si la subconsulta de un NOT IN devuelve un NULL, la consulta:', o: ['No devuelve ninguna fila', 'Ignora el NULL', 'Da error de sintaxis', 'Devuelve todas las filas'], a: 0, e: 'x NOT IN (…, NULL) es desconocido para todo x.' },
      { q: '“Proveedores que vendieron todos los artículos de un rubro” se resuelve en SQL con:', o: ['Doble NOT EXISTS o COUNT(DISTINCT) comparado con el total', 'Un INNER JOIN simple', 'UNION', 'Un LEFT JOIN con IS NULL'], a: 0, e: 'Es la división del álgebra.' },
      { q: 'Una subconsulta usada con > debe devolver:', o: ['Un único valor', 'Una lista de valores', 'Ninguna fila', 'Una tabla de dos columnas'], a: 0, e: 'Es escalar.' },
      { q: 'Una función de ventana como RANK() OVER (…):', o: ['Calcula un valor por grupo sin colapsar las filas', 'Reemplaza al WHERE', 'Solo funciona con GROUP BY', 'Crea una tabla temporal'], a: 0, e: 'A diferencia de GROUP BY.' },
    ],
    sources: [{ title: 'TP 3, ejercicios 7 y 8', ref: 'Gestión de Datos 2026', points: ['Subconsultas, EXISTS, NOT IN, correlacionadas, división simulada.'] }],
  },
  {
    id: 'insert-update-delete',
    module: 'm12',
    title: 'INSERT, UPDATE y DELETE',
    keywords: 'DML INSERT INTO VALUES columnas INSERT SELECT UPDATE SET WHERE DELETE FROM sin WHERE integridad referencial borrar autores chilenos modificar Allende Alende aumento salario stock',
    tldr: '<code>INSERT</code> agrega filas a <strong>una sola</strong> tabla (con o sin lista de columnas, o desde un SELECT). <code>UPDATE … SET … WHERE</code> modifica las filas que cumplen la condición; <code>DELETE FROM … WHERE</code> las borra. <mark>Sin WHERE, afectan a todas las filas.</mark> Todas respetan las restricciones: un DELETE que deja huérfanas a filas hijas falla si la FK es NO ACTION.',
    goals: ['Insertar filas con y sin lista de columnas, y desde un SELECT.', 'Modificar y borrar con condiciones y subconsultas.', 'Predecir el efecto de la integridad referencial sobre un DELETE.'],
    body: `
      <h2>INSERT</h2>
      ${sql(`INSERT INTO alumno VALUES (9012, NULL, 'Lemir', 'Horacio');          -- todas, en el orden de creación
INSERT INTO alumno (apellido, legajo, nombre) VALUES ('Tejerina', 3046, 'Marta');  -- otro orden; las omitidas quedan NULL
INSERT INTO empleado_backup SELECT * FROM empleado WHERE depto_id = 1;     -- desde una consulta`)}
      <h2>UPDATE y DELETE</h2>
      ${sql(`UPDATE empleado SET sueldo = sueldo * 1.1;                    -- a todos
UPDATE empleado SET sueldo = sueldo * 1.1 WHERE cargo = 'Gerente';
DELETE FROM proveedores WHERE codigopro = 4000;
DELETE FROM proveedores;                                        -- ¡todas las filas!`)}
      ${note('En las diapositivas aparece <code>SUELDO * 1,1</code>: en SQL el separador decimal es el punto, <code>1.1</code>. Con coma sería un error (o dos columnas).', 'warn')}

      <h2>La práctica de la biblioteca</h2>
      <p>Ejercicio 3: “eliminar de la tabla Autores a todos los autores de nacionalidad chilena”. Probalo tal cual: Isabel Allende tiene un libro en LIBRO_AUTOR, así que la clave foránea lo impide.</p>
      ${lab(0)}
      <p>Ejercicio 4: corregir el apellido del autor 13.</p>
      ${lab(1)}
      ${lab(2)}

      <h2>Las consignas SQL del trabajo final integrador</h2>
      <p>El TFI pide integrar los TP en una sola base y resolver consultas como estas (tomadas de un TFI de la comisión 3K2 que compartió Daniel Escalante). Resolvelas sobre la base empresa; tomá como fecha de hoy el 30/11/2025.</p>
      ${lab(3)}${lab(4)}${lab(5)}${lab(6)}`,
    labs: [
      { type: 'sql', base: 'biblioteca', title: 'Práctica 3: borrar los autores chilenos', consigna: '<p>Primero ejecutá el DELETE solo y leé el error. Después borrá antes sus filas de LIBRO_AUTOR (o explicá por qué convendría ON DELETE CASCADE).</p>',
        inicial: "DELETE FROM autores WHERE nacionalidad = 'Chileno';",
        solucion: "DELETE FROM libro_autor WHERE cod_autor IN (SELECT cod_autor FROM autores WHERE nacionalidad = 'Chileno');\nDELETE FROM autores WHERE nacionalidad = 'Chileno';",
        verificar: 'SELECT cod_autor, apellido FROM autores ORDER BY cod_autor;' },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 4: Allende por Alende', consigna: '<p>Modificá el apellido del autor de código 13: en lugar de “Allende” debe figurar “Alende”. Cuidado: hay otro Allende.</p>',
        solucion: "UPDATE autores SET apellido = 'Alende' WHERE cod_autor = 13;",
        verificar: 'SELECT cod_autor, apellido FROM autores ORDER BY cod_autor;' },
      { type: 'sql', base: 'empresa', title: 'TP 3, 4a: aumento del 15 % a IT', consigna: '<p>Aumentá un 15 % el salario de los empleados del departamento llamado “IT” (usá una subconsulta para encontrar su id).</p>',
        solucion: "UPDATE empleado SET salario = salario * 1.15\nWHERE depto_id = (SELECT id FROM departamento WHERE nombre = 'IT');",
        verificar: 'SELECT dni, salario FROM empleado ORDER BY dni;' },
      { type: 'sql', base: 'empresa', title: 'TFI 1: artículos con stock mayor a 1000', consigna: '<p>Código, descripción, stock y stock de seguridad (mínimo).</p>',
        solucion: 'SELECT codigo, descripcion, stock, stock_minimo\nFROM articulo\nWHERE stock > 1000;' },
      { type: 'sql', base: 'empresa', title: 'TFI 2: clientes y proveedores en un solo informe', consigna: '<p>Un listado con tipo (Cliente o Proveedor), CUIT, razón social y provincia. Pista: UNION, con columnas compatibles.</p>',
        solucion: "SELECT 'Cliente' AS tipo, cuit, razon_social, provincia FROM cliente\nUNION\nSELECT 'Proveedor', cuit, razon_social, provincia FROM proveedor\nORDER BY provincia, razon_social;" },
      { type: 'sql', base: 'empresa', title: 'TFI 3: más de 10 años de antigüedad y sueldo bajo', consigna: '<p>Empleados con más de 10 años de antigüedad al 30/11/2025 y salario menor a $750.000.</p>',
        solucion: "SELECT dni, apellido, fecha_ingreso, salario\nFROM empleado\nWHERE fecha_ingreso < date('2025-11-30', '-10 years')\n  AND salario < 750000;" },
      { type: 'sql', base: 'empresa', title: 'TFI 4: aumento del 35 % a esos empleados', consigna: '<p>Con la condición de la consulta anterior, aumentales el sueldo un 35 %.</p>',
        solucion: "UPDATE empleado SET salario = salario * 1.35\nWHERE fecha_ingreso < date('2025-11-30', '-10 years')\n  AND salario < 750000;", verificar: 'SELECT dni, salario FROM empleado ORDER BY dni;' },
    ],
    exercises: [
      { title: 'INSERT, UPDATE y DELETE del TP 3', official: '3.4', level: 2,
        prompt: '<p>(3c) Copiar los empleados de Ventas a una tabla de backup. (4b) Actualizar el stock después de la venta de la factura 1010. (4c) Eliminar los artículos sin ventas. (4d) ¿Qué pasa con DELETE FROM EMPLEADO sin WHERE?</p>',
        solution: { explain: sql(`CREATE TABLE empleado_backup AS SELECT * FROM empleado WHERE 0;  -- misma estructura, vacía
INSERT INTO empleado_backup
SELECT e.* FROM empleado e JOIN departamento d ON d.id = e.depto_id WHERE d.nombre = 'Ventas';

UPDATE articulo
SET stock = stock - (SELECT d.cantidad FROM detalle_fv d
                     WHERE d.factura_numero = 1010 AND d.articulo_codigo = articulo.codigo)
WHERE codigo IN (SELECT articulo_codigo FROM detalle_fv WHERE factura_numero = 1010);

DELETE FROM articulo
WHERE NOT EXISTS (SELECT 1 FROM detalle_fv d WHERE d.articulo_codigo = articulo.codigo);`) + '<p>(4c) Ojo: si el artículo figura en órdenes de compra (DETALLE_OC con NO ACTION), el DELETE falla; en la base empresa, el 202 está en la orden 502. (4d) Borra todos los empleados; con CASCADE se van sus asignaciones, con SET NULL las facturas pierden su vendedor, y si alguna FK es NO ACTION la sentencia entera se rechaza. Por eso se ejecuta dentro de una transacción y con WHERE.</p>' } },
    ],
    quiz: [
      { q: 'Un INSERT puede agregar filas en:', o: ['Una y solo una tabla', 'Todas las tablas del FROM', 'Una tabla y sus vistas a la vez', 'Varias tablas si tienen la misma clave'], a: 0, e: 'Así lo dice la diapositiva.' },
      { q: 'UPDATE empleado SET sueldo = sueldo * 1.1 (sin WHERE):', o: ['Aumenta el sueldo de todos los empleados', 'Da error por falta de WHERE', 'Aumenta solo el primero', 'No hace nada'], a: 0, e: 'La modificación afecta a toda la columna.' },
      { q: 'Borrar un autor que tiene libros en LIBRO_AUTOR con FK NO ACTION:', o: ['Falla por integridad referencial', 'Borra el autor y deja la fila huérfana', 'Borra también los libros', 'Pone NULL en LIBRO_AUTOR'], a: 0, e: 'NO ACTION rechaza la operación.' },
      { q: 'Si se omiten columnas en INSERT INTO t (a, b) VALUES (…):', o: ['Las omitidas quedan en NULL o en su DEFAULT', 'Da error siempre', 'Se copian de la fila anterior', 'Se rellenan con ceros'], a: 0, e: 'Si alguna es NOT NULL sin default, sí da error.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VII, parte II', ref: 'Gestión de Datos 2024', points: ['INSERT, UPDATE, DELETE.'] }, { title: 'Práctica de SQL, ejercicios 3 y 4', ref: 'Cátedra', points: ['Borrar chilenos y corregir Allende.'] }],
  },
);
export default L;
