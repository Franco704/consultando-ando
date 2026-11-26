/* Unidad IV: implementación del modelo relacional y transformación E-R → relacional.
   Diapositivas "Transformación Modelo ER a REL" (2025), restricciones de una relación (Unidad VI, parte I) y TP 1, parte 2. */
import { note, def, table, lab, esquema, fig } from '../redaccion.js';
import { er } from '../../diagramas/er.js';

// Entidad débil: CUENTA – TRANSACCION (ejemplo de las diapositivas), con el pasaje
const debil = er.svg(600, 230, `
  ${er.ent(100, 90, 'CUENTA', { s: 1 })}${er.atr(40, 25, 'nro_cuenta', { clave: true, s: 1 })}${er.ln([[60, 38], [85, 70]], { s: 1 })}${er.atr(150, 22, 'saldo', { s: 1 })}${er.ln([[140, 35], [115, 70]], { s: 1 })}
  ${er.rel(300, 90, 'tiene', { debil: true, s: 2 })}${er.ln([[155, 90], [240, 90]], { s: 2 })}${er.ln([[360, 90], [445, 90]], { total: true, s: 2 })}${er.card(190, 82, '1', { s: 2 })}${er.card(410, 82, 'N', { s: 2 })}
  ${er.ent(500, 90, 'TRANSACCION', { debil: true, s: 2, w: 120 })}${er.atr(470, 185, 'nro_transacción', { clave: true, s: 3 })}${er.ln([[480, 171], [490, 110]], { s: 3 })}${er.atr(570, 175, 'monto', { s: 3 })}${er.ln([[560, 161], [530, 110]], { s: 3 })}
  <g data-s="4"><text x="300" y="160" class="er-t er-card">la clave de CUENTA viaja a TRANSACCION</text></g>`,
  'Entidad débil TRANSACCION identificada por la relación tiene con CUENTA');

const L = [];
L.push(
  {
    id: 'conceptos-relacionales',
    module: 'm6',
    title: 'Relaciones, claves e integridad',
    keywords: 'modelo relacional Codd relación tabla tupla fila atributo columna dominio grado cardinalidad superclave clave candidata primaria alternativa foránea ajena integridad de entidad referencial NULL restricciones tabla relación',
    tldr: 'En el <mark>modelo relacional</mark> (Codd, 1970) todo es una <strong>relación</strong>: una tabla de <strong>tuplas</strong> (filas) y <strong>atributos</strong> (columnas) con valores de un <strong>dominio</strong>. Su <strong>grado</strong> es la cantidad de atributos y su <strong>cardinalidad</strong>, la de tuplas. Las claves van de la <strong>superclave</strong> (identifica) a la <strong>candidata</strong> (superclave mínima) y la <strong>primaria</strong> (la elegida). La <strong>foránea</strong> referencia la primaria de otra tabla. Dos reglas: la PK nunca es NULL (<strong>integridad de entidad</strong>) y toda FK apunta a algo que existe o es NULL (<strong>integridad referencial</strong>).',
    goals: ['Definir relación, tupla, atributo, dominio, grado y cardinalidad.', 'Enumerar las restricciones para que una tabla sea una relación.', 'Distinguir superclave, clave candidata, primaria, alternativa y foránea.', 'Enunciar las reglas de integridad de entidad y referencial.'],
    body: `
      <h2>Vocabulario</h2>
      ${table(['Término formal', 'Término de tabla', 'Significado'], [
        ['Relación', 'Tabla', 'Estructura bidimensional de filas y columnas.'],
        ['Tupla', 'Fila', 'Un conjunto de valores que representa una ocurrencia.'],
        ['Atributo', 'Columna', 'Nombre de una propiedad.'],
        ['Dominio', 'Tipo', 'Conjunto de valores permitidos para un atributo.'],
        ['Grado', 'Cantidad de columnas', 'Número de atributos.'],
        ['Cardinalidad', 'Cantidad de filas', 'Número de tuplas (cambia con el tiempo).'],
      ])}

      <h2>Cuándo una tabla es una relación</h2>
      <ol>
        <li>Cada celda tiene un <strong>único valor</strong>: no hay grupos repetidos ni listas.</li>
        <li>Una celda puede admitir NULL o no; las claves no lo admiten.</li>
        <li>Todas las entradas de una columna son del mismo tipo.</li>
        <li>Cada columna tiene un nombre único y su orden no importa.</li>
        <li>No hay dos filas idénticas y el orden de las filas no importa.</li>
      </ol>
      ${note('La regla 1 es la primera forma normal. La 5 dice que una relación es un <strong>conjunto</strong> de tuplas: por eso siempre existe al menos una superclave (todos los atributos juntos).', 'tip')}

      <h2>Las claves</h2>
      ${table(['Clave', 'Definición', 'Ejemplo en EMPLEADO(legajo, dni, email, nombre)'], [
        ['Superclave', 'Atributo o conjunto que identifica unívocamente cada tupla.', '{legajo}, {legajo, nombre}, {dni, email}…'],
        ['Clave candidata', 'Superclave <strong>minimal</strong>: ningún subconjunto propio es superclave.', '{legajo}, {dni}, {email}'],
        ['Clave primaria (PK)', 'La candidata elegida para identificar las tuplas.', 'legajo'],
        ['Clave alternativa', 'Las candidatas que no se eligieron (en SQL, UNIQUE).', 'dni, email'],
        ['Clave foránea (FK)', 'Atributos que referencian la PK de otra tabla (o de la misma).', 'depto_id → DEPARTAMENTO'],
      ])}

      <h2>Reglas de integridad</h2>
      ${def('Integridad de entidad', 'La clave primaria no puede ser NULL (ni ninguna de sus partes, si es compuesta).')}
      ${def('Integridad referencial', 'Todo valor de una clave foránea debe existir como clave primaria en la tabla referenciada, o ser NULL.')}
      <p>Probalo: la base de la biblioteca tiene las claves foráneas activadas. Intentá cargar un ejemplar de un libro que no existe.</p>
      ${lab(0)}
      <p>Notación de la cátedra para los esquemas (clave primaria subrayada, foránea con flecha):</p>
      ${esquema('LIBROS(_cod_libro, titulo, cant_paginas, fecha_edicion, cod_editorial→EDITORIALES, genero)', 'EJEMPLARES(_cod_ejemplar, cod_libro→LIBROS, disponible, cant_dias)')}`,
    labs: [
      { type: 'sql', base: 'biblioteca', title: 'La integridad referencial en acción',
        consigna: '<p>Ejecutá el INSERT tal como está: el libro 999 no existe. Después cambiá 999 por 110 (Fundamentos de Bases de Datos) y volvé a ejecutar.</p>',
        inicial: "INSERT INTO ejemplares (cod_ejemplar, cod_libro, disponible, cant_dias)\nVALUES (500, 999, 'Si', 7);\n\nSELECT * FROM ejemplares WHERE cod_ejemplar = 500;" },
    ],
    exercises: [
      { title: 'Conceptos del modelo relacional', official: '1.7', level: 1,
        prompt: '<p>Defina relación, tupla, atributo, dominio, grado y cardinalidad; superclave, clave candidata, clave primaria y clave foránea; restricción de integridad de entidad y referencial.</p>',
        solution: { explain: '<p>Ver las tablas de la lección. Remarcá en la respuesta: la candidata es una superclave <em>minimal</em>; la primaria es la candidata <em>elegida</em>; la integridad de entidad prohíbe NULL en la PK y la referencial exige que cada FK exista en la tabla referenciada o sea NULL.</p>' } },
    ],
    quiz: [
      { q: 'El grado de una relación es:', o: ['Su cantidad de atributos', 'Su cantidad de tuplas', 'La cantidad de claves candidatas', 'La cantidad de claves foráneas'], a: 0, e: 'La cantidad de tuplas es la cardinalidad.' },
      { q: 'Una clave candidata es:', o: ['Una superclave minimal', 'Cualquier conjunto de atributos que identifique las tuplas', 'La clave elegida por el diseñador', 'Una clave que referencia a otra tabla'], a: 0, e: 'Ningún subconjunto propio suyo es superclave.' },
      { q: 'La integridad referencial exige que:', o: ['Toda clave foránea exista como clave primaria en la tabla referenciada o sea NULL', 'La clave primaria nunca sea NULL', 'No haya dos tuplas idénticas en la relación', 'Cada celda tenga un único valor'], a: 0, e: 'La segunda opción es la integridad de entidad.' },
      { q: '¿Cuál NO es una restricción para que una tabla sea una relación?', o: ['Las filas deben estar ordenadas por la clave primaria', 'Cada celda debe tener un único valor', 'No puede haber dos filas idénticas', 'Cada columna debe tener un nombre único'], a: 0, e: 'El orden de las filas no tiene importancia.' },
      { q: 'En EMPLEADO(legajo, dni, nombre), si se elige legajo como PK, dni es:', o: ['Una clave alternativa', 'Una clave foránea', 'Una superclave no mínima', 'Un atributo no clave cualquiera'], a: 0, e: 'Es candidata no elegida: en SQL se declara UNIQUE.' },
    ],
    sources: [{ title: 'TP 1, ejercicio 7', ref: 'Gestión de Datos 2026', points: ['Conceptos fundamentales, claves y restricciones de integridad.'] },
      { title: 'Diapositivas Unidad VI, parte I', ref: 'Gestión de Datos 2024', points: ['Restricciones para que una tabla sea una relación.'] }],
  },
  {
    id: 'pasaje-er-relacional',
    module: 'm6',
    title: 'Del E-R al modelo relacional',
    keywords: 'transformación pasaje E-R relacional Chen Codd entidad fuerte débil atributo compuesto multivaluado relación 1:1 1:N padre hijo N:M tabla intermedia puente reflexiva ternaria clave foránea propagación',
    tldr: 'Las reglas de pasaje: cada <strong>entidad fuerte</strong> es una tabla con su clave; los atributos <strong>compuestos</strong> se abren en sus componentes; cada <strong>multivaluado</strong> es una tabla nueva (clave + valor); la <strong>débil</strong> lleva la clave de la fuerte en su clave. En una <strong>1:N</strong>, la clave del lado 1 viaja como foránea al lado N; en una <strong>1:1</strong>, a cualquiera de los dos; una <strong>N:M</strong> se vuelve una <mark>tabla nueva</mark> con las dos claves como clave compuesta. Las <strong>reflexivas</strong> se tratan como binarias entre una entidad y sí misma.',
    goals: ['Transformar entidades fuertes, débiles y sus atributos especiales.', 'Aplicar las reglas para relaciones 1:1, 1:N, N:M, reflexivas y ternarias.', 'Escribir el esquema resultante en la notación de la cátedra.', 'Decidir dónde conviene la clave foránea en una 1:1.'],
    body: `
      <h2>1. Entidades</h2>
      ${table(['Caso', 'Regla', 'Ejemplo de las diapositivas'], [
        ['Entidad fuerte', 'Una tabla con los mismos atributos; su identificador es la clave primaria.', 'DEPARTAMENTO(<span class="pk">código</span>, nombre, localización)'],
        ['Atributo compuesto', 'Se reemplaza por sus componentes; el compuesto desaparece.', 'DEPARTAMENTO(<span class="pk">código</span>, nombre, calle, número, localidad)'],
        ['Atributo multivaluado', 'Tabla nueva con la clave de la entidad y el atributo, ambos en la clave primaria.', 'DEPARTAMENTO(<span class="pk">código</span>, nombre); TELEFONO(<span class="pk">código, teléfono</span>)'],
        ['Entidad débil', 'Tabla cuya clave es su identificador parcial más la clave de la fuerte (que además es foránea). La relación débil no genera tabla.', 'CUENTA(<span class="pk">nro_cuenta</span>, tipo, saldo); TRANSACCION(<span class="pk">nro_cuenta, nro_transacción</span>, monto, fecha)'],
      ])}
      ${lab(0)}

      <h2>2. Relaciones 1:1</h2>
      <p>Cada entidad es una tabla con su clave, y en <strong>una</strong> de ellas se agrega la clave de la otra como foránea. En teoría es indistinto; en la práctica conviene ponerla del lado con <strong>participación total</strong> (así la foránea nunca queda en NULL) o del lado que más se consulta junto con la otra.</p>
      ${esquema('EQUIPO(_código, nombre, año_fundación)', 'PRESIDENTE(_dni, nombre, código_equipo→EQUIPO)')}
      <p>o bien</p>
      ${esquema('EQUIPO(_código, nombre, año_fundación, dni_presidente→PRESIDENTE)', 'PRESIDENTE(_dni, nombre)')}
      ${note('La diapositiva pregunta “desde un punto de vista práctico, ¿cuál es más conveniente?”. Respuesta defendible: si puede haber equipos sin presidente cargado (o presidentes que dejan el cargo y se guardan), la foránea va del lado que siempre tiene pareja para evitar NULL; y se agrega UNIQUE a la foránea para que siga siendo 1:1 y no se vuelva 1:N.', 'exam')}

      <h2>3. Relaciones 1:N (padre e hijo)</h2>
      <p>La clave del <strong>padre</strong> (lado 1) pasa como foránea a la tabla del <strong>hijo</strong> (lado N). Si la relación tiene atributos, van a la tabla hija.</p>
      ${esquema('DEPARTAMENTO(_código, nombre, localización)', 'EMPLEADO(_dni, nombre, salario, código_departamento→DEPARTAMENTO)')}

      <h2>4. Relaciones N:M</h2>
      <p>Cada entidad es una tabla, y se crea una <strong>tabla nueva</strong> para la relación con sus atributos; su clave es la composición de las claves de las entidades.</p>
      ${esquema('CLIENTE(_dni, nombre, apellidos)', 'PRODUCTO(_código, descripción)', 'COMPRAS(_dni_cliente→CLIENTE, _código_producto→PRODUCTO, fecha_compra)')}
      ${note('Si el mismo cliente puede comprar el mismo producto en fechas distintas, la clave (dni, código) no alcanza: hay que agregar fecha_compra a la clave o usar un número de compra. Revisar siempre si la clave compuesta identifica de verdad.', 'warn')}

      <h2>5. Relaciones reflexivas</h2>
      <p>Se tratan como una binaria entre la entidad y sí misma. ALUMNO es delegado de muchos ALUMNOS (1:N):</p>
      ${esquema('ALUMNO(_número_legajo, nombre, número_legajo_delegado→ALUMNO)')}
      <p>Si fuera N:M (por ejemplo, una materia es correlativa de muchas y tiene muchas correlativas), se crea la tabla CORRELATIVA(<span class="pk">materia, materia_correlativa</span>).</p>

      <h2>6. Relaciones ternarias</h2>
      <p>Como una N:M: una tabla con las claves de las tres entidades. La clave primaria depende de las cardinalidades; si es N:M:P, son las tres.</p>
      ${esquema('SUMINISTRO(_cuit→PROVEEDOR, _cod_articulo→ARTICULO, _id_deposito→DEPOSITO, cantidad)')}

      <h2>La biblioteca, completa</h2>
      ${esquema('EDITORIALES(_cod_editorial, nombre, localidad, pais, direccion, cod_postal, telefono)', 'LIBROS(_cod_libro, titulo, cant_paginas, fecha_edicion, cod_editorial→EDITORIALES, genero)', 'AUTORES(_cod_autor, apellido, nombres, nacionalidad)', 'LIBRO_AUTOR(_cod_libro→LIBROS, _cod_autor→AUTORES)', 'SOCIOS(_cod_socio, apellido, nombres, dni, domicilio, localidad, cod_postal, provincia)', 'EJEMPLARES(_cod_ejemplar, cod_libro→LIBROS, disponible, cant_dias)', 'PRESTAMOS(_cod_ejemplar→EJEMPLARES, _cod_socio→SOCIOS, _fecha_prestamo, fecha_devolucion)')}
      <p>Fijate que en PRESTAMOS la fecha de préstamo entra en la clave: el mismo socio puede llevarse el mismo ejemplar dos veces. Es la base que tenés cargada en la <a href="#/consola/biblioteca">consola</a>.</p>
      ${lab(1)}`,
    labs: [
      { type: 'steps', title: 'Entidad débil: de CUENTA y TRANSACCION a tablas', fig: debil, steps: [
        { k: 'Entidad fuerte', t: 'CUENTA tiene identificador propio: será CUENTA(nro_cuenta, tipo, saldo).' },
        { k: 'Débil', t: 'TRANSACCION (rectángulo doble) depende de CUENTA a través de una relación identificadora (rombo doble). Su nro_transacción solo es único dentro de cada cuenta.' },
        { k: 'Identificador parcial', t: 'nro_transacción no alcanza para identificar: la transacción 1 existe en todas las cuentas.' },
        { k: 'Pasaje', t: 'TRANSACCION(nro_cuenta, nro_transacción, monto, fecha): la clave de la fuerte entra en la clave de la débil y además es foránea. La relación débil no genera tabla.' },
      ] },
      { type: 'classify', title: '¿Qué genera cada caso en el pasaje?', buckets: ['Tabla nueva', 'Clave foránea en una tabla existente', 'Columnas en la misma tabla'], items: [
        { t: 'Relación N:M entre ALUMNO y MATERIA, con nota.', b: 0 },
        { t: 'Relación 1:N entre CARRERA y ALUMNO.', b: 1 },
        { t: 'Atributo compuesto domicilio (calle, número, ciudad).', b: 2 },
        { t: 'Atributo multivaluado teléfonos.', b: 0 },
        { t: 'Relación 1:1 entre EMPLEADO y AUTO asignado.', b: 1 },
        { t: 'Relación ternaria entre PROFESOR, MATERIA y AULA.', b: 0 },
        { t: 'Relación reflexiva 1:N “es jefe de” sobre EMPLEADO.', b: 1 },
      ] },
    ],
    exercises: [
      { title: 'Pasaje del módulo de Compras al relacional', official: '1.8', level: 3,
        prompt: '<p>Transforme el E-R del módulo COMPRAS al modelo relacional, especificando tablas, PK, FK y restricciones referenciales (ON DELETE), y verifique si cumple 3FN.</p>',
        solution: { explain: `${esquema('SECTOR(_id_sector, nombre)', 'EMPLEADO(_legajo, nombre, id_sector→SECTOR)', 'RUBRO(_id_rubro, nombre, descripcion)', 'PROVEEDOR(_cuit, razon_social, ciudad, provincia, ranking, id_rubro→RUBRO)', 'TELEFONO_PROVEEDOR(_cuit→PROVEEDOR, _telefono)', 'ARTICULO(_id_articulo, descripcion, precio_unitario, id_rubro→RUBRO)', 'DEPOSITO(_id_deposito, ubicacion)', 'PEDIDO_COMPRA(_nro_pedido, fecha, legajo→EMPLEADO)', 'DETALLE_PEDIDO(_nro_pedido→PEDIDO_COMPRA, _id_articulo→ARTICULO, cantidad)', 'COTIZACION(_nro_cotizacion, fecha, nro_pedido→PEDIDO_COMPRA, cuit→PROVEEDOR)', 'ORDEN_COMPRA(_nro_orden, fecha, condicion_pago, lugar_entrega, cuit→PROVEEDOR, nro_cotizacion→COTIZACION)', 'DETALLE_OC(_nro_orden→ORDEN_COMPRA, _id_articulo→ARTICULO, cantidad, precio_unitario)', 'RECEPCION(_nro_orden→ORDEN_COMPRA, _nro_recepcion, fecha, control_calidad, id_deposito→DEPOSITO)', 'FACTURA_COMPRA(_nro_factura, fecha, monto_total, nro_orden→ORDEN_COMPRA)', 'PAGO(_nro_factura→FACTURA_COMPRA, _nro_pago, fecha, monto, forma_pago)')}
          <p>ON DELETE: CASCADE en las débiles y detalles (DETALLE_OC, RECEPCION, PAGO, TELEFONO_PROVEEDOR: no tienen sentido sin su padre); RESTRICT (NO ACTION) en las demás (no se borra un proveedor con órdenes ni un artículo con movimientos). 3FN: cada atributo no clave depende de toda la clave y solo de ella; ojo con no repetir la razón social del proveedor en la orden ni el nombre del rubro en el artículo.</p>` } },
      { title: 'Biblioteca: del enunciado al esquema', level: 2,
        prompt: '<p>Con el E-R de la biblioteca (EDITORIAL publica LIBRO, AUTOR escribe LIBRO, LIBRO tiene EJEMPLAR, SOCIO presta EJEMPLAR con fechas), escriba el esquema relacional indicando qué regla aplicó a cada relación.</p>',
        solution: { explain: '<p>publica (1:N): cod_editorial pasa a LIBROS. escribe (N:M): tabla LIBRO_AUTOR(cod_libro, cod_autor). tiene (1:N): cod_libro pasa a EJEMPLARES. presta (N:M con atributos): tabla PRESTAMOS(cod_ejemplar, cod_socio, fecha_prestamo, fecha_devolucion), con fecha_prestamo en la clave porque el mismo par puede repetirse. El esquema completo está en la lección.</p>' } },
    ],
    quiz: [
      { q: 'Una relación N:M en el pasaje genera:', o: ['Una tabla nueva cuya clave es la composición de las claves de las entidades', 'Una clave foránea en la tabla del lado N', 'Una clave foránea en cualquiera de las dos tablas', 'Columnas adicionales en la entidad con más atributos'], a: 0, e: 'Con los atributos de la relación como columnas.' },
      { q: 'En una 1:N, la clave foránea va en:', o: ['La tabla del lado N (hijo)', 'La tabla del lado 1 (padre)', 'Una tabla nueva', 'Las dos tablas'], a: 0, e: 'La clave del padre se propaga al hijo.' },
      { q: 'Un atributo multivaluado teléfono de DEPARTAMENTO se transforma en:', o: ['TELEFONO(código, teléfono), con los dos atributos en la clave', 'Las columnas teléfono1, teléfono2 y teléfono3 en DEPARTAMENTO', 'Una columna teléfono con los valores separados por comas', 'Una clave foránea teléfono en DEPARTAMENTO'], a: 0, e: 'Las otras opciones violan la 1FN o limitan la cantidad.' },
      { q: 'La clave de una tabla que proviene de una entidad débil:', o: ['Incluye la clave de la entidad fuerte de la que depende', 'Es solo su identificador parcial', 'Es un número autoincremental sin relación con la fuerte', 'Es la misma que la de la entidad fuerte'], a: 0, e: 'TRANSACCION(nro_cuenta, nro_transacción, …).' },
      { q: 'Una relación reflexiva 1:N sobre ALUMNO (es delegado de) se transforma en:', o: ['Una columna número_legajo_delegado en ALUMNO, foránea a ALUMNO', 'Una tabla DELEGADO con la clave del delegado', 'Dos tablas ALUMNO idénticas', 'Una columna multivaluada con los representados'], a: 0, e: 'Se trata como una binaria entre ALUMNO y sí misma.' },
      { q: 'La relación débil (rombo doble) en el pasaje:', o: ['No genera ninguna tabla', 'Genera una tabla con las dos claves', 'Genera una clave foránea en la fuerte', 'Se transforma en un atributo derivado'], a: 0, e: 'Así lo dicen las diapositivas: resulta innecesaria.' },
    ],
    sources: [{ title: 'Diapositivas “Transformación del Modelo Entidad-Relación al Modelo Relacional”', ref: 'Unidad IV, Gestión de Datos 2025', points: ['Entidades fuertes, compuestos, multivaluados y débiles.', 'Relaciones 1:1, 1:N, N:M y reflexivas con ejemplos.'] }],
  },
);
export default L;
