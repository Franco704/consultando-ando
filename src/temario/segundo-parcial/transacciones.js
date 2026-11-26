/* Unidad IX: procesamiento de transacciones y concurrencia. Diapositivas "Transacciones y concurrencia" (2025) y TP 4, parte 2. */
import { note, def, table, lab, sql, flow } from '../redaccion.js';

const PERDIDA = {
  nombre: 'Actualización perdida', t: ['T1 (deposita 500)', 'T2 (extrae 200)'], inicio: 'Base: X = 1000', mal: true,
  filas: [
    [0, 'READ(X)', 'Base: X = 1000. T1 tiene 1000.', 'T1 lee el saldo.'],
    [1, 'READ(X)', 'Base: X = 1000. T1 tiene 1000; T2 tiene 1000.', 'T2 lee el mismo valor: ninguna ve a la otra.'],
    [0, 'X = X + 500', 'Base: X = 1000. T1 tiene 1500 (en memoria); T2 tiene 1000.', 'T1 calcula en su memoria.'],
    [1, 'X = X − 200', 'Base: X = 1000. T1 tiene 1500; T2 tiene 800.', 'T2 calcula sobre el valor viejo.'],
    [0, 'WRITE(X)', 'Base: X = 1500.', 'T1 escribe 1500.'],
    [1, 'WRITE(X)', 'Base: X = 800.', 'T2 escribe 800 y pisa lo que escribió T1.'],
    [0, 'COMMIT', null, ''], [1, 'COMMIT', 'Base: X = 800.', 'Las dos confirmaron.'],
  ],
  final: 'Saldo final 800, cuando debería ser 1000 + 500 − 200 = 1300. Se perdió la actualización de T1.',
};
const CON_BLOQUEO = {
  nombre: 'Con bloqueo exclusivo', t: ['T1 (deposita 500)', 'T2 (extrae 200)'], inicio: 'Base: X = 1000. Sin bloqueos.',
  filas: [
    [0, 'BLOQ.X(X)', 'Base: X = 1000. T1 tiene el bloqueo exclusivo de X.', 'T1 bloquea X antes de leerlo.'],
    [0, 'READ(X)', null, 'T1 lee 1000.'],
    [1, 'BLOQ.X(X)', 'Base: X = 1000. T1 tiene X; T2 espera.', 'T2 pide el bloqueo y queda en espera (WAIT).'],
    [0, 'X = X + 500', null, ''], [0, 'WRITE(X)', 'Base: X = 1500. T2 sigue esperando.', ''],
    [0, 'COMMIT', 'Base: X = 1500. Se libera el bloqueo; T2 lo obtiene.', 'Al confirmar, T1 libera X.'],
    [1, 'READ(X)', null, 'T2 lee 1500: ahora ve el cambio de T1.'],
    [1, 'X = X − 200', null, ''], [1, 'WRITE(X)', 'Base: X = 1300.', ''], [1, 'COMMIT', 'Base: X = 1300. Sin bloqueos.', ''],
  ],
  final: 'Saldo final 1300: correcto. El bloqueo serializó las dos transacciones.',
};
const SUCIA = {
  nombre: 'Actualización temporal (lectura sucia)', t: ['T1', 'T2'], inicio: 'Base: X = 1000', mal: true,
  filas: [
    [0, 'READ(X)', null, ''], [0, 'X = X + 500', null, ''],
    [0, 'WRITE(X)', 'Base: X = 1500 (sin confirmar).', 'T1 escribe pero todavía no confirmó.'],
    [1, 'READ(X)', 'Base: X = 1500. T2 tiene 1500.', 'T2 lee un valor no confirmado: lectura sucia.'],
    [1, 'X = X − 200', null, ''],
    [0, 'ROLLBACK', 'Base: X = 1000.', 'T1 falla y se deshace: el 1500 nunca existió.'],
    [1, 'WRITE(X)', 'Base: X = 1300.', 'T2 escribe 1500 − 200.'], [1, 'COMMIT', 'Base: X = 1300.', ''],
  ],
  final: 'Quedó 1300, pero como T1 se canceló debería quedar 1000 − 200 = 800. T2 trabajó con un dato que nunca se confirmó.',
};
const SUMA = {
  nombre: 'Suma incorrecta', t: ['T1 (suma A + B + C)', 'T2 (pasa 10 de C a A)'], inicio: 'Base: A = 40, B = 50, C = 30. Total real: 120.', mal: true,
  filas: [
    [0, 'READ(A)', null, ''], [1, 'READ(C)', null, ''], [0, 'S = A', 'S = 40.', ''], [1, 'C = C − 10', null, ''],
    [0, 'READ(B)', null, ''], [1, 'WRITE(C)', 'Base: A = 40, B = 50, C = 20. S = 40.', 'C ya bajó, pero A todavía no subió.'],
    [0, 'S = S + B', 'S = 90.', ''], [1, 'READ(A)', null, ''], [0, 'READ(C)', 'S = 90; T1 leyó C = 20.', 'T1 lee la C nueva.'],
    [1, 'A = A + 10', null, ''], [0, 'S = S + C', 'S = 110.', ''], [1, 'WRITE(A)', 'Base: A = 50, B = 50, C = 20. S = 110.', 'T1 ya había leído la A vieja.'], [0, 'WRITE(S)', 'S = 110 guardado.', ''],
  ],
  final: 'T1 informa 110, pero el total siempre fue 120: leyó A antes de la transferencia y C después.',
};
const DEADLOCK = {
  nombre: 'Interbloqueo', t: ['T1 (de cuenta 1 a 2)', 'T2 (de cuenta 2 a 1)'], inicio: 'Sin bloqueos.', mal: true,
  filas: [
    [0, 'UPDATE cuenta 1', 'T1 tiene X(1).', 'T1 bloquea la cuenta 1.'],
    [1, 'UPDATE cuenta 2', 'T1 tiene X(1); T2 tiene X(2).', 'T2 bloquea la cuenta 2.'],
    [0, 'UPDATE cuenta 2: WAIT', 'T1 espera a T2.', 'T1 necesita la 2, que tiene T2.'],
    [1, 'UPDATE cuenta 1: WAIT', 'T1 espera a T2 y T2 espera a T1: ciclo.', 'T2 necesita la 1, que tiene T1. Ninguna puede seguir.'],
    [1, 'ROLLBACK (víctima)', 'T1 tiene X(1) y X(2).', 'El SGBD detecta el ciclo en el grafo de espera y elige a T2 como víctima.'],
    [0, 'COMMIT', 'Sin bloqueos.', 'T1 termina; T2 debe reintentarse.'],
  ],
  final: 'Grafo de espera: T1 → T2 → T1. Se previene pidiendo los recursos siempre en el mismo orden (primero la cuenta de número menor).',
};

const L = [];
L.push(
  {
    id: 'acid-y-estados',
    module: 'm14',
    title: 'Transacciones, ACID y estados',
    keywords: 'transacción unidad lógica de procesamiento atomicidad consistencia aislamiento durabilidad ACID BEGIN TRANSACTION READ WRITE END COMMIT ROLLBACK SAVEPOINT estados transferencia implícita',
    tldr: 'Una <mark>transacción</mark> es una unidad lógica de procesamiento con una o más operaciones: transferir $1000 son dos UPDATE que tienen que ocurrir juntos. Sus propiedades <strong>ACID</strong>: <strong>Atomicidad</strong> (todo o nada), <strong>Consistencia</strong> (de un estado consistente a otro), <strong>aIslamiento</strong> (no interfiere con otras) y <strong>Durabilidad</strong> (lo confirmado no se pierde). Termina con <code>COMMIT</code> (confirma) o <code>ROLLBACK</code> (deshace).',
    goals: ['Definir transacción con un ejemplo.', 'Explicar cada propiedad ACID y qué mecanismo la garantiza.', 'Recorrer los estados de una transacción.', 'Usar COMMIT, ROLLBACK y SAVEPOINT.'],
    body: `
      <h2>Qué es</h2>
      ${def('Transacción', 'Unidad lógica de procesamiento en una base de datos, que puede incluir una o más operaciones.', 'Diapositivas de la cátedra.')}
      ${sql(`-- Transferir $1000 de la cuenta 123 a la 546: o las dos, o ninguna
UPDATE cuenta SET saldo = saldo - 1000 WHERE nro_cta = 123;
UPDATE cuenta SET saldo = saldo + 1000 WHERE nro_cta = 546;`)}

      <h2>ACID</h2>
      ${table(['Propiedad', 'Significado', 'Ejemplo', 'Quién la garantiza'], [
        ['<strong>Atomicidad</strong>', 'Se ejecuta en su totalidad o falla: no hay transacciones a medias.', 'Si se corta la luz después del primer UPDATE, la plata no desaparece.', 'Recuperación (UNDO con el log).'],
        ['<strong>Consistencia</strong>', 'Pasa de un estado consistente a otro.', 'La suma de los saldos es la misma antes y después.', 'Restricciones de integridad y el programador.'],
        ['<strong>Aislamiento</strong>', 'Su ejecución no interfiere con la de otras.', 'Otra transacción no ve la cuenta descontada y la otra sin acreditar.', 'Control de concurrencia (bloqueos, MVCC).'],
        ['<strong>Durabilidad</strong>', 'Los cambios de una transacción confirmada persisten.', 'Después del COMMIT, aunque se caiga el servidor, la transferencia está.', 'El log escrito en disco (WAL).'],
      ])}

      <h2>Estados</h2>
      ${flow('<strong>BEGIN TRANSACTION</strong>: marca el inicio.', '<strong>READ / WRITE</strong>: las operaciones de lectura y escritura.', '<strong>END TRANSACTION</strong>: terminaron las operaciones (todavía no está confirmada).', '<strong>COMMIT</strong>: finalizó con éxito; los cambios se hacen permanentes. O bien <strong>ROLLBACK</strong>: no finalizó bien; los cambios se cancelan.')}
      <p>En el SQL estándar el comienzo es <strong>implícito</strong> (empieza con la primera sentencia), pero el final hay que hacerlo explícito con COMMIT o ROLLBACK. Los motores ofrecen <code>BEGIN</code> o <code>START TRANSACTION</code>, y además <code>SAVEPOINT nombre</code> y <code>ROLLBACK TO nombre</code> para deshacer solo una parte.</p>
      ${lab(0)}`,
    labs: [
      { type: 'sql', base: 'empresa', title: 'ROLLBACK y SAVEPOINT en SQLite', consigna: '<p>Ejecutá: el aumento se deshace con ROLLBACK. Después cambiá el ROLLBACK por COMMIT y compará. Probá también el bloque del SAVEPOINT (descomentalo).</p>',
        inicial: `BEGIN;
UPDATE empleado SET salario = salario * 2 WHERE depto_id = 2;
SELECT apellido, salario FROM empleado WHERE depto_id = 2;
ROLLBACK;
SELECT apellido, salario FROM empleado WHERE depto_id = 2;

-- BEGIN;
-- UPDATE articulo SET stock = stock - 5 WHERE codigo = 101;
-- SAVEPOINT antes_del_tercero;
-- UPDATE articulo SET stock = stock - 999 WHERE codigo = 102;
-- ROLLBACK TO antes_del_tercero;
-- COMMIT;
-- SELECT codigo, stock FROM articulo WHERE codigo IN (101, 102);` },
    ],
    exercises: [
      { title: 'Transacción de venta con ROLLBACK', official: '4.7', level: 2,
        prompt: '<p>(a) Transferencia: descontar $5000 de la cuenta A y sumarlos a B, con ROLLBACK si A no tiene saldo. (b) Registro de venta: factura + detalles + actualización de stock, con ROLLBACK de todo si algún artículo queda sin stock.</p>',
        solution: { explain: sql(`-- (a) PostgreSQL (PL/pgSQL)
DO $$
BEGIN
  UPDATE cuenta SET saldo = saldo - 5000 WHERE id = 'A' AND saldo >= 5000;
  IF NOT FOUND THEN RAISE EXCEPTION 'Saldo insuficiente en A'; END IF;  -- aborta: ROLLBACK
  UPDATE cuenta SET saldo = saldo + 5000 WHERE id = 'B';
END $$;          -- un bloque DO es una transacción: o todo o nada

-- (b) la condición de stock como restricción hace todo más simple
ALTER TABLE articulo ADD CONSTRAINT ck_stock CHECK (stock >= 0);
BEGIN;
INSERT INTO factura_venta (numero, fecha, cliente_cuit, forma_pago, sucursal, total_neto, iva, total_bruto)
VALUES (1011, CURRENT_DATE, '30-71234567-8', 'Efectivo', 'Centro', 0, 0, 0);
INSERT INTO detalle_fv VALUES (1011, 101, 5, 12500, 62500);
UPDATE articulo SET stock = stock - 5 WHERE codigo = 101;   -- si queda negativo, el CHECK falla
INSERT INTO detalle_fv VALUES (1011, 102, 3, 5200, 15600);
UPDATE articulo SET stock = stock - 3 WHERE codigo = 102;
COMMIT;          -- si cualquier sentencia falló, la aplicación ejecuta ROLLBACK`) + '<p>Comparado con la solución del TP (T-SQL con @variables y THROW): el UPDATE condicional (<code>AND saldo &gt;= 5000</code>) evita leer y después escribir, que es justo lo que abre la puerta a la actualización perdida.</p>' } },
    ],
    quiz: [
      { q: 'La atomicidad garantiza que:', o: ['La transacción se ejecuta completa o no se ejecuta', 'La transacción no interfiere con otras', 'Los cambios confirmados persisten', 'Se respetan las restricciones de integridad'], a: 0, e: 'Todo o nada.' },
      { q: '¿Qué propiedad asegura que un COMMIT sobrevive a una caída del servidor?', o: ['Durabilidad', 'Atomicidad', 'Aislamiento', 'Consistencia'], a: 0, e: 'Gracias al log escrito en disco.' },
      { q: 'END TRANSACTION significa que:', o: ['Terminaron las operaciones, pero todavía no se confirmó', 'La transacción quedó confirmada', 'La transacción se canceló', 'Se liberaron todos los bloqueos'], a: 0, e: 'Después viene COMMIT o ROLLBACK.' },
      { q: 'En SQL estándar, el comienzo de una transacción es:', o: ['Implícito, y el final explícito con COMMIT o ROLLBACK', 'Explícito, y el final implícito', 'Siempre con BEGIN TRANSACTION', 'Automático después de cada SELECT'], a: 0, e: 'Así lo plantean las diapositivas.' },
      { q: 'ROLLBACK TO un SAVEPOINT:', o: ['Deshace solo lo hecho después del savepoint', 'Deshace toda la transacción', 'Confirma hasta el savepoint', 'Libera todos los bloqueos y termina'], a: 0, e: 'La transacción sigue abierta.' },
    ],
    sources: [{ title: 'Diapositivas “Transacciones y concurrencia”', ref: 'Gestión de Datos 2025', points: ['Definición, ejemplo de transferencia, ACID, estados y transacciones en SQL.'] }],
  },
  {
    id: 'problemas-de-concurrencia',
    module: 'm14',
    title: 'Problemas de concurrencia y bloqueos',
    keywords: 'concurrencia actualización perdida lost update actualización temporal lectura sucia dirty read suma incorrecta lectura no repetible fantasma bloqueo exclusivo X compartido S matriz de compatibilidad WAIT granularidad',
    tldr: 'Sin control, las transacciones concurrentes producen: <mark>actualización perdida</mark> (dos leen el mismo valor y la segunda pisa a la primera), <mark>actualización temporal o lectura sucia</mark> (se lee un dato no confirmado que después se deshace), <mark>suma incorrecta</mark> (un resumen lee unos valores antes y otros después de otra transacción), además de la lectura no repetible y los fantasmas. La solución clásica es el <strong>bloqueo</strong>: <strong>compartido (S)</strong> para leer y <strong>exclusivo (X)</strong> para escribir.',
    goals: ['Reconocer los problemas de concurrencia en un cronograma.', 'Explicar los bloqueos S y X y su matriz de compatibilidad.', 'Resolver la actualización perdida con bloqueos.'],
    body: `
      <h2>Los problemas, paso a paso</h2>
      <p>Cada fila del cronograma es un instante de tiempo. Recorré los escenarios de la cátedra:</p>
      ${lab(0)}
      ${table(['Problema', 'Qué pasa', 'Nombre en inglés'], [
        ['Actualización perdida', 'T2 escribe sobre un valor que leyó antes de que T1 escribiera: el cambio de T1 desaparece.', 'Lost update'],
        ['Actualización temporal', 'T2 lee un valor escrito por T1 que todavía no confirmó, y T1 después hace ROLLBACK.', 'Dirty read'],
        ['Suma incorrecta', 'Una transacción que resume datos lee algunos antes y otros después de que otra los modifique.', 'Inconsistent analysis'],
        ['Lectura no repetible', 'T1 lee la misma fila dos veces y obtiene valores distintos porque T2 la modificó y confirmó en el medio.', 'Non-repeatable read'],
        ['Fantasma', 'T1 repite una consulta con WHERE y aparecen filas nuevas que T2 insertó.', 'Phantom read'],
      ])}

      <h2>Bloqueos</h2>
      <p>Cuando una transacción accede a un objeto, adquiere un <strong>bloqueo</strong> para asegurarse de que no cambie mientras lo usa; el efecto es inhibir a las demás sobre ese objeto.</p>
      ${table(['', 'Bloqueo compartido (S)', 'Bloqueo exclusivo (X)'], [['Para', 'Leer.', 'Leer y actualizar.'], ['Otras transacciones', 'Pueden obtener otros S; se rechaza cualquier X.', 'Se rechaza cualquier pedido, S o X.']])}
      ${table(['Pedido \\ Tenido', 'S', 'X', 'Ninguno'], [['S', '<strong>Sí</strong>', 'No (espera)', 'Sí'], ['X', 'No (espera)', 'No (espera)', 'Sí']])}
      <p>La <strong>granularidad</strong> es el tamaño de lo que se bloquea: la base, una tabla, una página o una fila. A menor granularidad, más concurrencia y más costo de administración.</p>
      ${note('En el parcial suelen dar un cronograma y preguntar: ¿qué problema se produce?, ¿cuál es el valor final y cuál debería ser?, ¿cómo se resuelve con bloqueos? Mostrá la tabla de tiempos con BLOQ.X y WAIT, como en la diapositiva.', 'exam')}`,
    labs: [
      { type: 'cronograma', title: 'Cronogramas de la cátedra', escenarios: [PERDIDA, CON_BLOQUEO, SUCIA, SUMA] },
    ],
    exercises: [
      { title: 'Actualización perdida', official: '4.8', level: 2,
        prompt: '<p>T1 lee el saldo de A (1000), espera y escribe 1000 + 500. T2 lee A (1000), espera y escribe 1000 − 200. (a) ¿Qué problema ocurre? (b) ¿Cuál es el saldo final? (c) Resuélvalo con bloqueo exclusivo. (d) ¿Qué hace MVCC?</p>',
        solution: { explain: '<p>(a) <strong>Actualización perdida</strong>: las dos leen 1000 sin coordinarse. (b) Queda 800 (si T2 escribe última; 1500 si escribe T1), cuando debería ser 1300. (c) Cada una pide BLOQ.X(A) antes de leer: T2 espera hasta el COMMIT de T1, lee 1500 y escribe 1300. En SQL, <code>SELECT … FOR UPDATE</code> o directamente <code>UPDATE cuenta SET saldo = saldo + 500</code>, que lee y escribe con el bloqueo tomado. (d) Con MVCC cada transacción lee una versión (snapshot); en SERIALIZABLE (o REPEATABLE READ en PostgreSQL), el motor detecta que T2 quiere modificar una fila que cambió después de su snapshot y la aborta para que reintente; en READ COMMITTED, un <code>UPDATE … SET saldo = saldo − 200</code> relee la versión confirmada y da 1300.</p>' } },
    ],
    quiz: [
      { q: 'T2 lee un valor que T1 escribió pero no confirmó, y después T1 hace ROLLBACK. Es:', o: ['Una actualización temporal (lectura sucia)', 'Una actualización perdida', 'Una suma incorrecta', 'Un interbloqueo'], a: 0, e: 'T2 trabajó con un dato que nunca existió.' },
      { q: 'Si T1 tiene un bloqueo compartido sobre X, T2:', o: ['Puede obtener otro compartido, pero no uno exclusivo', 'Puede obtener uno exclusivo', 'No puede obtener ningún bloqueo', 'Puede escribir X sin bloquearlo'], a: 0, e: 'Varias pueden leer a la vez.' },
      { q: 'En la suma incorrecta de la diapositiva (A = 40, B = 50, C = 30, se pasan 10 de C a A), T1 informa:', o: ['110', '120', '130', '100'], a: 0, e: 'Leyó A antes de que subiera y C después de que bajara.' },
      { q: 'La transacción que tiene un bloqueo exclusivo:', o: ['Es la única que puede leer y actualizar el objeto', 'Solo puede leerlo', 'Comparte la escritura con las de bloqueo S', 'Lo libera después de cada lectura'], a: 0, e: 'Se rechaza cualquier otro pedido.' },
      { q: 'Lectura no repetible es:', o: ['Leer dos veces la misma fila y obtener valores distintos por un cambio confirmado de otra transacción', 'Leer un valor no confirmado', 'Que aparezcan filas nuevas en una consulta repetida', 'Que una lectura bloquee a otra'], a: 0, e: 'La tercera es el fantasma.' },
    ],
    sources: [{ title: 'Diapositivas “Transacciones y concurrencia”', ref: 'Gestión de Datos 2025', points: ['Pérdida de actualización, actualización temporal, suma incorrecta; bloqueo X y S; uso del bloqueo.'] }],
  },
  {
    id: 'interbloqueo-y-aislamiento',
    module: 'm14',
    title: '2PL, interbloqueo, aislamiento y MVCC',
    keywords: 'bloqueo en dos fases 2PL crecimiento decrecimiento estricto serializable interbloqueo bloqueo mortal deadlock grafo de espera ciclo víctima prevención orden timeout niveles de aislamiento READ UNCOMMITTED READ COMMITTED REPEATABLE READ SERIALIZABLE MVCC multiversión snapshot PostgreSQL MySQL',
    tldr: 'El <mark>bloqueo en dos fases</mark> (2PL) exige que cada transacción primero adquiera bloqueos (crecimiento) y después solo los libere (decrecimiento): garantiza ejecuciones <strong>serializables</strong>. El precio es el <mark>interbloqueo</mark> (bloqueo mortal): un ciclo de transacciones que se esperan entre sí; el SGBD lo detecta en el <strong>grafo de espera</strong> y aborta una víctima. Los <strong>niveles de aislamiento</strong> eligen cuántos problemas tolerar a cambio de concurrencia, y <strong>MVCC</strong> permite que lectores y escritores no se bloqueen.',
    goals: ['Enunciar el protocolo 2PL y qué garantiza.', 'Reconocer un interbloqueo y dibujar su grafo de espera.', 'Comparar estrategias de detección y prevención.', 'Completar la tabla de niveles de aislamiento y explicar MVCC.'],
    body: `
      <h2>Bloqueo en dos fases</h2>
      ${flow('<strong>Fase de crecimiento</strong>: la transacción adquiere bloqueos y no libera ninguno.', '<strong>Fase de decrecimiento</strong>: libera bloqueos y ya no puede adquirir ninguno.')}
      <p>Si todas las transacciones lo cumplen, cualquier ejecución concurrente es equivalente a alguna ejecución en serie: es <strong>serializable</strong>. En la práctica se usa el <strong>2PL estricto</strong>: los bloqueos exclusivos se liberan recién en el COMMIT o el ROLLBACK, lo que además evita las lecturas sucias.</p>

      <h2>Interbloqueo</h2>
      ${def('Interbloqueo o bloqueo mortal', 'Cuando cada transacción de un conjunto de dos o más está esperando a algún elemento bloqueado por otra transacción del conjunto.', 'Diapositivas de la cátedra.')}
      ${lab(0)}
      ${table(['Estrategia', 'Cómo'], [['Detección', 'El SGBD revisa periódicamente el grafo de espera (Ti → Tj si Ti espera un recurso de Tj); si hay un ciclo, elige una víctima (la más nueva o la que menos trabajo hizo) y le hace ROLLBACK.'], ['Prevención por orden', 'Todas las transacciones piden los recursos en el mismo orden (por ejemplo, la cuenta de menor número primero): no puede haber ciclo.'], ['Timeout', 'Si una transacción espera más de cierto tiempo, se aborta. En PostgreSQL: <code>SET lock_timeout = \'5s\'</code>.'], ['Pedir todo al inicio', 'La transacción bloquea todo lo que va a necesitar antes de empezar.']])}

      <h2>Niveles de aislamiento</h2>
      ${table(['Nivel', 'Lectura sucia', 'No repetible', 'Fantasma'], [['READ UNCOMMITTED', 'Sí', 'Sí', 'Sí'], ['READ COMMITTED', 'No', 'Sí', 'Sí'], ['REPEATABLE READ', 'No', 'No', 'Sí'], ['SERIALIZABLE', 'No', 'No', 'No']])}
      ${sql('SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;')}
      <p>Por defecto: PostgreSQL usa READ COMMITTED y MySQL (InnoDB), REPEATABLE READ. A mayor aislamiento, menos anomalías y menos concurrencia. Para una transferencia bancaria conviene SERIALIZABLE (y reintentar si el motor aborta), o READ COMMITTED con UPDATE relativos y bloqueos explícitos.</p>

      <h2>MVCC</h2>
      <p><strong>Control de concurrencia multiversión</strong>: en vez de bloquear a los lectores, el SGBD guarda varias versiones de cada fila. Cada transacción lee una <strong>instantánea</strong> (snapshot) consistente del momento en que empezó (o de cada sentencia, en READ COMMITTED). Los lectores nunca esperan a los escritores ni al revés; dos escritores sobre la misma fila sí se esperan, y en SERIALIZABLE el motor aborta a una si detecta un conflicto. Lo usan PostgreSQL, Oracle e InnoDB. Ojo: MVCC sin validación no evita por sí solo la actualización perdida.</p>`,
    labs: [
      { type: 'cronograma', title: 'Un interbloqueo', escenarios: [DEADLOCK] },
    ],
    exercises: [
      { title: 'Deadlock: detección y prevención', official: '4.9', level: 2,
        prompt: '<p>T1: UPDATE cuenta 1 y luego cuenta 2. T2: UPDATE cuenta 2 y luego cuenta 1. (a) Grafo de espera. (b) ¿Cómo lo detecta el SGBD? (c) Dos estrategias de prevención. (d) Configuración de timeout en PostgreSQL.</p>',
        solution: { explain: '<p>(a) T1 tiene X(1) y espera X(2), que tiene T2; T2 tiene X(2) y espera X(1): T1 → T2 → T1, ciclo. (b) Busca ciclos en el grafo de espera periódicamente (o cuando una espera supera <code>deadlock_timeout</code>, 1 s en PostgreSQL), elige una víctima y la aborta con un error de deadlock; la aplicación debe reintentar. (c) Ordenar los recursos (actualizar siempre primero la cuenta de menor número) y limitar la espera con timeout; también pedir todos los bloqueos al inicio. (d) <code>SET lock_timeout = \'5s\'; SET statement_timeout = \'30s\';</code> o en postgresql.conf.</p>' } },
      { title: 'Niveles de aislamiento', official: '4.10', level: 1,
        prompt: '<p>Complete la tabla de anomalías por nivel. ¿Cuál es el nivel por defecto en PostgreSQL y en MySQL? ¿Qué nivel usaría para la transferencia bancaria?</p>',
        solution: { explain: '<p>Ver la tabla de la lección. PostgreSQL: READ COMMITTED; MySQL InnoDB: REPEATABLE READ. Para la transferencia: SERIALIZABLE, que garantiza que el resultado sea como si se ejecutara sola, con lógica de reintento ante abortos; es más lento, pero en dinero la corrección manda.</p>' } },
    ],
    quiz: [
      { q: 'En el 2PL, una transacción en fase de decrecimiento:', o: ['Ya no puede adquirir bloqueos', 'Puede adquirir y liberar bloqueos', 'Solo puede adquirir bloqueos compartidos', 'Libera todo y vuelve a empezar'], a: 0, e: 'Primero crece, después decrece.' },
      { q: 'El 2PL garantiza:', o: ['Que las ejecuciones concurrentes sean serializables', 'Que no haya interbloqueos', 'Que no haya transacciones abortadas', 'Que las lecturas nunca esperen'], a: 0, e: 'Los interbloqueos siguen siendo posibles.' },
      { q: '¿Qué nivel de aislamiento evita la lectura sucia pero no la no repetible?', o: ['READ COMMITTED', 'READ UNCOMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], a: 0, e: 'REPEATABLE READ evita también la no repetible.' },
      { q: 'Ante un ciclo en el grafo de espera, el SGBD:', o: ['Elige una víctima y le hace ROLLBACK', 'Espera indefinidamente', 'Confirma las dos transacciones', 'Reinicia el servidor'], a: 0, e: 'Así se rompe el ciclo.' },
      { q: 'Con MVCC, un lector:', o: ['Lee una versión consistente sin esperar a los escritores', 'Bloquea la fila en modo exclusivo', 'Espera a que terminen todos los escritores', 'Lee siempre el último valor, confirmado o no'], a: 0, e: 'Lectores y escritores no se bloquean.' },
      { q: 'Pedir los recursos siempre en el mismo orden es una estrategia de:', o: ['Prevención del interbloqueo', 'Detección del interbloqueo', 'Recuperación', 'Aislamiento'], a: 0, e: 'Sin orden circular no hay ciclos.' },
    ],
    sources: [{ title: 'TP 4, ejercicios 6, 9 y 10', ref: 'Gestión de Datos 2026', points: ['2PL, MVCC, deadlock y niveles de aislamiento.'] }],
  },
  {
    id: 'recuperacion',
    module: 'm14',
    title: 'Recuperación: log, WAL, REDO y UNDO',
    keywords: 'recuperación falla log registro bitácora write-ahead logging WAL REDO UNDO rehacer deshacer checkpoint punto de control copia de seguridad respaldo durabilidad atomicidad',
    tldr: 'El <mark>log</mark> (registro) guarda cada cambio con el valor anterior y el nuevo. Con <strong>WAL</strong> (Write-Ahead Logging), el registro llega al disco <strong>antes</strong> que el dato. Después de una caída: se <strong>rehacen (REDO)</strong> las transacciones que tienen COMMIT en el log y se <strong>deshacen (UNDO)</strong> las que no. Así se garantizan la durabilidad y la atomicidad.',
    goals: ['Explicar el log y la regla WAL.', 'Aplicar REDO y UNDO a un log después de una falla.', 'Describir los puntos de control y las copias de seguridad.'],
    body: `
      <h2>El log y la regla WAL</h2>
      <p>Cada entrada del log dice: transacción, operación, objeto, valor anterior, valor nuevo. Por ejemplo, <code>[T1, UPDATE, CUENTA, A, 1000, 900]</code>. La regla WAL: <strong>antes</strong> de escribir un dato modificado en disco, se escribe en disco su entrada del log; y una transacción no se considera confirmada hasta que su <code>COMMIT</code> está en el log en disco. El log es secuencial: escribirlo es mucho más rápido que escribir páginas dispersas.</p>
      <h2>REDO y UNDO</h2>
      ${table(['Situación en el log', 'Acción', 'Por qué'], [['La transacción tiene COMMIT', '<strong>REDO</strong>: reaplicar los valores nuevos.', 'Puede que sus cambios estuvieran solo en memoria: durabilidad.'], ['La transacción no tiene COMMIT', '<strong>UNDO</strong>: restaurar los valores anteriores, de atrás hacia adelante.', 'Puede que algún cambio haya llegado a disco: atomicidad.']])}
      <p>Un <strong>punto de control</strong> (checkpoint) fuerza al disco todas las páginas modificadas y lo anota en el log: la recuperación solo necesita revisar desde ahí. Para fallas del disco hacen falta las <strong>copias de seguridad</strong> (más el log desde la copia) y RAID.</p>
      ${lab(0)}`,
    labs: [
      { type: 'classify', title: 'El log del TP 4 después de la falla', intro: '[T1, BEGIN] [T1, UPDATE, A, 1000, 900] [T2, BEGIN] [T1, UPDATE, B, 500, 600] [T2, UPDATE, C, 300, 100] [T1, COMMIT] — FALLA —. Decidí qué hacer con cada cambio.', keepOrder: true, buckets: ['REDO', 'UNDO'], items: [
        { t: 'A: 1000 → 900 (T1)', b: 0, why: 'T1 tiene COMMIT: A queda en 900.' },
        { t: 'B: 500 → 600 (T1)', b: 0, why: 'B queda en 600.' },
        { t: 'C: 300 → 100 (T2)', b: 1, why: 'T2 no confirmó: C vuelve a 300.' },
      ] },
    ],
    exercises: [
      { title: 'Recuperación con WAL', official: '4.11', level: 2,
        prompt: '<p>(a) Explique WAL. (b) Con el log del laboratorio, indique el estado de cada transacción, las acciones de recuperación y los valores finales.</p>',
        solution: { explain: '<p>(a) Se registra cada cambio en el log, y el log se fuerza a disco antes que los datos y antes de informar el COMMIT; ante una falla, el log permite rehacer lo confirmado y deshacer lo no confirmado. (b) T1 confirmada → REDO: A = 900, B = 600. T2 sin COMMIT → UNDO: C = 300. Final: <strong>A = 900, B = 600, C = 300</strong>.</p>' } },
    ],
    quiz: [
      { q: 'La regla WAL exige que:', o: ['La entrada del log llegue al disco antes que el dato modificado', 'Los datos lleguen al disco antes que el log', 'El log se escriba solo al hacer checkpoint', 'Cada transacción tenga su propio archivo de log'], a: 0, e: 'Write-Ahead: el registro va adelante.' },
      { q: 'Después de una caída, una transacción sin COMMIT en el log:', o: ['Se deshace (UNDO)', 'Se rehace (REDO)', 'Se confirma automáticamente', 'Se ignora'], a: 0, e: 'Para preservar la atomicidad.' },
      { q: 'Un checkpoint sirve para:', o: ['Acotar la parte del log que hay que revisar al recuperar', 'Confirmar todas las transacciones abiertas', 'Liberar los bloqueos', 'Borrar el log'], a: 0, e: 'Todo lo anterior ya está en disco.' },
    ],
    sources: [{ title: 'TP 4, ejercicio 11', ref: 'Gestión de Datos 2026', points: ['Write-Ahead Logging y análisis REDO/UNDO.'] }],
  },
);
export default L;
