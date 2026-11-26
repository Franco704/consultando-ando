/* Unidad VII (parte II): SELECT, condiciones, agregación. Diapositivas "Unidad VII - Parte II" (2024),
   práctica de SQL (biblioteca) y TP 3, ejercicio 5. */
import { note, table, lab, sql, flow } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'select-y-where',
    module: 'm11',
    title: 'SELECT, WHERE y ORDER BY',
    keywords: 'SELECT ALL DISTINCT FROM WHERE alias AS expresiones operadores comparación = <> != < > <= >= AND OR NOT BETWEEN NOT BETWEEN IN NOT IN LIKE % _ comodín IS NULL ORDER BY ASC DESC LIMIT declarativo no procedural',
    tldr: 'SQL es <strong>declarativo</strong>: decís <em>qué</em> datos querés, no cómo buscarlos. <code>SELECT</code> elige columnas o expresiones (con alias), <code>DISTINCT</code> quita repetidos, <code>FROM</code> nombra las tablas, <code>WHERE</code> filtra filas con comparaciones, <code>AND/OR/NOT</code>, <mark>BETWEEN</mark> (extremos incluidos), <mark>IN</mark>, <mark>LIKE</mark> (<code>%</code> cualquier cadena, <code>_</code> un carácter) e <code>IS NULL</code>. <code>ORDER BY</code> ordena (ASC por defecto) y <code>LIMIT</code> recorta.',
    goals: ['Escribir consultas de una tabla con columnas, alias y expresiones.', 'Filtrar con comparaciones, BETWEEN, IN, LIKE e IS NULL.', 'Ordenar por varias columnas y limitar filas.', 'Evitar el error de comparar con NULL usando =.'],
    body: `
      <h2>La forma general</h2>
      ${sql(`SELECT [ALL | DISTINCT] columna [AS alias], expresión, ...
FROM tabla [alias], ...
[WHERE condición]
[GROUP BY columnas]
[HAVING condición]
[ORDER BY columna | posición [ASC | DESC], ...]
[LIMIT n];`)}
      <p>Se puede usar como lenguaje interactivo, incrustado en un lenguaje anfitrión o, con SQL/PSM, como lenguaje completo.</p>

      <h2>Condiciones</h2>
      ${table(['Operador', 'Ejemplo', 'Equivale a'], [
        ['=, &lt;&gt; (o !=), &lt;, &gt;, &lt;=, &gt;=', "<code>cargo = 'Gerente'</code>", ''],
        ['BETWEEN a AND b', '<code>sueldo BETWEEN 20000 AND 50000</code>', '<code>sueldo &gt;= 20000 AND sueldo &lt;= 50000</code> (extremos incluidos)'],
        ['NOT BETWEEN', '<code>sueldo NOT BETWEEN 20000 AND 50000</code>', '<code>sueldo &lt; 20000 OR sueldo &gt; 50000</code>'],
        ['IN (lista)', "<code>cargo IN ('Vendedor', 'Administrativo')</code>", '<code>cargo = … OR cargo = …</code>'],
        ['NOT IN', "<code>cargo NOT IN (…)</code>", '<code>cargo &lt;&gt; … AND cargo &lt;&gt; …</code>'],
        ['LIKE', "<code>apellido LIKE 'P%'</code>, <code>nombre LIKE '_N%'</code>", '% = cero o más caracteres, _ = exactamente uno'],
        ['IS NULL, IS NOT NULL', '<code>fecha_devolucion IS NULL</code>', ''],
      ])}
      ${note('Cualquier comparación con NULL da NULL (desconocido), no verdadero: <code>WHERE fecha = NULL</code> no devuelve nunca nada. Se escribe <code>IS NULL</code>. (MySQL tiene además <code>&lt;=&gt;</code>, igualdad segura con NULL.) Y ojo: <code>x NOT IN (1, NULL)</code> tampoco devuelve nada.', 'warn')}
      ${lab(0)}
      ${lab(1)}
      ${lab(2)}

      <h2>Ordenar y limitar</h2>
      <p>ORDER BY ordena por la primera columna y, ante empate, por la segunda. ASC es el valor por defecto. LIMIT n devuelve las n primeras; en MySQL <code>LIMIT desde, cantidad</code> (por ejemplo, <code>LIMIT 2, 2</code> salta dos y trae dos); en SQL estándar, <code>FETCH FIRST n ROWS ONLY</code>; en SQL Server, <code>TOP n</code>.</p>
      ${lab(3)}
      ${note('Las fechas en el parcial suelen ir como <code>BETWEEN \'01/04/2022\' AND \'31/05/2022\'</code> (formato del motor de la cátedra). En SQLite y en el estándar el literal es <code>\'2022-04-01\'</code>. Lo que se evalúa es la lógica: escribí el formato que uses consistentemente.', 'exam')}`,
    labs: [
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.6: títulos con “Fundación”', consigna: '<p>Mostrá los libros que incluyan en su título la palabra “Fundación”.</p>', inicial: 'SELECT *\nFROM libros\nWHERE ',
        solucion: "SELECT *\nFROM libros\nWHERE titulo LIKE '%Fundación%';" },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.11: apellidos que empiezan con A', consigna: '<p>Listá los datos completos de los autores cuyo apellido empiece con “A”.</p>',
        solucion: "SELECT *\nFROM autores\nWHERE apellido LIKE 'A%';" },
      { type: 'sql', base: 'biblioteca', title: 'Socios de Tucumán o Salta fuera de la capital', consigna: '<p>Apellido, nombres y localidad de los socios de Tucumán o Salta cuya localidad no sea S.M. de Tucumán.</p>',
        solucion: "SELECT apellido, nombres, localidad\nFROM socios\nWHERE provincia IN ('Tucumán', 'Salta')\n  AND localidad <> 'S.M. de Tucumán';" },
      { type: 'sql', base: 'empresa', title: 'Empleados de Ventas ordenados por apellido', consigna: '<p>TP 3, 5.1: listá los empleados del departamento 1 (Ventas) ordenados por apellido. Mostrá apellido, nombre y salario.</p>',
        solucion: 'SELECT apellido, nombre, salario\nFROM empleado\nWHERE depto_id = 1\nORDER BY apellido;' },
    ],
    exercises: [
      { title: 'Consultas de una tabla del TP 3', official: '3.5', level: 1,
        prompt: '<p>(2) Artículos con stock menor al stock mínimo. (5) Clientes de Tucumán responsables inscriptos. (6) Facturas del último trimestre con total mayor a $100.000. (8) Empleados que ingresaron en los últimos 2 años.</p>',
        solution: { explain: sql(`SELECT * FROM articulo WHERE stock < stock_minimo;

SELECT * FROM cliente
WHERE provincia = 'Tucumán' AND condicion_iva = 'Responsable Inscripto';

-- PostgreSQL
SELECT * FROM factura_venta
WHERE fecha >= CURRENT_DATE - INTERVAL '3 months' AND total_bruto > 100000;
-- SQLite
SELECT * FROM factura_venta
WHERE fecha >= date('now', '-3 months') AND total_bruto > 100000;

SELECT * FROM empleado
WHERE fecha_ingreso >= date('now', '-2 years');`) + '<p>Fijate que la primera compara dos columnas de la misma fila: no hace falta ninguna subconsulta. Probalas en la consola, base empresa (con las fechas de los datos, cambiá “now” por \'2025-11-30\').</p>' } },
    ],
    quiz: [
      { q: '<code>sueldo BETWEEN 20000 AND 50000</code> incluye a quien gana exactamente 50000?', o: ['Sí: los dos extremos están incluidos', 'No: el extremo superior se excluye', 'Solo si se agrega INCLUSIVE', 'Depende del orden de las filas'], a: 0, e: 'Equivale a >= 20000 AND <= 50000.' },
      { q: "<code>nombre LIKE '_N%'</code> encuentra los nombres:", o: ['Con N como segunda letra', 'Que empiezan con N', 'Que terminan en N', 'Que contienen N en cualquier lugar'], a: 0, e: '_ es exactamente un carácter; % es cualquier cadena.' },
      { q: '¿Cómo se buscan los préstamos sin fecha de devolución?', o: ['WHERE fecha_devolucion IS NULL', "WHERE fecha_devolucion = NULL", "WHERE fecha_devolucion = ''", 'WHERE NOT fecha_devolucion'], a: 0, e: 'Comparar con = NULL nunca da verdadero.' },
      { q: 'El orden por defecto de ORDER BY es:', o: ['Ascendente', 'Descendente', 'El de inserción', 'Aleatorio'], a: 0, e: 'ASC.' },
      { q: 'SQL es un lenguaje declarativo porque:', o: ['Se especifica qué datos recuperar sin dar el procedimiento', 'Declara las tablas antes de usarlas', 'Solo sirve para declarar esquemas', 'Necesita declarar variables'], a: 0, e: 'El optimizador decide cómo.' },
      { q: 'DISTINCT en el SELECT:', o: ['Muestra solo las filas distintas', 'Ordena el resultado', 'Muestra solo la primera fila', 'Elimina las columnas con NULL'], a: 0, e: 'Por defecto es ALL.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VII, parte II: DML', ref: 'Gestión de Datos 2024', points: ['SELECT, DISTINCT, alias, WHERE, comparaciones, BETWEEN, IN, LIKE, ORDER BY, LIMIT.'] }],
  },
  {
    id: 'agregacion',
    module: 'm11',
    title: 'Funciones de agregado, GROUP BY y HAVING',
    keywords: 'funciones de agregado COUNT SUM AVG MAX MIN COUNT(*) COUNT(columna) COUNT(DISTINCT) GROUP BY HAVING WHERE orden de evaluación NULL promedio grupos',
    tldr: 'Las <mark>funciones de agregado</mark> (COUNT, SUM, AVG, MAX, MIN) resumen muchas filas en un valor. <code>GROUP BY</code> forma grupos con los mismos valores y calcula un agregado por grupo; <code>HAVING</code> filtra <strong>grupos</strong> (WHERE filtra <strong>filas</strong>, antes de agrupar). Regla de oro: en un SELECT con GROUP BY, toda columna que no esté dentro de un agregado tiene que estar en el GROUP BY.',
    goals: ['Usar COUNT(*), COUNT(columna), COUNT(DISTINCT), SUM, AVG, MAX y MIN.', 'Agrupar con GROUP BY por una o varias columnas.', 'Distinguir WHERE de HAVING y conocer el orden lógico de evaluación.', 'Comparar un grupo contra un promedio general con una subconsulta.'],
    body: `
      <h2>Funciones de agregado</h2>
      ${table(['Función', 'Devuelve', 'Con NULL'], [['COUNT(*)', 'Cantidad de filas.', 'Las cuenta.'], ['COUNT(columna)', 'Cantidad de valores no nulos.', 'Los ignora.'], ['COUNT(DISTINCT columna)', 'Cantidad de valores distintos.', 'Los ignora.'], ['SUM, AVG', 'Suma y promedio.', 'Los ignora (AVG no los cuenta en el divisor).'], ['MAX, MIN', 'Máximo y mínimo.', 'Los ignora.']])}
      <p>La diapositiva dice que MIN “devuelve el valor máximo”: es una errata, devuelve el mínimo.</p>

      <h2>GROUP BY y HAVING</h2>
      ${flow('<strong>FROM</strong> (y los JOIN): se arma la tabla de trabajo.', '<strong>WHERE</strong>: se descartan filas.', '<strong>GROUP BY</strong>: se forman los grupos.', '<strong>HAVING</strong>: se descartan grupos (acá ya existen los agregados).', '<strong>SELECT</strong>: se calculan las columnas y los alias.', '<strong>ORDER BY</strong> y LIMIT.')}
      <p>Por ese orden, un agregado no puede ir en WHERE (todavía no hay grupos), y un alias del SELECT no siempre se puede usar en WHERE.</p>
      ${note('Error clásico de la diapositiva: <code>SELECT idgente, nombre, fecha … GROUP BY nombre HAVING edad &gt; 18</code>. Dos problemas: idgente y fecha no están en el GROUP BY ni en un agregado (en el estándar es un error), y la condición edad &gt; 18 es sobre filas: va en WHERE. MySQL lo acepta, pero devuelve valores arbitrarios del grupo.', 'warn')}
      ${lab(0)}
      ${lab(1)}
      ${lab(2)}
      ${lab(3)}`,
    labs: [
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.3: autores por nacionalidad', consigna: '<p>Listá la nacionalidad y la cantidad de autores de cada una, ordenado en forma ascendente.</p>',
        solucion: 'SELECT nacionalidad, COUNT(*) AS cantidad\nFROM autores\nGROUP BY nacionalidad\nORDER BY nacionalidad;' },
      { type: 'sql', base: 'biblioteca', title: 'Práctica 5.4: géneros por encima del promedio', consigna: '<p>Listá los géneros y la cantidad de libros de los géneros que tienen más libros que el promedio de libros por género. (La solución del enunciado usa <code>AVG()</code> vacío y no funciona: hay que promediar los conteos con una subconsulta.)</p>',
        inicial: 'SELECT genero, COUNT(*) AS cantidad\nFROM libros\nGROUP BY genero\nHAVING COUNT(*) > (\n  \n);',
        solucion: 'SELECT genero, COUNT(*) AS cantidad\nFROM libros\nGROUP BY genero\nHAVING COUNT(*) > (SELECT AVG(c) FROM (SELECT COUNT(*) AS c FROM libros GROUP BY genero));',
        explicacion: 'Hay 13 libros en 6 géneros: el promedio es 2,17. Quedan Derecho (5) y Ciencia Ficción (3).' },
      { type: 'sql', base: 'empresa', title: 'TP 3, 5.4: salario por departamento', consigna: '<p>Calculá el salario promedio, mínimo y máximo por departamento (por depto_id), solo para los empleados que tienen departamento.</p>',
        solucion: 'SELECT depto_id, AVG(salario) AS promedio, MIN(salario) AS minimo, MAX(salario) AS maximo\nFROM empleado\nWHERE depto_id IS NOT NULL\nGROUP BY depto_id;' },
      { type: 'sql', base: 'empresa', title: 'Top de artículos más vendidos', consigna: '<p>TP 3, 5.7: código y cantidad total vendida de los 3 artículos más vendidos, de mayor a menor.</p>',
        solucion: 'SELECT articulo_codigo, SUM(cantidad) AS vendidos\nFROM detalle_fv\nGROUP BY articulo_codigo\nORDER BY vendidos DESC\nLIMIT 3;' },
    ],
    exercises: [
      { title: 'Contar empleados por departamento', official: '3.5', level: 1,
        prompt: '<p>(3) Contar empleados por departamento. ¿Qué cambia si usás COUNT(*) o COUNT(e.dni) cuando hay departamentos sin empleados?</p>',
        solution: { explain: sql(`SELECT d.nombre, COUNT(e.dni) AS empleados
FROM departamento d
LEFT JOIN empleado e ON e.depto_id = d.id
GROUP BY d.id, d.nombre;`) + '<p>Con LEFT JOIN, un departamento sin empleados aparece en una fila con e.dni NULL. COUNT(e.dni) da 0 (ignora el NULL); COUNT(*) daría 1, porque cuenta la fila. Logística tiene 0 empleados en la base empresa.</p>' } },
    ],
    quiz: [
      { q: 'La diferencia entre WHERE y HAVING es que:', o: ['WHERE filtra filas antes de agrupar y HAVING filtra grupos', 'HAVING filtra filas y WHERE filtra grupos', 'Son sinónimos', 'HAVING solo se usa con ORDER BY'], a: 0, e: 'Por el orden lógico de evaluación.' },
      { q: '¿Qué devuelve COUNT(columna) si la columna tiene 3 valores y 2 NULL?', o: ['3', '5', '2', 'NULL'], a: 0, e: 'Ignora los nulos. COUNT(*) daría 5.' },
      { q: '<code>SELECT depto_id, nombre, AVG(salario) FROM empleado GROUP BY depto_id</code> tiene un problema:', o: ['nombre no está en el GROUP BY ni en un agregado', 'AVG no puede usarse con GROUP BY', 'Falta un HAVING', 'depto_id debería ir dentro de AVG'], a: 0, e: 'Un grupo tiene muchos nombres: ¿cuál mostrar?' },
      { q: '¿Por qué <code>WHERE COUNT(*) &gt; 2</code> es un error?', o: ['Porque los agregados se calculan después del WHERE: va en HAVING', 'Porque COUNT no admite comparaciones', 'Porque falta DISTINCT', 'Porque COUNT(*) siempre es mayor que 2'], a: 0, e: 'Cuando se evalúa WHERE todavía no hay grupos.' },
      { q: 'Para quedarte con los grupos que superan el promedio general hay que:', o: ['Comparar en HAVING contra una subconsulta que calcule ese promedio', 'Escribir HAVING COUNT(*) > AVG()', 'Agregar AVG al GROUP BY', 'Ordenar por AVG y usar LIMIT'], a: 0, e: 'AVG() sin argumento no existe.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VII, parte II', ref: 'Gestión de Datos 2024', points: ['GROUP BY, funciones de agrupamiento y HAVING.'] }, { title: 'Práctica de SQL', ref: 'Cátedra Gestión de Datos', points: ['Ejercicios 5.3 y 5.4.'] }],
  },
  {
    id: 'practica-progresiva',
    module: 'm11',
    title: 'Práctica progresiva con películas',
    keywords: 'práctica SQLBolt RollingCode películas Pixar taquilla SELECT WHERE LIKE ORDER BY LIMIT DISTINCT JOIN LEFT JOIN GROUP BY AVG expresiones INSERT UPDATE DELETE ejercicios progresivos',
    tldr: 'Doce ejercicios cortos, de menor a mayor, sobre una base chica y conocida: las películas de Pixar y su taquilla. Es la progresión de <mark>SQLBolt</mark> que la presentación “Aprender SQL” tradujo al castellano, ahora con un motor real y corrección automática. Ideal para arrancar antes de la biblioteca y la empresa.',
    goals: ['Escribir consultas simples sin miedo, de una en una.', 'Combinar las dos tablas con JOIN y LEFT JOIN.', 'Agrupar, calcular expresiones y modificar datos.'],
    body: `
      <h2>La base</h2>
      <p><code>peliculas(id, titulo, director, anio, minutos)</code> y <code>taquilla(pelicula_id, puntaje, ventas_eeuu, ventas_resto)</code>, en millones de dólares. Abrí el esquema en cualquier ejercicio. Una de las películas no tiene taquilla cargada: vas a necesitar un LEFT JOIN para encontrarla.</p>
      <h2>Consultas de una tabla</h2>
      ${lab(0)}${lab(1)}${lab(2)}${lab(3)}${lab(4)}${lab(5)}
      <h2>Dos tablas</h2>
      ${lab(6)}${lab(7)}${lab(8)}
      <h2>Agrupar y calcular</h2>
      ${lab(9)}
      <h2>Modificar datos</h2>
      ${lab(10)}${lab(11)}`,
    labs: [
      { type: 'sql', base: 'peliculas', title: '1. Título y año de cada película', solucion: 'SELECT titulo, anio FROM peliculas;' },
      { type: 'sql', base: 'peliculas', title: '2. Las estrenadas entre 2000 y 2010', consigna: '<p>Título y año, extremos incluidos.</p>', solucion: 'SELECT titulo, anio FROM peliculas WHERE anio BETWEEN 2000 AND 2010;' },
      { type: 'sql', base: 'peliculas', title: '3. Las cinco primeras de Pixar', consigna: '<p>Título y año de las cinco más antiguas, en orden de estreno.</p>', solucion: 'SELECT titulo, anio FROM peliculas ORDER BY anio LIMIT 5;' },
      { type: 'sql', base: 'peliculas', title: '4. Todas las de Toy Story', solucion: "SELECT * FROM peliculas WHERE titulo LIKE 'Toy Story%';" },
      { type: 'sql', base: 'peliculas', title: '5. Los directores, sin repetir y ordenados', solucion: 'SELECT DISTINCT director FROM peliculas ORDER BY director;' },
      { type: 'sql', base: 'peliculas', title: '6. Las que no dirigió John Lasseter, de la más larga a la más corta', consigna: '<p>Título y minutos.</p>', solucion: "SELECT titulo, minutos FROM peliculas WHERE director <> 'John Lasseter' ORDER BY minutos DESC;" },
      { type: 'sql', base: 'peliculas', title: '7. Puntaje de cada película', consigna: '<p>Título y puntaje, de mayor a menor puntaje.</p>', solucion: 'SELECT p.titulo, t.puntaje FROM peliculas p JOIN taquilla t ON t.pelicula_id = p.id ORDER BY t.puntaje DESC;' },
      { type: 'sql', base: 'peliculas', title: '8. Las que vendieron más afuera que en EE. UU.', consigna: '<p>Título, ventas en EE. UU. y en el resto del mundo.</p>', solucion: 'SELECT p.titulo, t.ventas_eeuu, t.ventas_resto FROM peliculas p JOIN taquilla t ON t.pelicula_id = p.id WHERE t.ventas_resto > t.ventas_eeuu;' },
      { type: 'sql', base: 'peliculas', title: '9. La que no tiene taquilla', consigna: '<p>Título de las películas sin fila en taquilla.</p>', solucion: 'SELECT p.titulo FROM peliculas p LEFT JOIN taquilla t ON t.pelicula_id = p.id WHERE t.pelicula_id IS NULL;' },
      { type: 'sql', base: 'peliculas', title: '10. Puntaje promedio y recaudación total por director', consigna: '<p>Director, cantidad de películas, puntaje promedio y total vendido (EE. UU. + resto), ordenado por total descendente.</p>',
        solucion: 'SELECT p.director, COUNT(*) AS peliculas, AVG(t.puntaje) AS puntaje, SUM(t.ventas_eeuu + t.ventas_resto) AS total\nFROM peliculas p JOIN taquilla t ON t.pelicula_id = p.id\nGROUP BY p.director\nORDER BY total DESC;' },
      { type: 'sql', base: 'peliculas', title: '11. Corregir un dato', consigna: '<p>“Bichos” figura dirigida solo por John Lasseter, pero la codirigió Andrew Stanton. Cambiá su director por “John Lasseter y Andrew Stanton”.</p>',
        solucion: "UPDATE peliculas SET director = 'John Lasseter y Andrew Stanton' WHERE id = 2;", verificar: 'SELECT id, director FROM peliculas ORDER BY id;' },
      { type: 'sql', base: 'peliculas', title: '12. Borrar las anteriores a 2005', consigna: '<p>La tabla taquilla tiene ON DELETE CASCADE: fijate qué pasa con sus filas.</p>',
        solucion: 'DELETE FROM peliculas WHERE anio < 2005;', verificar: 'SELECT (SELECT COUNT(*) FROM peliculas) AS peliculas, (SELECT COUNT(*) FROM taquilla) AS taquilla;' },
    ],
    quiz: [
      { q: '¿Qué devuelve <code>SELECT DISTINCT director FROM peliculas</code> si John Lasseter dirigió cuatro?', o: ['Una sola fila para John Lasseter', 'Cuatro filas para John Lasseter', 'Error, porque director no es clave', 'Solo los directores con una película'], a: 0, e: 'DISTINCT elimina las filas repetidas.' },
      { q: 'Para encontrar películas sin taquilla hace falta:', o: ['LEFT JOIN y filtrar las que quedan con NULL', 'INNER JOIN', 'GROUP BY por película', 'ORDER BY puntaje'], a: 0, e: 'El INNER JOIN las descartaría.' },
      { q: '<code>ORDER BY anio LIMIT 5</code> devuelve:', o: ['Las cinco más antiguas', 'Las cinco más nuevas', 'Cinco al azar', 'Las películas del año 5'], a: 0, e: 'ASC por defecto, después LIMIT.' },
    ],
    sources: [{ title: 'Aprender SQL con SQLBolt', ref: 'Presentación de RollingCode School, compartida por Daniel Escalante', points: ['Lecciones progresivas sobre la base de películas de Pixar, traducidas al castellano.'] }],
  },
);
export default L;
