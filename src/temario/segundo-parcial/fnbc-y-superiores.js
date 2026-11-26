/* Unidad VI (parte II): formas normales superiores. Diapositivas "Unidad VI - Parte II" (2024) y TP 2, ejercicio 8. */
import { note, def, table, lab, esquema, rel, sql } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'fnbc',
    module: 'm9',
    title: 'Forma normal de Boyce-Codd',
    keywords: 'FNBC BCNF Boyce Codd Heath 1974 determinante clave candidata 3FN diferencia atributo primo entrevista cliente sala empleado descomposición sin pérdida preservación de dependencias',
    tldr: 'Una relación está en <mark>FNBC</mark> si está en 3FN y <strong>todo determinante es clave candidata</strong>. La diferencia con 3FN es una sola: 3FN tolera una dependencia <strong>no clave → atributo primo</strong> (que forma parte de una clave); FNBC no. Pasa cuando hay varias claves candidatas compuestas que se superponen. A veces, llegar a FNBC obliga a perder una dependencia: hay que elegir.',
    goals: ['Enunciar la FNBC y su diferencia con la 3FN.', 'Detectar un determinante que no es clave candidata.', 'Descomponer ENTREVISTA_CLIENTE y CLASE en FNBC.', 'Explicar la tensión entre FNBC y preservación de dependencias.'],
    body: `
      <h2>Definición</h2>
      ${def('FNBC', 'Una tabla se encuentra en forma normal de Boyce-Codd si se encuentra en 3FN y se verifica que todo determinante es clave candidata.', 'Diapositivas de la cátedra.')}
      <p>Un <strong>determinante</strong> es el lado izquierdo de una dependencia funcional. Heath, Boyce y Codd (1974) identificaron insuficiencias de la 3FN y la redefinieron más estricta.</p>
      ${table(['Dependencia A → B', '3FN', 'FNBC'], [['Atributo no clave → atributo no clave', 'Prohibida', 'Prohibida'], ['Atributo no clave → atributo clave (primo)', '<strong>Permitida</strong>', '<strong>Prohibida</strong>']])}

      <h2>El ejemplo de la cátedra: ENTREVISTA_CLIENTE</h2>
      <p>Agenda de entrevistas de empleados con clientes. Dos restricciones: un empleado usa la misma sala todo el día, y un cliente es entrevistado una sola vez por fecha.</p>
      ${esquema('Nro_Cliente, Fecha → Hora, Legajo_Empleado, Nro_Sala', 'Legajo_Empleado, Fecha, Hora → Nro_Cliente, Nro_Sala', 'Nro_Sala, Fecha, Hora → Nro_Cliente, Legajo_Empleado', 'Legajo_Empleado, Fecha → Nro_Sala')}
      <p>Los tres primeros determinantes son claves candidatas. El cuarto, (Legajo_Empleado, Fecha), <strong>no</strong> lo es: no determina el cliente. Como Nro_Sala es primo (está en la tercera clave), la 3FN se cumple; la FNBC, no. Probalo:</p>
      ${lab(0)}
      <p>Se saca la dependencia que viola:</p>
      ${esquema('ENTREVISTA_CLIENTE(_Nro_Cliente, _Fecha, Hora, Legajo_Empleado)', 'EMPLEADO_SALA(_Legajo_Empleado, _Fecha, Nro_Sala)')}
      ${note('Así como queda, la regla “una sala no tiene dos entrevistas a la misma hora” (sala, fecha, hora → …) ya no se puede declarar con una clave de una sola tabla: hay que juntar las dos para verificarla. Es el precio típico de la FNBC: <strong>no siempre preserva las dependencias</strong>. La 3FN, en cambio, siempre se puede alcanzar sin pérdida y preservándolas. Por eso muchos diseños se quedan en 3FN.', 'tip')}

      <h2>Descomposición sin pérdida</h2>
      <p>Una descomposición de R en R1 y R2 es <strong>sin pérdida</strong> (lossless join) si R1 ⋈ R2 devuelve exactamente R. Se garantiza si los atributos comunes son clave (superclave) de R1 o de R2. Toda descomposición de normalización tiene que cumplirlo: si no, el join inventa tuplas <strong>espurias</strong>.</p>
      ${lab(1)}`,
    labs: [
      { type: 'dependencias', title: 'ENTREVISTA_CLIENTE', nombre: 'ENTREVISTA_CLIENTE', atributos: ['Nro_Cliente', 'Fecha', 'Hora', 'Legajo_Empleado', 'Nro_Sala'],
        dfs: ['Nro_Cliente, Fecha -> Hora, Legajo_Empleado, Nro_Sala', 'Legajo_Empleado, Fecha, Hora -> Nro_Cliente, Nro_Sala', 'Nro_Sala, Fecha, Hora -> Nro_Cliente, Legajo_Empleado', 'Legajo_Empleado, Fecha -> Nro_Sala'] },
      { type: 'dependencias', title: 'CLASE del TP 2 (ejercicio 8)', nombre: 'CLASE', atributos: ['estudiante', 'materia', 'profesor', 'aula', 'horario'],
        dfs: ['profesor -> materia', 'aula -> horario', 'estudiante, materia -> profesor, aula, horario'] },
    ],
    exercises: [
      { title: 'Normalización a FNBC de CLASE', official: '2.8', level: 3,
        prompt: '<p>CLASE(estudiante, materia, profesor, aula, horario) con profesor → materia, aula → horario, (estudiante, materia) → profesor, aula, horario. Llévela a FNBC. Revise la solución del TP: PROFESOR_MATERIA(profesor, materia), AULA_HORARIO(aula, horario), ASIGNACION_CLASE(estudiante, materia, aula).</p>',
        solution: { explain: `<p>Claves candidatas: {estudiante, materia} y {estudiante, profesor} (estudiante no aparece a la derecha; con profesor se obtiene materia). Primos: estudiante, materia, profesor.</p>
          <ul><li>aula → horario: aula no es superclave y horario no es primo → <strong>viola 3FN</strong> (transitiva).</li><li>profesor → materia: profesor no es clave candidata pero materia es primo → cumple 3FN, <strong>viola FNBC</strong>.</li></ul>
          <p>Descomposición:</p>
          ${esquema('AULA_HORARIO(_aula, horario)', 'PROFESOR_MATERIA(_profesor, materia)', 'ASIGNACION_CLASE(_estudiante, _profesor, aula)')}
          <p><strong>Corrección al TP</strong>: la tercera tabla tiene que guardar el <em>profesor</em>, no la materia. Con (estudiante, materia, aula), al reconstruir no se sabe qué profesor le tocó al estudiante si la materia la dictan varios: el join con PROFESOR_MATERIA generaría tuplas espurias (pérdida de información). Con (estudiante, profesor, aula) la materia se recupera por profesor → materia. Lo que se pierde es la dependencia (estudiante, materia) → profesor, que ya no se puede imponer con una clave: es el costo de la FNBC.</p>` } },
    ],
    quiz: [
      { q: 'La FNBC exige que:', o: ['Todo determinante sea clave candidata', 'No haya dependencias parciales', 'No haya dependencias multivaluadas', 'Todos los atributos sean primos'], a: 0, e: 'Es más estricta que la 3FN.' },
      { q: '¿Qué dependencia permite la 3FN y prohíbe la FNBC?', o: ['Atributo no clave → atributo clave (primo)', 'Atributo no clave → atributo no clave', 'Clave candidata → atributo no clave', 'Superclave → cualquier atributo'], a: 0, e: 'Así lo resume la diapositiva.' },
      { q: 'En ENTREVISTA_CLIENTE, el determinante que viola FNBC es:', o: ['Legajo_Empleado, Fecha', 'Nro_Cliente, Fecha', 'Nro_Sala, Fecha, Hora', 'Legajo_Empleado, Fecha, Hora'], a: 0, e: 'Determina la sala pero no es clave candidata.' },
      { q: 'Una descomposición es sin pérdida si:', o: ['El join natural de las partes devuelve exactamente la relación original', 'Cada parte tiene la misma cantidad de tuplas que la original', 'Se preservan todas las dependencias funcionales', 'Ninguna parte tiene clave compuesta'], a: 0, e: 'Sin tuplas espurias ni faltantes.' },
      { q: 'Una desventaja que puede tener llevar una relación a FNBC es:', o: ['Perder alguna dependencia funcional, que ya no se puede imponer con una clave', 'Introducir dependencias parciales', 'Volver a tener grupos repetitivos', 'Perder tuplas en el join'], a: 0, e: 'La 3FN siempre puede preservarlas; la FNBC no siempre.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VI, parte II', ref: 'Gestión de Datos 2024', points: ['FNBC: definición, diferencia con 3FN, ejemplo ENTREVISTA_CLIENTE.'] }],
  },
  {
    id: 'cuarta-quinta-dk',
    module: 'm9',
    title: '4FN, 5FN y forma normal de dominio-clave',
    keywords: 'cuarta forma normal 4FN dependencia multivaluada A →→ B Fagin 1977 independientes quinta 5FN dependencia de combinación join proyección-concatenación tuplas espurias inmobiliaria DK/NF dominio clave 1981',
    tldr: 'La <mark>4FN</mark> (Fagin, 1977) elimina las <strong>dependencias multivaluadas</strong> no triviales: cuando A →→ B y A →→ C con B y C independientes entre sí (un estudiante con sus materias y sus deportes, sin relación entre ellos). La <mark>5FN</mark> elimina las <strong>dependencias de combinación</strong>: tablas que solo se pueden descomponer en tres o más partes sin pérdida. La <mark>DK/NF</mark> pide que toda restricción se deduzca de claves y dominios.',
    goals: ['Definir dependencia multivaluada y reconocer la violación de 4FN.', 'Explicar la 5FN con el ejemplo de la inmobiliaria.', 'Enunciar la DK/NF y por qué es difícil en la práctica.'],
    body: `
      <h2>Dependencia multivaluada y 4FN</h2>
      ${def('Dependencia multivaluada', 'Sean A y B atributos de una relación R. A multivalúa a B (A →→ B) si un valor de A tiene asociado un conjunto de valores de B. Es trivial si B ⊆ A o si A ∪ B = R.')}
      ${def('4FN', 'Una tabla está en cuarta forma normal si está en FNBC y no contiene dependencias multivaluadas no triviales.')}
      <p>Con tres atributos A, B y C, se viola si A →→ B, A →→ C y B y C son independientes entre sí.</p>
      ${rel('ESTUDIANTE_MATERIA_DEPORTE', ['*Legajo', '*Materia', '*Deporte'], [['12356', 'Matemática', 'Fútbol'], ['12356', 'Matemática', 'Vóley'], ['12356', 'Bases de Datos', 'Fútbol'], ['12356', 'Bases de Datos', 'Vóley'], ['67890', 'Bases de Datos', 'Fútbol'], ['67890', 'Bases de Datos', 'Básquet']])}
      <p>La clave es la combinación de los tres, así que está en FNBC, pero la redundancia es evidente: cada deporte se repite por cada materia. Legajo →→ Materia, Legajo →→ Deporte, y materia y deporte no tienen nada que ver. Si el 12356 se anota en un deporte más, hay que agregar dos filas. Se proyecta en:</p>
      ${esquema('ESTUDIANTE_MATERIA(_Legajo, _Materia)', 'ESTUDIANTE_DEPORTE(_Legajo, _Deporte)')}
      ${note('Es exactamente lo que pasa cuando una entidad tiene <strong>dos atributos multivaluados independientes</strong> y se los guarda juntos. Por eso en el pasaje E-R → relacional cada multivaluado va a su propia tabla.', 'tip')}

      <h2>5FN: dependencia de combinación</h2>
      ${def('5FN o forma normal de proyección-concatenación', 'Una relación está en 5FN si no tiene dependencias de combinación: es decir, si no puede descomponerse en relaciones más chicas que se recombinen sin pérdida, salvo las que surgen de sus claves candidatas.')}
      <p>La inmobiliaria: si un proveedor ya suministra un elemento a un inmueble, y el inmueble requiere un elemento nuevo que ese proveedor provee, tiene que suministrarlo. INMUEBLE_ELEMENTO_PROVEEDOR obliga a agregar tuplas para estar en un estado legal, y se descompone en <strong>tres</strong> relaciones: INMUEBLE_ELEMENTO, ELEMENTO_PROVEEDOR e INMUEBLE_PROVEEDOR. Combinar solo dos de ellas genera tuplas espurias; las tres juntas reconstruyen la original.</p>
      ${note('Es el caso inverso al de la ternaria SUMINISTRO de la Unidad III: allí <strong>no</strong> existe esa regla, así que partirla en binarias pierde información. La 5FN solo se aplica cuando la regla de negocio garantiza la reconstrucción.', 'warn')}

      <h2>DK/NF</h2>
      ${def('Forma normal de dominio-clave (Fagin, 1981)', 'Una relación está en DK/NF si cada restricción de la relación es una consecuencia lógica de la definición de las claves y los dominios.')}
      <p>Fagin demostró que una relación en DK/NF no tiene anomalías de modificación. En la práctica es difícil: especificar todas las restricciones como dominios y claves puede ser muy complicado.</p>
      <p>Ejemplo: ESTUDIANTE(Legajo, Grado, Edificio, Cuota) con Edificio → Cuota y “el legajo no empieza con 1”. En DK/NF: dominio Legajo = CDDD con C ≠ 1; Grado ∈ {ingresante, inicial, avanzado}; y las relaciones ESTUDIANTE(<span class="pk">Legajo</span>, Grado, Edificio) y EDIFICIO_CUOTA(<span class="pk">Edificio</span>, Cuota).</p>
      ${lab(0)}`,
    labs: [
      { type: 'classify', title: '¿Qué forma normal se viola?', buckets: ['1FN', '2FN', '3FN', 'FNBC', '4FN'], items: [
        { t: 'Un campo autores con “Asimov; Clarke”.', b: 0 },
        { t: 'Con clave (factura, artículo), la descripción depende solo del artículo.', b: 1 },
        { t: 'Con clave dni, la localidad determina el código postal.', b: 2 },
        { t: 'Un empleado usa la misma sala todo el día y (empleado, fecha) no es clave candidata.', b: 3 },
        { t: 'Un profesor tiene varios títulos y varios idiomas, guardados todos en una misma tabla.', b: 4 },
      ] },
    ],
    quiz: [
      { q: 'Legajo →→ Materia y Legajo →→ Deporte, independientes, en la misma tabla violan:', o: ['La 4FN', 'La FNBC', 'La 3FN', 'La 5FN'], a: 0, e: 'Dependencias multivaluadas no triviales.' },
      { q: 'A →→ B es trivial si:', o: ['B ⊆ A o A ∪ B = R', 'A es clave candidata', 'B es atributo primo', 'A tiene un solo valor de B'], a: 0, e: 'Definición de la cátedra.' },
      { q: 'La 5FN trata las dependencias:', o: ['De combinación (join)', 'Multivaluadas', 'Transitivas', 'Parciales'], a: 0, e: 'Forma normal de proyección-concatenación.' },
      { q: 'En el ejemplo de la inmobiliaria, combinar solo dos de las tres proyecciones:', o: ['Genera tuplas espurias', 'Reconstruye la relación original', 'Pierde todas las tuplas', 'Viola la integridad referencial'], a: 0, e: 'Hacen falta las tres.' },
      { q: 'En DK/NF, toda restricción debe ser consecuencia de:', o: ['Las claves y los dominios', 'Las dependencias multivaluadas', 'Los disparadores (triggers)', 'Las vistas'], a: 0, e: 'Fagin, 1981.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VI, parte II', ref: 'Gestión de Datos 2024', points: ['4FN, 5FN y DK/NF con sus ejemplos.'] }],
  },
  {
    id: 'antipatrones',
    module: 'm9',
    title: 'Antipatrones de diseño',
    keywords: 'antipatrón EAV entity attribute value OTLT one true lookup table tabla única de referencias god table tabla dios desnormalización prematura columna disfrazada CSV JSON en una columna Knuth optimización prematura OLAP data warehouse',
    tldr: 'Un <mark>antipatrón</mark> es una solución que parece práctica y trae más problemas de los que resuelve. <strong>EAV</strong> guarda cada atributo como una fila (entidad, atributo, valor) y pierde tipos y restricciones. La <strong>tabla única de referencias</strong> (OTLT) mete todos los códigos en una tabla y pierde la integridad referencial. La <strong>tabla dios</strong> junta todo en una tabla gigante que viola todas las formas normales. La <strong>desnormalización prematura</strong> duplica datos “por rendimiento” sin haber medido. Y la <strong>columna disfrazada</strong> guarda listas (CSV o JSON) en una celda.',
    goals: ['Reconocer los cinco antipatrones en un esquema.', 'Explicar qué forma normal o restricción rompe cada uno.', 'Proponer el diseño correcto y los casos en que el antipatrón es aceptable.'],
    body: `
      <h2>Columna disfrazada</h2>
      <p>Una columna que guarda varios datos: <code>especialidades = 'Cardiología, Clínica Médica'</code>, o un CSV o un JSON con una lista. Viola la 1FN: no se puede buscar, contar ni referenciar cada valor. En clase lo dicen sin vueltas: <strong>no usar CSV ni JSON en la base; normalizar</strong>. Tampoco “nombre y apellido” en un solo campo.</p>

      <h2>EAV: entidad, atributo, valor</h2>
      ${table(['entidad', 'atributo', 'valor'], [['1', 'nombre', 'Remera'], ['1', 'color', 'Rojo'], ['1', 'talla', 'M'], ['2', 'nombre', 'Mesa'], ['2', 'peso', '5kg']])}
      <p>Cada atributo es una fila. Sirve cuando los atributos no se conocen al diseñar (formularios configurables, historias clínicas con campos variables). El precio: todo es texto (no hay tipos ni CHECK), no se puede declarar NOT NULL ni FK sobre un atributo, y reconstruir una “fila” exige un JOIN o un PIVOT por atributo. Alternativas: subtipos (lección de jerarquías), una columna JSON en un motor que la indexe (PostgreSQL jsonb) para lo realmente variable, o una base documental.</p>

      <h2>OTLT: una sola tabla de referencias</h2>
      ${table(['tipo', 'código', 'descripción'], [['ESTADO_TURNO', '1', 'Programado'], ['ESTADO_TURNO', '2', 'Cancelado'], ['PROVINCIA', '1', 'Tucumán'], ['OBRA_SOCIAL', '1', 'OSDE']])}
      <p>Todas las tablas de referencia en una. Problemas: la FK de TURNO apunta a la tabla general y nada impide que un turno quede con estado “Tucumán”; el tipo de cada valor es texto; no se pueden agregar columnas propias de un tipo (el porcentaje de la obra social); y cada consulta filtra por tipo. Lo correcto: <strong>una tabla de referencia por concepto</strong> (Ref_Estados_Turno, Ref_Provincias), o un CHECK o ENUM para listas cortas y fijas.</p>

      <h2>Tabla dios</h2>
      <p>Una tabla con decenas de columnas que mezcla varias entidades: cliente, factura, artículo y vendedor en cada fila. Viola masivamente 2FN y 3FN, repite datos, tiene muchas columnas en NULL, concentra los bloqueos (todas las transacciones compiten por la misma tabla), no se pueden dar permisos por partes y nada evoluciona por separado. Señales: nombres con prefijos (<code>cliente_nombre</code>, <code>articulo_desc</code>), columnas numeradas (<code>telefono1, telefono2</code>), más de la mitad de las celdas en NULL. Solución: normalizar, que es exactamente el proceso de la Unidad VI.</p>

      <h2>Desnormalización prematura</h2>
      ${sql(`-- "Los JOIN son lentos": se copian nombres en cada turno
CREATE TABLE turno (
  id INT PRIMARY KEY,
  paciente_id INT, paciente_nombre VARCHAR(100),      -- duplicado
  medico_id INT, medico_nombre VARCHAR(100),          -- duplicado
  medico_especialidad VARCHAR(100),                   -- duplicado
  fecha DATE, hora TIME
);`)}
      <p>Es la versión de bases de datos de “la optimización prematura es la raíz de todos los males” (Knuth). Cada cambio de nombre hay que propagarlo a todos los turnos, y si se olvida uno, los datos quedan inconsistentes sin aviso. Casi siempre la lentitud real era la falta de un índice. La desnormalización es legítima en un data warehouse (OLAP) o cuando <strong>se midió</strong> el problema y no hay otra solución; y entonces se hace controlada (vistas materializadas, triggers que mantienen las copias).</p>
      ${note('No confundas desnormalizar con guardar una instantánea: copiar el precio al renglón de la factura no es redundancia, porque registra un hecho distinto (el precio de ese día). Copiar el nombre del paciente en el turno sí lo es.', 'warn')}
      ${lab(0)}`,
    labs: [
      { type: 'classify', title: '¿Qué antipatrón es?', buckets: ['Columna disfrazada', 'EAV', 'Tabla única de referencias', 'Tabla dios', 'Desnormalización prematura'], items: [
        { t: 'PRODUCTO_ATRIBUTO(id_producto, nombre_atributo, valor) para todos los datos de todos los productos.', b: 1 },
        { t: 'REFERENCIAS(tipo, codigo, descripcion) con provincias, estados y monedas.', b: 2 },
        { t: 'Una columna etiquetas con "oferta;nuevo;importado".', b: 0 },
        { t: 'VENTAS con 80 columnas: datos del cliente, del vendedor, de la sucursal y del artículo en cada fila.', b: 3 },
        { t: 'Copiar el nombre del cliente en cada factura porque “el JOIN tarda”, sin haber medido.', b: 4 },
        { t: 'Una columna JSON con la lista de medicamentos de la consulta.', b: 0 },
      ] },
    ],
    quiz: [
      { q: '¿Qué pierde el diseño EAV?', o: ['Los tipos de dato y las restricciones por atributo', 'La posibilidad de guardar atributos nuevos', 'La clave de la entidad', 'La posibilidad de usar SQL'], a: 0, e: 'Todo valor es texto en una misma columna: no hay CHECK, NOT NULL ni FK por atributo.' },
      { q: 'El problema principal de una tabla única de referencias es:', o: ['La FK no puede impedir que un código de otro tipo quede asignado', 'Que ocupa más espacio en disco', 'Que no admite índices', 'Que viola la 4FN'], a: 0, e: 'Un turno podría quedar con un “estado” que en realidad es una provincia.' },
      { q: 'Guardar “Cardiología, Clínica Médica” en una celda viola:', o: ['La 1FN', 'La 3FN', 'La FNBC', 'La integridad referencial'], a: 0, e: 'No es atómico: es una columna disfrazada.' },
      { q: '¿Cuándo es legítimo desnormalizar?', o: ['Cuando se midió un problema de rendimiento real, o en un data warehouse', 'Siempre que haya más de tres JOIN', 'Al diseñar el modelo, para ganar tiempo', 'Nunca'], a: 0, e: 'Lo prematuro es hacerlo sin evidencia.' },
      { q: 'Copiar el precio del artículo en el renglón de la factura es:', o: ['Correcto: registra el precio de ese momento', 'Desnormalización prematura', 'Una columna disfrazada', 'Una violación de 2FN'], a: 0, e: 'Es un dato distinto (una instantánea), no una copia redundante.' },
    ],
    sources: [{ title: 'Antipatrones de bases de datos', ref: 'Apuntes de Daniel Escalante', points: ['EAV, One True Lookup Table, God Table y desnormalización prematura, con ejemplos y alternativas.'] },
      { title: 'Notas de clase', ref: 'Daniel Escalante, 3K3', points: ['No usar CSV ni JSON en columnas; columna disfrazada.'] }],
  },
);
export default L;
