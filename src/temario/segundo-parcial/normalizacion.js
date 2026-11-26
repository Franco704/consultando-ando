/* Unidad VI (parte I): normalización, dependencias funcionales, anomalías, 1FN, 2FN y 3FN.
   Diapositivas "Unidad VI - Normalización, parte I" (2024), "Ejemplo de normalización" (biblioteca) y TP 2, parte 2. */
import { note, def, table, lab, esquema, flow } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'dependencias-y-anomalias',
    module: 'm8',
    title: 'Dependencias funcionales y anomalías',
    keywords: 'normalización Codd 1970 1972 objetivos propósitos anomalía inserción modificación eliminación actualización redundancia dependencia funcional determinante A → B completa parcial transitiva trivial clausura X+ superclave clave candidata primo',
    tldr: 'La <mark>normalización</mark> (Codd, 1972) descompone una relación grande en otras más chicas, siguiendo sus <strong>dependencias funcionales</strong>, para eliminar la redundancia y las <strong>anomalías</strong> de inserción, modificación y eliminación. <strong>A → B</strong> (“A determina a B”) significa que cada valor de A tiene asociado exactamente un valor de B. Con la <strong>clausura X⁺</strong> se averigua qué determina un conjunto de atributos y, con ella, las claves candidatas.',
    goals: ['Enunciar los objetivos de la normalización.', 'Reconocer las tres anomalías en una tabla con redundancia.', 'Definir dependencia funcional completa, parcial y transitiva.', 'Calcular la clausura de un conjunto de atributos y encontrar las claves candidatas.'],
    body: `
      <h2>Para qué normalizar</h2>
      <p>Codd definió las tres primeras formas normales en “A relational model for large shared data banks” (1970) y “Further normalization of the data base relational model” (1972). Los objetivos de la cátedra:</p>
      <ul>
        <li>Desarrollar una “buena” descripción de los datos, sus relaciones y sus restricciones.</li>
        <li><strong>Reducir la redundancia</strong> y, con ella, las inconsistencias.</li>
        <li>Identificar un conjunto adecuado de relaciones.</li>
        <li><strong>Evitar anomalías</strong> en las operaciones de manipulación.</li>
        <li>Reducir el impacto de los cambios y mejorar el diseño lógico.</li>
      </ul>
      <p>Y sus propósitos: un conjunto estable de relaciones que sea un modelo fiel (abstracción), extensible (escalabilidad), con restricciones de integridad (completitud) y sin redundancia (anomalía).</p>

      <h2>Anomalías</h2>
      ${def('Anomalía', 'Un estado inconsistente, incompleto o contradictorio de la base de datos.', 'Diapositivas de la cátedra.')}
      <p>Tomá esta tabla, donde cada empleado guarda los datos de su centro:</p>
      ${table(['Id_empleado', 'Nombre', 'Centro', 'Teléfono_centro'], [['1', 'Ana', 'Informática', '123'], ['2', 'Luis', 'Contabilidad', '456'], ['3', 'Eva', 'Informática', '123']])}
      ${table(['Anomalía', 'Cuándo ocurre', 'En el ejemplo'], [
        ['<strong>Inserción</strong>', 'No se puede ingresar un hecho sin tener otro de otra entidad, o se ingresa violando una dependencia.', 'No se puede dar de alta un centro sin empleados (habría que dejar NULL en la clave). O se carga un empleado de Informática con teléfono 999.'],
        ['<strong>Modificación</strong>', 'Se modifica un dato redundante solo en algunas filas.', 'Se cambia el teléfono de Informática en la fila de Ana y no en la de Eva: dos teléfonos distintos.'],
        ['<strong>Eliminación</strong>', 'Al borrar una fila se pierde información de otra entidad.', 'Si Luis renuncia y se borra su fila, se pierde el teléfono de Contabilidad.'],
      ])}

      <h2>Dependencia funcional</h2>
      ${def('Dependencia funcional', 'Si R es un esquema de relación y A y B son conjuntos de atributos no vacíos de R, B es funcionalmente dependiente de A si y solo si cada valor de A en R tiene asociado exactamente un valor de B. Se escribe A → B y se lee “A determina funcionalmente a B”.')}
      <p>A es el <strong>determinante</strong>. En el ejemplo: Id_empleado → Nombre, Centro y Centro → Teléfono_centro.</p>
      ${table(['Tipo', 'Definición', 'Ejemplo'], [
        ['Completa', 'B depende de X pero de ningún subconjunto propio de X.', '(courseNo, stuId) → grade'],
        ['Parcial', 'B depende de una parte de la clave compuesta.', 'stuId → lastName, con clave (courseNo, stuId)'],
        ['Transitiva', 'A → B y B → C, con B no clave: entonces C depende transitivamente de A.', 'stuId → credits → status'],
        ['Trivial', 'B ⊆ A: siempre se cumple, no aporta nada.', '(dni, nombre) → nombre'],
      ])}
      ${note('Del lado derecho las dependencias se pueden partir (A → B, C equivale a A → B y A → C). Del lado izquierdo <strong>no</strong>: en (courseNo, stuId) → grade es la combinación la que determina.', 'warn')}

      <h2>Clausura y claves candidatas</h2>
      <p>La <strong>clausura X⁺</strong> es todo lo que X determina aplicando las dependencias una y otra vez. Si X⁺ contiene todos los atributos, X es superclave; si además ningún subconjunto lo es, es <strong>clave candidata</strong>. Los atributos que forman parte de alguna clave candidata se llaman <strong>primos</strong>.</p>
      ${flow('Empezar con X⁺ = X.', 'Buscar una dependencia cuyo lado izquierdo esté entero en X⁺ y agregar su lado derecho.', 'Repetir hasta que no se agregue nada.')}
      <p>Truco: un atributo que nunca aparece a la derecha de ninguna dependencia está en <strong>todas</strong> las claves.</p>
      ${lab(0)}`,
    labs: [
      { type: 'dependencias', title: 'La relación NewClass de las diapositivas', nombre: 'NewClass', atributos: ['courseNo', 'stuId', 'lastName', 'facId', 'schedule', 'room', 'grade'],
        dfs: ['courseNo -> facId, schedule, room', 'stuId -> lastName', 'courseNo, stuId -> grade'] },
    ],
    exercises: [
      { title: 'Conceptos de normalización', official: '2.6', level: 1,
        prompt: '<p>Defina dependencia funcional, DF completa y parcial, DF transitiva (¿por qué es problemática?) y descomposición sin pérdida.</p>',
        solution: { explain: '<p><strong>DF</strong>: X → Y si, para todo par de tuplas con igual valor en X, el valor en Y también es igual. <strong>Completa</strong>: Y depende de todo X y de ningún subconjunto. <strong>Parcial</strong>: Y depende de una parte de X; ojo con el ejemplo del TP, (emp_dni, proy_id) → fecha_asignacion es <em>completa</em> si la fecha depende del par; un ejemplo de parcial sería (emp_dni, proy_id) → nombre_empleado. <strong>Transitiva</strong>: X → Y e Y → Z con Y no clave; es problemática porque repite Z por cada X y genera las tres anomalías. <strong>Sin pérdida</strong>: el join natural de las relaciones descompuestas devuelve exactamente la original, sin tuplas de más ni de menos (se garantiza si los atributos comunes son clave de alguna de las partes).</p>' } },
    ],
    quiz: [
      { q: 'A → B significa que:', o: ['Cada valor de A tiene asociado exactamente un valor de B', 'Cada valor de B tiene asociado exactamente un valor de A', 'A y B tienen el mismo dominio', 'A es clave foránea de B'], a: 0, e: 'A determina funcionalmente a B.' },
      { q: 'Cambiar el teléfono de un centro en una sola de las filas que lo repiten es una anomalía de:', o: ['Modificación', 'Inserción', 'Eliminación', 'Concurrencia'], a: 0, e: 'Queda el mismo centro con dos teléfonos distintos.' },
      { q: 'Perder los datos de un centro al borrar a su único empleado es una anomalía de:', o: ['Eliminación', 'Inserción', 'Modificación', 'Integridad referencial'], a: 0, e: 'Al borrar una tupla se pierde información de otra entidad.' },
      { q: 'Con clave (courseNo, stuId), la dependencia stuId → lastName es:', o: ['Parcial', 'Completa', 'Transitiva', 'Trivial'], a: 0, e: 'Depende de una parte de la clave.' },
      { q: 'Un atributo que no aparece a la derecha de ninguna dependencia:', o: ['Forma parte de todas las claves candidatas', 'No puede formar parte de ninguna clave', 'Es siempre un atributo derivado', 'Viola la segunda forma normal'], a: 0, e: 'Nada lo determina, así que toda clave tiene que incluirlo.' },
      { q: 'Si X⁺ contiene todos los atributos de R, X es:', o: ['Superclave', 'Clave candidata necesariamente', 'Un atributo primo', 'Un determinante transitivo'], a: 0, e: 'Es candidata solo si además es minimal.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VI, parte I', ref: 'Gestión de Datos 2024', points: ['Objetivos y propósitos, anomalías, dependencia funcional, ejemplos NewClass y NewStudent.'] }],
  },
  {
    id: 'primera-segunda-tercera',
    module: 'm8',
    title: '1FN, 2FN y 3FN',
    keywords: 'primera forma normal 1FN atómico grupo repetitivo segunda 2FN dependencia parcial tercera 3FN dependencia transitiva descomposición proyección la clave toda la clave y nada más que la clave superclave primo',
    tldr: '<mark>1FN</mark>: cada atributo tiene un valor sencillo (atómico) en cada tupla, sin listas ni grupos repetitivos. <mark>2FN</mark>: está en 1FN y todo atributo no clave depende de <strong>toda</strong> la clave (sin dependencias parciales; solo importa con claves compuestas). <mark>3FN</mark>: está en 2FN y ningún atributo no clave depende de otro no clave (sin dependencias transitivas). En una frase: cada atributo depende de <strong>la clave, toda la clave y nada más que la clave</strong>.',
    goals: ['Enunciar las definiciones de 1FN, 2FN y 3FN de la cátedra.', 'Llevar una relación a 1FN eliminando grupos repetitivos.', 'Detectar dependencias parciales y transitivas y descomponer por proyección.', 'Normalizar paso a paso el ejemplo de la biblioteca.'],
    body: `
      <h2>Las formas normales como círculos concéntricos</h2>
      <p>Cada forma normal está contenida en la anterior: toda relación en 3FN está en 2FN, y toda en 2FN está en 1FN. El objetivo es llevar el esquema a la forma más alta que sea práctica y adecuada, y para eso hay que tener clara la semántica del modelo.</p>

      <h2>Primera forma normal</h2>
      ${def('1FN', 'Una relación está en primera forma normal si y solo si cada atributo tiene valor sencillo para cada tupla.', 'Diapositivas de la cátedra.')}
      <p>Los dominios son atómicos: no se permiten conjuntos, listas, campos repetidos o grupos. Si un estudiante tiene dos especialidades guardadas en el mismo campo, se viola. Solución: proyectar en dos relaciones, una nueva con la clave y el atributo que tenía la lista.</p>

      <h2>Segunda forma normal</h2>
      ${def('2FN', 'Una relación está en segunda forma normal si y solo si está en 1FN y todos los atributos no clave dependen completamente de la clave primaria (generalizando, de toda clave candidata).')}
      <p>Si la clave tiene un solo atributo y está en 1FN, ya está en 2FN. En NewClass(courseNo, stuId, stuLastName, facId, schedule, room, grade):</p>
      ${esquema('courseNo → facId, schedule, room', 'stuId → stuLastName', 'courseNo, stuId → grade')}
      <p>Las dos primeras son parciales. Se proyecta cada determinante parcial con sus dependientes:</p>
      ${esquema('Register(_courseNo, _stuId, grade)', 'Stu(_stuId, stuLastName)', 'Class2(_courseNo, facId, schedule, room)')}

      <h2>Tercera forma normal</h2>
      ${def('3FN', 'Una relación está en tercera forma normal si está en 2FN y todos los atributos no clave dependen de manera no transitiva de la clave primaria. Formulación general: siempre que exista una dependencia funcional no trivial X → A, o X es superclave o A es miembro de alguna clave candidata.')}
      <p>NewStudent(stuId, lastName, major, credits, status) tiene stuId → credits y credits → status: status depende transitivamente de stuId. Se saca el atributo dependiente a una relación nueva con su determinante (que queda también en la original):</p>
      ${esquema('NewStu2(_stuId, lastName, major, credits)', 'Stats(_credits, status)')}
      <p>Otra opción válida: no guardar status y calcularlo en una vista.</p>
      ${lab(0)}

      <h2>El ejemplo de la cátedra: los préstamos de la biblioteca</h2>
      <p>PRESTAMOS(<span class="pk">Codigo_Libro</span>, Titulo, Cant_Pag, Genero, Cod_Autor1, ApellyNomAut1, Nac_Aut1, Cod_Autor2, ApellyNomAut2, Nac_Aut2, <span class="pk">Legajo_Alumno</span>, Apell_Nom_Alum, Direccion_Alumno, Cod_Edit, Nomb_Edit, Ciudad_Edit, Pais_Edit, <span class="pk">Num_Prest</span>, Fecha_Prestamo, Dias_Prest, Fecha_Devol)</p>
      ${table(['Paso', 'Problema', 'Resultado'], [
        ['1FN', 'Grupo repetitivo de autores (Cod_Autor, ApellyNomAut, Nac_Aut) ×2.', 'PRESTAMOS sin los autores + LIBRO-AUTOR(<span class="pk">Codigo_Libro, Cod_Autor</span>, ApellyNomAut, Nac_Aut).'],
        ['2FN', 'Codigo_Libro → Titulo, Cant_Pag, Genero, Cod_Edit, Nomb_Edit… (parcial). Legajo_Alumno → Apell_Nom_Alum, Direccion (parcial). En LIBRO-AUTOR, Cod_Autor → ApellyNomAut, Nac_Aut (parcial).', 'PRESTAMOS(<span class="pk">Codigo_Libro, Legajo_Alumno, Num_Prest</span>, Fecha_Prestamo, Dias_Prest, Fecha_Devol), LIBRO, ALUMNO, AUTOR, LIBRO-AUTOR(<span class="pk">Codigo_Libro, Cod_Autor</span>).'],
        ['3FN', 'En LIBRO: Cod_Edit → Nomb_Edit, Ciudad_Edit, Pais_Edit (transitiva).', 'LIBRO(…, Cod_Edit) y EDITORIAL(<span class="pk">Cod_Edit</span>, Nomb_Edit, Ciudad_Edit, Pais_Edit).'],
        ['FNBC y 4FN', 'No hay determinantes que no sean candidatas ni dependencias multivaluadas.', 'Se mantiene.'],
      ])}
      ${note('En el parcial piden “normalice e indique los problemas encontrados en cada forma normal”. Escribí siempre: (1) las dependencias, (2) cuál viola qué forma y por qué, (3) las tablas resultantes con su clave. Sin las dependencias no hay justificación.', 'exam')}

      <h2>Otro caso: la planilla de consultas médicas</h2>
      <p>Una planilla con médicos (con varias especialidades en una celda), hospital, paciente, obra social y cobertura, fecha, diagnóstico, medicamentos (también varios en una celda) y precio de la consulta. Después de la 1FN (una fila por medicamento, las especialidades aparte), estas son sus dependencias. Buscá la clave y mirá qué forma viola cada una:</p>
      ${lab(1)}`,
    labs: [
      { type: 'dependencias', title: 'NewStudent: ¿2FN o 3FN?', nombre: 'NewStudent', atributos: ['stuId', 'lastName', 'major', 'credits', 'status'], dfs: ['stuId -> lastName, major, credits', 'credits -> status'] },
      { type: 'dependencias', title: 'La planilla de consultas médicas', nombre: 'CONSULTA_MEDICA', atributos: ['medico', 'med_nombre', 'med_tel', 'hospital', 'hosp_ciudad', 'hosp_director', 'paciente', 'pac_nombre', 'pac_edad', 'obra_social', 'cobertura', 'fecha', 'diagnostico', 'medicamento', 'precio'],
        dfs: ['medico -> med_nombre, med_tel, hospital', 'hospital -> hosp_ciudad, hosp_director', 'paciente -> pac_nombre, pac_edad, obra_social', 'obra_social -> cobertura', 'medico, paciente, fecha -> diagnostico, precio'] },
    ],
    exercises: [
      { title: 'Normalizar la tabla VENTA hasta 3FN', official: '2.7', level: 2,
        prompt: '<p>VENTA(nro_factura, fecha, dni_cliente, nombre_cliente, direccion_cliente, vendedor_legajo, vendedor_nombre, sucursal, cod_articulo, desc_articulo, precio_unitario, cantidad, subtotal). Dependencias: nro_factura → fecha, dni_cliente, vendedor_legajo, sucursal; dni_cliente → nombre_cliente, direccion_cliente; cod_articulo → desc_articulo, precio_unitario; vendedor_legajo → vendedor_nombre; (nro_factura, cod_articulo) → cantidad, subtotal.</p>',
        solution: { explain: `<p><strong>Clave</strong>: (nro_factura, cod_articulo) (ninguno de los dos aparece a la derecha). Está en 1FN (valores atómicos, una fila por renglón).</p>
          <p><strong>2FN</strong>: son parciales nro_factura → fecha, dni_cliente, nombre_cliente, direccion_cliente, vendedor_legajo, vendedor_nombre, sucursal y cod_articulo → desc_articulo, precio_unitario. Se separan FACTURA(nro, fecha, dni_cliente, nombre_cliente, direccion_cliente, vendedor_legajo, vendedor_nombre, sucursal), ARTICULO(codigo, descripcion, precio_unitario) y DETALLE_VENTA((nro_factura, cod_articulo), cantidad, subtotal).</p>
          <p><strong>3FN</strong>: en FACTURA hay transitivas dni_cliente → nombre, dirección y vendedor_legajo → nombre. Resultado:</p>
          ${esquema('CLIENTE(_dni, nombre, direccion)', 'VENDEDOR(_legajo, nombre)', 'ARTICULO(_codigo, descripcion, precio_unitario)', 'FACTURA(_nro, fecha, dni_cliente→CLIENTE, legajo_vendedor→VENDEDOR, sucursal)', 'DETALLE_VENTA(_nro_factura→FACTURA, _cod_articulo→ARTICULO, cantidad, subtotal)')}
          <p>Observación: subtotal = cantidad × precio es derivado; y si el precio del artículo cambia con el tiempo, conviene guardar el precio de venta en el detalle (no es redundancia: es otro dato).</p>` } },
      { title: 'La planilla de médicos sin normalizar', tag: 'Ejercicio de clase, resuelto por el grupo de Daniel Escalante', level: 3,
        prompt: `<p>MEDICOS(medico_id, medico_nombre, especialidades, telefono_medico, hospital_nombre, hospital_ciudad, hospital_director, paciente_id, paciente_nombre, paciente_edad, paciente_obra_social, os_cobertura%, fecha_consulta, diagnostico, medicamentos, precio_consulta). Ejemplo de fila: 1, Dr. Ramírez, “Cardiología, Clínica Médica”, 381-555-0101, Hospital del Norte, Tucumán, Dr. Vega, 101, Ana López, 45, OSDE, 70 %, 2024-03-10, Hipertensión, “Enalapril, Aspirina”, $8.000. Normalice hasta 3FN.</p>`,
        hints: ['Hay dos atributos multivaluados disfrazados en una celda.', 'La edad del paciente es derivada: conviene guardar la fecha de nacimiento.'],
        solution: { explain: `<p><strong>1FN</strong>: “especialidades” y “medicamentos” no son atómicos (columnas disfrazadas). Se separan: ESPECIALIDAD_MEDICO(medico_id, id_especialidad) y una fila por medicamento recetado.</p>
          <p><strong>Dependencias</strong>: medico_id → nombre, teléfono, hospital; hospital → ciudad, director; paciente_id → nombre, edad, obra_social; obra_social → cobertura; (medico_id, paciente_id, fecha) → diagnóstico, precio. Clave de la planilla: (medico_id, paciente_id, fecha, medicamento).</p>
          <p><strong>2FN</strong>: los datos del médico, del paciente y de la consulta dependen de partes de la clave → MEDICO, PACIENTE, CONSULTA y CONSULTA_MEDICAMENTO. <strong>3FN</strong>: hospital → ciudad, director y obra_social → cobertura son transitivas → HOSPITAL y OBRA_SOCIAL.</p>
          ${esquema('HOSPITAL(_id_hospital, nombre, ciudad, director)', 'MEDICO(_id_medico, nombre, telefono, id_hospital→HOSPITAL)', 'ESPECIALIDAD(_id_especialidad, nombre)', 'ESPECIALIDAD_MEDICO(_id_medico→MEDICO, _id_especialidad→ESPECIALIDAD)', 'OBRA_SOCIAL(_id_os, nombre, cobertura)', 'PACIENTE(_id_paciente, nombre, fecha_nac, id_os→OBRA_SOCIAL)', 'CONSULTA(_id_consulta, id_medico→MEDICO, id_paciente→PACIENTE, fecha, diagnostico, precio)', 'MEDICAMENTO(_id_medicamento, nombre)', 'CONSULTA_MEDICAMENTO(_id_consulta→CONSULTA, _id_medicamento→MEDICAMENTO)')}
          <p>Diferencias con la resolución del grupo: ellos ligaron los medicamentos al <em>diagnóstico</em> (DIAGNOSTICO_MEDICAMENTO), lo que supone que un mismo diagnóstico siempre lleva los mismos remedios; si dos pacientes con bronquitis reciben medicación distinta, hay que ligarlos a la <em>consulta</em>, como acá. Y la edad se reemplaza por fecha de nacimiento, porque es derivada.</p>` } },
      { title: 'Normalizar PEDIDO_PROVEEDOR', official: '2.9', level: 3,
        prompt: '<p>PEDIDO_PROVEEDOR(nro_pedido, fecha, empleado_legajo, empleado_nombre, sector_empleado, proveedor_cuit, proveedor_razon, proveedor_telefono, rubro, cod_articulo, desc_articulo, precio_cotizado, cantidad, cod_deposito, desc_deposito, nro_remito, fecha_remito, cantidad_recibida). DFs principales: nro_pedido → fecha, empleado_legajo, proveedor_cuit; empleado_legajo → empleado_nombre, sector_empleado; proveedor_cuit → proveedor_razon, proveedor_telefono, rubro; cod_articulo → desc_articulo, precio_cotizado. Normalice hasta 3FN.</p>',
        hints: ['Completá las dependencias que faltan: cod_deposito → desc_deposito; nro_remito → fecha_remito; (nro_pedido, cod_articulo) → cantidad, cod_deposito, nro_remito, cantidad_recibida.', '¿El precio cotizado depende solo del artículo? Discutilo.'],
        solution: { explain: `<p>Clave: (nro_pedido, cod_articulo). Parciales: lo que depende de nro_pedido y de cod_articulo. Transitivas: empleado y proveedor dentro del pedido; depósito y remito dentro del detalle.</p>
          ${esquema('EMPLEADO(_legajo, nombre, sector)', 'PROVEEDOR(_cuit, razon_social, telefono, rubro)', 'ARTICULO(_codigo, descripcion, precio_cotizado)', 'DEPOSITO(_codigo, descripcion)', 'REMITO(_numero, fecha)', 'PEDIDO(_numero, fecha, legajo→EMPLEADO, cuit→PROVEEDOR)', 'DETALLE_PEDIDO(_nro_pedido→PEDIDO, _cod_articulo→ARTICULO, cantidad, cod_deposito→DEPOSITO, nro_remito→REMITO, cantidad_recibida)')}
          <p>Siete tablas, como pide el TP. Crítica: el precio cotizado en realidad depende del proveedor y del artículo (y de la fecha): sería más fiel (cuit, cod_articulo) → precio_cotizado, en una tabla COTIZACION. El TP lo simplifica.</p>` } },
    ],
    quiz: [
      { q: 'Una relación con clave de un solo atributo, que está en 1FN:', o: ['Está automáticamente en 2FN', 'Está automáticamente en 3FN', 'No puede estar en 2FN', 'Viola necesariamente la 3FN'], a: 0, e: 'Sin clave compuesta no puede haber dependencias parciales.' },
      { q: 'La 2FN elimina las dependencias:', o: ['Parciales', 'Transitivas', 'Multivaluadas', 'De combinación'], a: 0, e: 'La 3FN elimina las transitivas; la 4FN, las multivaluadas.' },
      { q: 'stuId → credits y credits → status en NewStudent viola:', o: ['La 3FN', 'La 2FN', 'La 1FN', 'Ninguna forma normal'], a: 0, e: 'status depende transitivamente de la clave.' },
      { q: 'Un campo “teléfonos” con “4211234, 4215678” viola:', o: ['La 1FN', 'La 2FN', 'La 3FN', 'La FNBC'], a: 0, e: 'No es atómico.' },
      { q: 'Al resolver una dependencia transitiva B → C:', o: ['Se crea una relación (B, C) y B queda también en la original', 'Se borra B de la relación original', 'Se agrega C a la clave', 'Se une la relación con su original'], a: 0, e: 'El determinante queda como clave foránea.' },
      { q: '“La clave, toda la clave y nada más que la clave” resume:', o: ['1FN, 2FN y 3FN', 'FNBC, 4FN y 5FN', 'Integridad de entidad, referencial y de dominio', 'Superclave, candidata y primaria'], a: 0, e: 'Depender de la clave (1FN), de toda (2FN) y de nada más (3FN).' },
    ],
    sources: [{ title: 'Diapositivas Unidad VI, parte I', ref: 'Gestión de Datos 2024', points: ['Definiciones de 1FN, 2FN y 3FN con los ejemplos NewStu, NewClass y NewStudent.'] },
      { title: 'Ejemplo de normalización', ref: 'Cátedra Gestión de Datos', points: ['Tabla PRESTAMOS de la biblioteca normalizada hasta 4FN.'] }],
  },
);
export default L;
