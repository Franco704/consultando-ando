/* Exámenes modelo con el formato de la cátedra (pruebas escritas individuales: teoría + práctica), armados a partir de los TP
   y las diapositivas porque no tenemos parciales reales. Cada consigna se resuelve en un ejercicio de la lección que corresponde:
   las que ya existían se etiquetan con tag(); las nuevas se agregan con add(). Si conseguís parciales reales, se cargan igual. */
import { LESSONS } from '../temario/lecciones.js';
import { table, esquema, sql } from '../temario/redaccion.js';

export const EXAMS = [
  { id: 'p1-a', unit: 'p1', short: '1P modelo A', title: 'Primer parcial, modelo A', sub: 'Unidades I a V; teoría 4 puntos, práctica 6; 2 horas', caso: 'archivos, clínica veterinaria y álgebra',
    items: [['1', '¿Qué es un archivo hash? Defina colisión y sinónimo, y explique los mecanismos de gestión de colisiones'], ['2', 'Diferencie índice denso de índice disperso. Calcule los bloques de cada uno para el archivo dado'], ['3', 'Explique la independencia física y lógica de datos y las funciones del DBA'], ['4', 'Compare RAID 0, 1, 5 y 10. ¿Cuál recomendaría para una base transaccional?'],
      ['P1', 'Organice las ciudades como archivo hash con desborde encadenado (letras MOD 5) y aplique las modificaciones'], ['P2', 'Diagrama E-R y pasaje al relacional de la clínica veterinaria'], ['P3', 'Resuelva en álgebra relacional y en SQL las consultas sobre empleados, proveedores y artículos']] },
  { id: 'rec-p1', unit: 'p1', short: 'Rec. 1P', title: 'Recuperatorio del primer parcial', sub: 'Unidades I a V; 2 horas', caso: 'árboles, biblioteca y división',
    items: [['1', 'Enuncie las reglas de un árbol B de orden m e inserte la secuencia dada en uno de orden 3'], ['2', 'Describa la arquitectura de tres niveles y compare los modelos E-R, relacional y orientado a objetos'], ['3', 'A partir de las definiciones de Martin, Connolly-Begg y Kroenke, enuncie los elementos de una base de datos'],
      ['P1', 'Construya el AVL de la secuencia dada indicando cada rotación'], ['P2', 'Pase al modelo relacional el E-R de la biblioteca, justificando la regla de cada relación'], ['P3', 'Proveedores que vendieron todos los artículos de Electricidad: álgebra y SQL']] },
  { id: 'p2-a', unit: 'p2', short: '2P modelo A', title: 'Segundo parcial, modelo A', sub: 'Unidades VI a IX; teoría 4 puntos, práctica 6; 2 horas', caso: 'ventas, biblioteca y concurrencia',
    items: [['1', 'Defina dependencia funcional completa, parcial y transitiva, y descomposición sin pérdida'], ['2', 'Explique las propiedades ACID y los estados de una transacción'], ['3', 'Escriba los GRANT y REVOKE pedidos y explique el efecto de REVOKE … CASCADE'],
      ['P1', 'Normalice la tabla VENTA hasta 3FN indicando qué viola cada forma normal'], ['P2', 'Resuelva las consultas SQL sobre la base de la biblioteca'], ['P3', 'Analice el cronograma: problema, saldo final y solución con bloqueos']] },
  { id: 'rec-p2', unit: 'p2', short: 'Rec. 2P', title: 'Recuperatorio del segundo parcial', sub: 'Unidades VI a IX; 2 horas', caso: 'pedidos, DDL y deadlock',
    items: [['1', 'Muestre tres ataques de inyección SQL y la versión segura'], ['2', 'Explique WAL y aplique REDO y UNDO al log dado'], ['3', '¿Cuándo una vista es actualizable? Cree las vistas pedidas'],
      ['P1', 'Normalice PEDIDO_PROVEEDOR hasta 3FN'], ['P2', 'Escriba el DDL con restricciones y acciones referenciales'], ['P3', 'Dibuje el grafo de espera del interbloqueo y proponga dos formas de prevenirlo']] },
  { id: 'fin-a', unit: 'fin', short: 'Final A', title: 'Examen final, modelo A', sub: 'Todas las unidades; teoría y caso integrador; 3 horas', caso: 'consultorio médico',
    items: [['1', '¿Qué estructura de índice usan los SGBD y por qué?'], ['2', 'Claves e integridad en el modelo relacional'], ['3', 'Tríada CIA, DAC, autenticación y autorización'],
      ['P1', 'Consultorio: diagrama E-R y pasaje al relacional'], ['P2', 'Consultorio: normalice la planilla de turnos'], ['P3', 'Consultorio: consultas SQL'], ['P4', 'Consultorio: transacción para reservar un turno sin sobreturnos']] },
  { id: 'fin-b', unit: 'fin', short: 'Final B', title: 'Examen final, modelo B', sub: 'Todas las unidades; 3 horas', caso: 'empresa constructora',
    items: [['1', 'Calcule accesos de un heap contra un B+ para la tabla dada'], ['2', 'Tipos de join y compatibilidad de unión'], ['3', 'Relacional contra NoSQL: ¿qué datos del sistema pondría en cada motor?'],
      ['P1', 'E-R del módulo de RRHH'], ['P2', 'Pasaje al relacional del módulo de Compras con acciones referenciales'], ['P3', 'Artículos pedidos en todas las órdenes de compra'], ['P4', 'Transacción de registro de venta con control de stock']] },
];

const leccion = (id) => { const l = LESSONS.find((x) => x.id === id); if (!l) throw new Error(`Lección inexistente: ${id}`); return l; };
// Etiqueta un ejercicio existente (por el comienzo de su título) con consignas de examen
const tag = (id, titulo, ...keys) => {
  const ex = (leccion(id).exercises || []).find((e) => e.title.startsWith(titulo));
  if (!ex) throw new Error(`Ejercicio inexistente en ${id}: ${titulo}`);
  ex.exam = [...(ex.exam || []), ...keys];
};
const add = (id, ...exs) => { const l = leccion(id); l.exercises = [...(l.exercises || []), ...exs]; };

// ---------- Etiquetas sobre ejercicios ya resueltos ----------
tag('archivos-hash', 'Archivo hash, hashing', 'p1-a#1');
tag('archivos-hash', 'Hash de ciudades', 'p1-a#P1');
tag('indices', 'Índice denso y disperso', 'p1-a#2');
tag('sgbd', 'SGBD y sus funciones', 'p1-a#3');
tag('jerarquia-y-raid', 'Jerarquía de almacenamiento', 'p1-a#4');
tag('consultas-en-algebra', 'Consultas básicas', 'p1-a#P3');
tag('arboles-b', 'Árbol B de orden 3', 'rec-p1#1');
tag('esquemas-y-modelos', 'Arquitectura de 3 niveles', 'rec-p1#2');
tag('dato-e-informacion', 'Elementos de las definiciones', 'rec-p1#3');
tag('arboles-avl', 'AVL con rotaciones', 'rec-p1#P1');
tag('pasaje-er-relacional', 'Biblioteca: del enunciado', 'rec-p1#P2');
tag('consultas-en-algebra', 'Proveedores que vendieron todos', 'rec-p1#P3');
tag('dependencias-y-anomalias', 'Conceptos de normalización', 'p2-a#1');
tag('grant-revoke', 'Control de acceso', 'p2-a#3');
tag('primera-segunda-tercera', 'Normalizar la tabla VENTA', 'p2-a#P1');
tag('problemas-de-concurrencia', 'Actualización perdida', 'p2-a#P3');
tag('inyeccion-y-auditoria', 'Tres ataques', 'rec-p2#1');
tag('recuperacion', 'Recuperación con WAL', 'rec-p2#2');
tag('alter-indices-vistas', 'Vistas e índices', 'rec-p2#3');
tag('primera-segunda-tercera', 'Normalizar PEDIDO_PROVEEDOR', 'rec-p2#P1');
tag('create-table', 'DDL de la empresa', 'rec-p2#P2');
tag('interbloqueo-y-aislamiento', 'Deadlock', 'rec-p2#P3');
tag('arboles-b', 'Estructura de índice', 'fin-a#1');
tag('conceptos-relacionales', 'Conceptos del modelo relacional', 'fin-a#2');
tag('amenazas-y-contramedidas', 'Dimensiones de la seguridad', 'fin-a#3');
tag('arboles-b', 'Cálculo de accesos', 'fin-b#1');
tag('producto-join-cociente', 'Tipos de join', 'fin-b#2');
tag('tecnica-de-modelado', 'Diagrama E-R del módulo de RRHH', 'fin-b#P1');
tag('pasaje-er-relacional', 'Pasaje del módulo de Compras', 'fin-b#P2');
tag('consultas-en-algebra', 'Artículos pedidos en todas', 'fin-b#P3');
tag('acid-y-estados', 'Transacción de venta', 'fin-b#P4');

// ---------- Casos nuevos ----------
add('pasaje-er-relacional', { title: 'Clínica veterinaria: E-R y pasaje', exam: ['p1-a#P2'], level: 3,
  prompt: '<p>Una clínica veterinaria registra a los dueños (DNI, nombre, teléfonos) y sus mascotas (cada mascota tiene un número que se repite entre dueños: la mascota 1 de cada dueño, la 2…; nombre, especie, fecha de nacimiento y edad). Los veterinarios (matrícula, nombre, especialidad) atienden consultas: en cada consulta un veterinario atiende a una mascota en una fecha, con un diagnóstico, y puede indicar varios medicamentos con su dosis. Un veterinario puede supervisar a otros. (a) Diagrama E-R. (b) Modelo relacional.</p>',
  solution: { explain: `<p><strong>(a)</strong> DUEÑO(<u>dni</u>, nombre, teléfonos [multivaluado]). MASCOTA débil (<u>nro_mascota</u> parcial, nombre, especie, fecha_nac, edad [derivado]) identificada por DUEÑO (1:N, total del lado de la mascota). VETERINARIO(<u>matrícula</u>, nombre, especialidad) con relación reflexiva 1:N <em>supervisa</em> (roles supervisor y supervisado). CONSULTA como entidad (<u>nro_consulta</u>, fecha, diagnóstico): VETERINARIO 1:N CONSULTA y MASCOTA 1:N CONSULTA. CONSULTA N:M MEDICAMENTO(<u>código</u>, nombre) con atributo dosis.</p>
    <p><strong>(b)</strong></p>${esquema('DUENIO(_dni, nombre)', 'TELEFONO_DUENIO(_dni→DUENIO, _telefono)', 'MASCOTA(_dni→DUENIO, _nro_mascota, nombre, especie, fecha_nac)', 'VETERINARIO(_matricula, nombre, especialidad, matricula_supervisor→VETERINARIO)', 'CONSULTA(_nro_consulta, fecha, diagnostico, matricula→VETERINARIO, dni, nro_mascota)', 'MEDICAMENTO(_codigo, nombre)', 'INDICACION(_nro_consulta→CONSULTA, _codigo→MEDICAMENTO, dosis)')}
    <p>En CONSULTA, (dni, nro_mascota) es una clave foránea compuesta hacia MASCOTA. La edad no se guarda: se calcula desde fecha_nac. Reglas aplicadas: multivaluado → tabla; débil → clave compuesta con la del dueño; reflexiva 1:N → FK a la misma tabla; N:M con atributo → tabla INDICACION.</p>` } });

add('acid-y-estados', { title: 'Propiedades ACID y estados de una transacción', exam: ['p2-a#2'], level: 1,
  prompt: '<p>Explique las propiedades ACID con un ejemplo de cada una y describa los estados de una transacción.</p>',
  solution: { explain: '<p><strong>Atomicidad</strong>: la transferencia descuenta y acredita, o no hace nada (si se cae entre los dos UPDATE, el UNDO deshace el descuento). <strong>Consistencia</strong>: la suma de los saldos no cambia; ninguna restricción queda violada. <strong>Aislamiento</strong>: un reporte concurrente no ve la cuenta descontada sin la otra acreditada. <strong>Durabilidad</strong>: confirmada la transferencia, una caída no la borra (el log está en disco). Estados: BEGIN TRANSACTION → READ/WRITE → END TRANSACTION → COMMIT (confirmada) o ROLLBACK (cancelada).</p>' } });

add('joins', { title: 'Consultas de parcial sobre la biblioteca', exam: ['p2-a#P2'], level: 2,
  prompt: '<p>Sobre la base de la biblioteca: (a) títulos de los libros de Asimov con su cantidad de ejemplares disponibles para préstamo; (b) socios que se llevaron más de un libro, con la cantidad; (c) libros que nunca se prestaron; (d) para cada editorial, la cantidad de libros y el promedio de páginas, solo las que tienen más de un libro, ordenado por cantidad descendente.</p>',
  solution: { explain: sql(`-- (a)
SELECT l.titulo, COUNT(e.cod_ejemplar) AS disponibles
FROM libros l
JOIN libro_autor la ON la.cod_libro = l.cod_libro
JOIN autores a ON a.cod_autor = la.cod_autor
LEFT JOIN ejemplares e ON e.cod_libro = l.cod_libro AND e.disponible = 'Si'
WHERE a.apellido = 'Asimov'
GROUP BY l.cod_libro, l.titulo;

-- (b)
SELECT s.apellido, s.nombres, COUNT(*) AS prestamos
FROM socios s JOIN prestamos p ON p.cod_socio = s.cod_socio
GROUP BY s.cod_socio, s.apellido, s.nombres
HAVING COUNT(*) > 1;

-- (c)
SELECT l.titulo FROM libros l
WHERE NOT EXISTS (SELECT * FROM ejemplares e JOIN prestamos p ON p.cod_ejemplar = e.cod_ejemplar
                  WHERE e.cod_libro = l.cod_libro);

-- (d)
SELECT ed.nombre, COUNT(*) AS libros, AVG(l.cant_paginas) AS paginas_promedio
FROM editoriales ed JOIN libros l ON l.cod_editorial = ed.cod_editorial
GROUP BY ed.cod_editorial, ed.nombre
HAVING COUNT(*) > 1
ORDER BY libros DESC;`) + '<p>En (a), la condición disponible = \'Si\' va en el ON del LEFT JOIN: si fuera en el WHERE, Segunda Fundación (sin ejemplares disponibles) desaparecería en lugar de mostrar 0. Probalas en la consola.</p>' } });

const consultorio = '<p><strong>Caso del final.</strong> Un consultorio con varios médicos (matrícula, nombre, especialidad) atiende pacientes (DNI, nombre, obra social, teléfono). Cada obra social tiene un código y un nombre. Los médicos tienen horarios por día de la semana. Un turno es de un paciente con un médico en una fecha y hora; puede quedar reservado, atendido o cancelado. En la atención se registran diagnóstico y prácticas realizadas (código, descripción, arancel).</p>';
add('tecnica-de-modelado', { title: 'Final: el consultorio (E-R y pasaje)', exam: ['fin-a#P1'], level: 3, prompt: `${consultorio}<p>Haga el diagrama E-R y páselo al modelo relacional.</p>`,
  solution: { explain: `<p>Entidades: MEDICO, PACIENTE, OBRA_SOCIAL, PRACTICA y TURNO (conviene entidad: tiene estado y se relaciona con prácticas). HORARIO débil de MEDICO (día de la semana, hora desde, hora hasta). Relaciones: OBRA_SOCIAL 1:N PACIENTE (parcial: puede no tener obra social); MEDICO 1:N TURNO; PACIENTE 1:N TURNO; TURNO N:M PRACTICA (en la atención).</p>
    ${esquema('OBRA_SOCIAL(_cod_os, nombre)', 'PACIENTE(_dni, nombre, telefono, cod_os→OBRA_SOCIAL)', 'MEDICO(_matricula, nombre, especialidad)', 'HORARIO(_matricula→MEDICO, _dia_semana, _hora_desde, hora_hasta)', 'TURNO(_nro_turno, fecha, hora, estado, diagnostico, matricula→MEDICO, dni→PACIENTE)', 'PRACTICA(_cod_practica, descripcion, arancel)', 'PRACTICA_TURNO(_nro_turno→TURNO, _cod_practica→PRACTICA, arancel_cobrado)')}
    <p>Restricciones que el diagrama no expresa: UNIQUE (matricula, fecha, hora) en TURNO (un médico no tiene dos turnos a la misma hora) y CHECK de estado en (reservado, atendido, cancelado). El arancel cobrado se guarda en el detalle porque el arancel de la práctica cambia con el tiempo.</p>` } });
add('primera-segunda-tercera', { title: 'Final: normalizar la planilla de turnos', exam: ['fin-a#P2'], level: 3,
  prompt: `${consultorio}<p>La secretaria lleva una planilla TURNOS(nro_turno, fecha, hora, matricula, nombre_medico, especialidad, dni, nombre_paciente, cod_os, nombre_os, cod_practica, desc_practica, arancel). Identifique las dependencias y normalice hasta FNBC.</p>`,
  solution: { explain: `<p>Dependencias: nro_turno → fecha, hora, matricula, dni; matricula → nombre_medico, especialidad; dni → nombre_paciente, cod_os; cod_os → nombre_os; cod_practica → desc_practica, arancel; (matricula, fecha, hora) → nro_turno. Una fila por práctica: clave (nro_turno, cod_practica).</p>
    <p>1FN: valores atómicos, sí. 2FN: lo que depende de nro_turno solo y de cod_practica solo es parcial → TURNO y PRACTICA aparte. 3FN: en TURNO, matricula → médico y dni → paciente → obra social son transitivas → MEDICO, PACIENTE, OBRA_SOCIAL. FNBC: en TURNO, (matricula, fecha, hora) también es clave candidata, así que su dependencia no viola nada.</p>
    ${esquema('MEDICO(_matricula, nombre, especialidad)', 'OBRA_SOCIAL(_cod_os, nombre)', 'PACIENTE(_dni, nombre, cod_os→OBRA_SOCIAL)', 'PRACTICA(_cod_practica, descripcion, arancel)', 'TURNO(_nro_turno, fecha, hora, matricula→MEDICO, dni→PACIENTE)', 'PRACTICA_TURNO(_nro_turno→TURNO, _cod_practica→PRACTICA)')}
    <p>Se llega al mismo esquema que por el E-R: es la prueba de que el diseño es coherente.</p>` } });
add('subconsultas', { title: 'Final: consultas del consultorio', exam: ['fin-a#P3'], level: 3,
  prompt: `${consultorio}<p>Con el esquema normalizado: (a) cantidad de turnos atendidos por médico en octubre de 2025, incluidos los que no atendieron ninguno; (b) pacientes que se atendieron con todos los médicos de Clínica Médica; (c) la práctica más facturada (suma de aranceles); (d) médicos que tienen turnos reservados un día de la semana en que no tienen horario.</p>`,
  solution: { explain: sql(`-- (a)
SELECT m.nombre, COUNT(t.nro_turno) AS atendidos
FROM medico m
LEFT JOIN turno t ON t.matricula = m.matricula AND t.estado = 'atendido'
                 AND t.fecha BETWEEN '2025-10-01' AND '2025-10-31'
GROUP BY m.matricula, m.nombre;

-- (b) división
SELECT p.dni, p.nombre FROM paciente p
WHERE NOT EXISTS (
  SELECT * FROM medico m WHERE m.especialidad = 'Clínica Médica'
    AND NOT EXISTS (SELECT * FROM turno t WHERE t.dni = p.dni
                    AND t.matricula = m.matricula AND t.estado = 'atendido'));

-- (c)
SELECT pr.descripcion, SUM(pr.arancel) AS facturado
FROM practica_turno pt JOIN practica pr ON pr.cod_practica = pt.cod_practica
GROUP BY pr.cod_practica, pr.descripcion
ORDER BY facturado DESC
LIMIT 1;

-- (d) (strftime('%w') da el día de la semana en SQLite: 0 = domingo)
SELECT DISTINCT t.matricula FROM turno t
WHERE t.estado = 'reservado'
  AND NOT EXISTS (SELECT * FROM horario h WHERE h.matricula = t.matricula
                  AND h.dia_semana = CAST(strftime('%w', t.fecha) AS INTEGER));`) + '<p>En (c), con LIMIT 1 un empate deja afuera a una de las prácticas: para mostrarlas todas, comparar con HAVING SUM(…) = (SELECT MAX(…) …).</p>' } });
add('acid-y-estados', { title: 'Final: reservar un turno sin sobreturnos', exam: ['fin-a#P4'], level: 3,
  prompt: `${consultorio}<p>Dos secretarias pueden reservar el mismo horario a la vez. Escriba la transacción de reserva y explique cómo evita que el médico quede con dos turnos a la misma hora.</p>`,
  solution: { explain: sql(`BEGIN;
-- 1. ¿El médico atiende ese día y a esa hora?
SELECT 1 FROM horario
WHERE matricula = 1234 AND dia_semana = 3 AND '10:30' >= hora_desde AND '10:30' < hora_hasta;
-- 2. Reservar: la restricción UNIQUE (matricula, fecha, hora) hace el control atómico
INSERT INTO turno (nro_turno, fecha, hora, estado, matricula, dni)
VALUES (5001, '2025-11-26', '10:30', 'reservado', 1234, 30111222);
COMMIT;      -- si el INSERT viola el UNIQUE, la aplicación hace ROLLBACK y avisa`) + '<p>Si las dos secretarias primero consultan si el horario está libre y después insertan, las dos ven “libre” y las dos insertan (es una actualización perdida). La restricción UNIQUE la resuelve el SGBD con un bloqueo sobre el índice: la segunda inserción espera a que la primera confirme y después falla. Otra opción es SERIALIZABLE con reintento. La regla de negocio va en la base, no solo en la aplicación.</p>' } });
add('cap-y-poliglota', { title: 'Final: relacional o NoSQL', exam: ['fin-b#3'], level: 2,
  prompt: '<p>Para la empresa constructora, ¿qué datos pondría en un SGBD relacional y cuáles en uno NoSQL? Compare ambos modelos y justifique.</p>',
  solution: { explain: `${table(['Datos', 'Motor', 'Justificación'], [['Clientes, facturas, pagos, órdenes de compra, stock', 'Relacional', 'Dinero e inventario: ACID, integridad referencial, consultas con joins.'], ['Catálogo de artículos con fichas técnicas distintas por rubro', 'Documental', 'Atributos variables por categoría.'], ['Sesiones y carrito de la tienda online', 'Clave-valor', 'Acceso por clave, alto volumen, expiración.'], ['Telemetría de los camiones de reparto', 'Columnas anchas o series temporales', 'Escritura masiva y consultas por rango de tiempo.']])}<p>Comparación: modelo fijo contra flexible, ACID contra BASE, escala vertical contra horizontal, diseño normalizado contra orientado al uso. Lo transaccional no se negocia: va al relacional.</p>` } });
