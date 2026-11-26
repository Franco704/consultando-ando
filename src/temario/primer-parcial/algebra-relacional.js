/* Unidad V: álgebra relacional. Diapositivas "Unidad V - Álgebra Relacional" (2025) y TP 2, parte 1. */
import { note, def, table, lab, sql } from '../redaccion.js';
import * as A from '../../motor/algebra.js';

// Las relaciones de estudio de las diapositivas (con datos propios del mismo esquema)
const ESTUDIANTE = { cols: ['eid', 'nombre', 'especialidad', 'grado'], rows: [[100, 'Juárez', 'Administración', 4], [150, 'Ibarra', 'Contabilidad', 2], [200, 'Lemir', 'Sistemas', 5], [250, 'Tejerizo', 'Administración', 3]] };
const INSCRIPCION = { cols: ['nro_estudiante', 'clase', 'posicion'], rows: [[100, 'BD-101', 1], [200, 'BD-101', 2], [200, 'SO-201', 1]] };
const JUNIOR = { cols: ['eid', 'nombre', 'especialidad'], rows: [[150, 'Ibarra', 'Contabilidad'], [250, 'Tejerizo', 'Administración'], [300, 'Paz', 'Sistemas']] };
const HONOR = { cols: ['eid', 'nombre', 'especialidad'], rows: [[100, 'Juárez', 'Administración'], [250, 'Tejerizo', 'Administración']] };
const EMP_PROY = { cols: ['dni', 'num_proy'], rows: [[12345789, 1], [12345789, 2], [33444555, 1], [33444555, 2], [33444555, 3], [27111222, 1], [40555666, 2]] };
const PROY_PEREZ = { cols: ['num_proy'], rows: [[1], [2]] };

const L = [];
L.push(
  {
    id: 'operadores-unarios-y-conjuntos',
    module: 'm7',
    title: 'Selección, proyección y operaciones de conjuntos',
    keywords: 'álgebra relacional operador selección sigma σ proyección pi π unión ∪ diferencia − intersección ∩ compatibilidad unión grado dominio unario binario básico derivado cerrada',
    tldr: 'El <mark>álgebra relacional</mark> es un lenguaje formal de operadores que toman relaciones y devuelven una relación: es <strong>cerrada</strong>, así que las operaciones se anidan. La <strong>selección σ</strong> filtra filas por una condición; la <strong>proyección π</strong> elige columnas (y elimina duplicados). <strong>Unión ∪, diferencia − e intersección ∩</strong> exigen relaciones <strong>compatibles</strong>: mismo grado y dominios compatibles.',
    goals: ['Definir el álgebra relacional y explicar por qué es cerrada.', 'Clasificar los operadores en unarios y binarios, básicos y derivados.', 'Aplicar σ, π, ∪, − y ∩ y escribir su equivalente en SQL.', 'Verificar la compatibilidad de unión.'],
    body: `
      <h2>Qué es</h2>
      ${def('Álgebra relacional', 'Conjunto de operaciones que describen paso a paso cómo calcular una respuesta sobre las relaciones, componiendo un lenguaje formal basado en operadores. Tanto los operandos como los resultados son relaciones, por lo que la salida de una operación puede ser la entrada de otra.', 'Diapositivas de la cátedra.')}
      <p>Es un álgebra <strong>cerrada</strong>: el resultado siempre es una relación. Y como las relaciones son conjuntos de tuplas, valen las operaciones de conjuntos.</p>
      ${table(['Operador', 'Símbolo', 'Unario o binario', 'Básico o derivado'], [
        ['Selección', 'σ', 'Unario', 'Básico'], ['Proyección', 'π', 'Unario', 'Básico'], ['Unión', '∪', 'Binario', 'Básico'], ['Diferencia', '−', 'Binario', 'Básico'], ['Producto cartesiano', '×', 'Binario', 'Básico'],
        ['Intersección', '∩', 'Binario', 'Derivado: R ∩ S = R − (R − S)'], ['Join', '⋈', 'Binario', 'Derivado: σ(R × S)'], ['Cociente', '÷', 'Binario', 'Derivado'],
      ])}
      ${note('La tabla de la diapositiva marca la DIFERENCIA como derivada y la INTERSECCIÓN como básica, pero la misma diapositiva define la intersección como R − (R − S), que usa la diferencia. En la teoría de Codd los cinco básicos son σ, π, ∪, − y ×. Si en el parcial te piden clasificarlos, usá esta tabla y, si querés, mencioná la definición de la intersección como prueba.', 'warn')}

      <h2>Selección σ</h2>
      <p>Extrae las <strong>tuplas</strong> que satisfacen una condición: <code>σ<sub>condición</sub>(R)</code>. El grado no cambia; la cardinalidad puede bajar. En SQL es el <code>WHERE</code>.</p>
      <h2>Proyección π</h2>
      <p>Extrae <strong>atributos</strong> (columnas): <code>π<sub>lista</sub>(R)</code>. Como el resultado es una relación, se eliminan las tuplas repetidas. En SQL es la lista del <code>SELECT</code>, con <code>DISTINCT</code> para ser fiel al álgebra.</p>
      <h2>Unión, diferencia e intersección</h2>
      <ul>
        <li><strong>R ∪ S</strong>: las tuplas de R más las de S, sin duplicados (en SQL, <code>UNION</code>).</li>
        <li><strong>R − S</strong>: las de R que no están en S (en SQL, <code>EXCEPT</code>; Oracle usa <code>MINUS</code>).</li>
        <li><strong>R ∩ S</strong>: las que están en las dos (<code>INTERSECT</code>).</li>
      </ul>
      <p>Las tres exigen <strong>compatibilidad de unión</strong>: el mismo número de atributos (grado) y dominios compatibles columna a columna, en el mismo orden.</p>
      ${lab(0)}`,
    labs: [
      { type: 'algebra', title: 'Operadores unarios y de conjuntos', relaciones: { ESTUDIANTE, JUNIOR, HONOR },
        ops: [
          { label: 'σ especialidad = Administración', expr: 'σ<sub>especialidad = "Administración"</sub>(ESTUDIANTE)', f: (R) => A.sel(R.ESTUDIANTE, (t) => t.especialidad === 'Administración'), sql: "SELECT * FROM estudiante WHERE especialidad = 'Administración';" },
          { label: 'π nombre, especialidad', expr: 'π<sub>nombre, especialidad</sub>(ESTUDIANTE)', f: (R) => A.proy(R.ESTUDIANTE, ['nombre', 'especialidad']), sql: 'SELECT DISTINCT nombre, especialidad FROM estudiante;' },
          { label: 'π especialidad', expr: 'π<sub>especialidad</sub>(ESTUDIANTE)', f: (R) => A.proy(R.ESTUDIANTE, ['especialidad']), nota: 'Hay cuatro estudiantes pero tres especialidades: la proyección eliminó el duplicado de Administración. El SELECT sin DISTINCT devolvería cuatro filas.' },
          { label: 'σ y π combinados', expr: 'π<sub>nombre</sub>(σ<sub>grado ≥ 4</sub>(ESTUDIANTE))', f: (R) => A.proy(A.sel(R.ESTUDIANTE, (t) => t.grado >= 4), ['nombre']), nota: 'Se lee de adentro hacia afuera: primero se filtran las filas, después se eligen las columnas.' },
          { label: 'JUNIOR ∪ HONOR', expr: 'JUNIOR ∪ HONOR', f: (R) => A.union(R.JUNIOR, R.HONOR), nota: 'Tejerizo está en las dos y aparece una sola vez.', sql: 'SELECT * FROM junior UNION SELECT * FROM honor;' },
          { label: 'JUNIOR − HONOR', expr: 'JUNIOR − HONOR', f: (R) => A.dif(R.JUNIOR, R.HONOR), nota: 'La diferencia no es conmutativa: HONOR − JUNIOR daría Juárez.' },
          { label: 'JUNIOR ∩ HONOR', expr: 'JUNIOR ∩ HONOR = JUNIOR − (JUNIOR − HONOR)', f: (R) => A.inter(R.JUNIOR, R.HONOR) },
          { label: 'ESTUDIANTE ∪ JUNIOR', expr: 'ESTUDIANTE ∪ JUNIOR', f: (R) => A.union(R.ESTUDIANTE, R.JUNIOR) },
        ] },
    ],
    quiz: [
      { q: 'Que el álgebra relacional sea cerrada significa que:', o: ['El resultado de toda operación es una relación, así que se pueden anidar', 'Solo opera sobre relaciones sin valores NULL', 'No se le pueden agregar operadores nuevos', 'Cada operador usa exactamente dos relaciones'], a: 0, e: 'Como en la aritmética: la salida de una operación puede ser entrada de otra.' },
      { q: 'La proyección π elimina:', o: ['Columnas no pedidas y tuplas repetidas', 'Solo las filas que no cumplen la condición', 'Las tuplas de la segunda relación', 'Los valores NULL'], a: 0, e: 'El resultado es un conjunto: sin duplicados.' },
      { q: 'Para que R ∪ S sea válida, R y S deben:', o: ['Tener el mismo grado y dominios compatibles', 'Tener la misma cardinalidad', 'Tener la misma clave primaria', 'Estar relacionadas por una clave foránea'], a: 0, e: 'Compatibilidad de unión.' },
      { q: 'σ es equivalente en SQL a:', o: ['La cláusula WHERE', 'La lista de columnas del SELECT', 'La cláusula GROUP BY', 'El operador UNION'], a: 0, e: 'π corresponde a la lista del SELECT.' },
      { q: 'La intersección puede definirse como:', o: ['R − (R − S)', 'R ∪ (R − S)', '(R × S) − R', 'σ(R) ∪ σ(S)'], a: 0, e: 'Por eso es un operador derivado.' },
      { q: 'Si JUNIOR tiene 3 tuplas, HONOR 2 y comparten 1, la unión tiene:', o: ['4 tuplas', '5 tuplas', '6 tuplas', '1 tupla'], a: 0, e: '3 + 2 − 1 repetida.' },
    ],
    sources: [{ title: 'Diapositivas Unidad V: Álgebra Relacional', ref: 'Gestión de Datos 2025', points: ['Definición, especificaciones, tipificación y listado de operadores.', 'Selección, proyección, unión, diferencia e intersección con ESTUDIANTE, JUNIOR y ESTUDIANTE-HONOR.'] }],
  },
  {
    id: 'producto-join-cociente',
    module: 'm7',
    title: 'Producto, join y cociente',
    keywords: 'producto cartesiano × join ⋈ equijoin natural theta outer left right full externo cociente división ÷ todos los proyectos grado cardinalidad',
    tldr: 'El <mark>producto R × S</mark> combina cada tupla de R con cada una de S: grado(R) + grado(S) columnas y card(R) × card(S) filas. El <strong>join</strong> es un producto seguido de una selección (y a veces una proyección): <strong>equijoin</strong> si iguala, <strong>natural</strong> si además deja una sola copia de las columnas comunes, <strong>theta</strong> con cualquier comparación, y <strong>externo</strong> (left, right, full) si conserva las tuplas sin pareja con NULL. El <strong>cociente R ÷ S</strong> responde las preguntas con <mark>“todos”</mark>.',
    goals: ['Calcular grado y cardinalidad de un producto.', 'Construir un join como σ(R × S) y distinguir equijoin, natural, theta y externos.', 'Resolver consultas con “todos” usando el cociente.', 'Escribir el cociente con operadores básicos.'],
    body: `
      <h2>Producto cartesiano</h2>
      ${def('Producto', 'La concatenación de cada tupla de una relación con cada tupla de la segunda relación.', 'Diapositivas de la cátedra.')}
      <p class="formula">grado(A × B) = grado(A) + grado(B) &nbsp;&nbsp; card(A × B) = card(A) × card(B)</p>
      <p>ESTUDIANTE (4 atributos, 4 tuplas) × INSCRIPCION (3 atributos, 3 tuplas) da 7 atributos y 12 tuplas, la mayoría sin sentido (un estudiante pegado a la inscripción de otro).</p>

      <h2>Join</h2>
      <p>El operador más usado para combinar tablas. A diferencia del producto, exige una <strong>condición de coincidencia</strong>. Es derivado:</p>
      ${table(['Paso', 'Operación'], [['1', 'Producto A × B.'], ['2', 'Selección según la condición de enlace.'], ['3', 'Proyección para quitar columnas repetidas (opcional).']])}
      ${table(['Tipo', 'Qué hace', 'SQL'], [
        ['Theta-join ⋈<sub>θ</sub>', 'Condición con cualquier comparación (&lt;, &gt;, ≠, ≤…).', '<code>JOIN … ON a.x &lt; b.y</code>'],
        ['Equijoin', 'Theta-join con igualdad. Quedan las dos columnas comparadas.', '<code>JOIN … ON a.x = b.x</code>'],
        ['Join natural ⋈', 'Iguala las columnas de igual nombre y deja una sola copia.', '<code>NATURAL JOIN</code>'],
        ['Externo izquierdo ⟕', 'Todas las tuplas de la izquierda; las sin pareja, con NULL.', '<code>LEFT JOIN</code>'],
        ['Externo derecho ⟖', 'Todas las de la derecha.', '<code>RIGHT JOIN</code>'],
        ['Externo completo ⟗', 'Todas las de las dos.', '<code>FULL JOIN</code>'],
      ])}
      ${lab(0)}

      <h2>Cociente</h2>
      <p>Dadas R con atributos A ∪ B y S con atributos B, <strong>R ÷ S</strong> da las tuplas a (sobre A) tales que, <strong>para toda</strong> tupla b de S, la combinación ab está en R. Es la respuesta a “¿qué empleados trabajan en <em>todos</em> los proyectos de Pérez?”.</p>
      <p>Es derivado: se puede escribir con operadores básicos.</p>
      <p class="formula">T1 = π<sub>A</sub>(R)<br>T2 = π<sub>A</sub>((T1 × S) − R) &nbsp;&nbsp;← los candidatos a los que les falta alguna combinación<br>R ÷ S = T1 − T2</p>
      ${lab(1)}
      ${note('Palabra clave en el enunciado: “todos”, “cada uno”, “en todas”. Si aparece, es una división. En SQL no hay operador: se simula con doble NOT EXISTS o con GROUP BY … HAVING COUNT(DISTINCT …) = (SELECT COUNT(*) …). Lo ves en la Unidad VII.', 'exam')}`,
    labs: [
      { type: 'algebra', title: 'Producto y join', relaciones: { ESTUDIANTE, INSCRIPCION },
        ops: [
          { label: 'ESTUDIANTE × INSCRIPCION', expr: 'ESTUDIANTE × INSCRIPCION', f: (R) => A.prod(R.ESTUDIANTE, R.INSCRIPCION, 'ESTUDIANTE', 'INSCRIPCION'), nota: '4 + 3 = 7 atributos y 4 × 3 = 12 tuplas.' },
          { label: 'Equijoin', expr: 'σ<sub>eid = nro_estudiante</sub>(ESTUDIANTE × INSCRIPCION)', f: (R) => A.theta(R.ESTUDIANTE, R.INSCRIPCION, (t) => t.eid === t.nro_estudiante), nota: 'Solo tres tuplas tienen sentido. Quedan las dos columnas iguales (eid y nro_estudiante).', sql: 'SELECT * FROM estudiante e JOIN inscripcion i ON e.eid = i.nro_estudiante;' },
          { label: 'Join natural (proyectado)', expr: 'π<sub>eid, nombre, especialidad, grado, clase, posicion</sub>(σ<sub>eid = nro_estudiante</sub>(ESTUDIANTE × INSCRIPCION))', f: (R) => A.proy(A.theta(R.ESTUDIANTE, R.INSCRIPCION, (t) => t.eid === t.nro_estudiante), ['eid', 'nombre', 'especialidad', 'grado', 'clase', 'posicion']), nota: 'La proyección quita la columna redundante: es lo que la cátedra llama JOIN NATURAL.' },
          { label: 'Left outer join', expr: 'ESTUDIANTE ⟕<sub>eid = nro_estudiante</sub> INSCRIPCION', f: (R) => A.izquierdo(R.ESTUDIANTE, { cols: ['eid', 'clase', 'posicion'], rows: R.INSCRIPCION.rows }), nota: 'Ibarra y Tejerizo no están inscriptos: aparecen igual, con NULL en las columnas de la inscripción.', sql: 'SELECT * FROM estudiante e LEFT JOIN inscripcion i ON e.eid = i.nro_estudiante;' },
          { label: 'Theta-join (<)', expr: 'ESTUDIANTE ⋈<sub>eid &lt; nro_estudiante</sub> INSCRIPCION', f: (R) => A.theta(R.ESTUDIANTE, R.INSCRIPCION, (t) => t.eid < t.nro_estudiante), nota: 'Una condición que no es igualdad: raro en la práctica, pero es un join válido.' },
        ] },
      { type: 'algebra', title: 'El cociente de las diapositivas', intro: 'EMP_PROY dice qué empleado trabaja en qué proyecto. PROY_PEREZ son los proyectos del empleado Pérez (DNI 12345789).', relaciones: { EMP_PROY, PROY_PEREZ },
        ops: [
          { label: 'T1 = π dni (EMP_PROY)', expr: 'T1 = π<sub>dni</sub>(EMP_PROY)', f: (R) => A.proy(R.EMP_PROY, ['dni']), nota: 'Los candidatos: todos los empleados.' },
          { label: 'T1 × PROY_PEREZ', expr: 'T1 × PROY_PEREZ', f: (R) => A.prod(A.proy(R.EMP_PROY, ['dni']), R.PROY_PEREZ), nota: 'Lo que tendría que estar en EMP_PROY si todos trabajaran en los dos proyectos.' },
          { label: '(T1 × S) − R', expr: '(T1 × PROY_PEREZ) − EMP_PROY', f: (R) => A.dif(A.prod(A.proy(R.EMP_PROY, ['dni']), R.PROY_PEREZ), R.EMP_PROY), nota: 'Las combinaciones que faltan: 27111222 no está en el 2 y 40555666 no está en el 1.' },
          { label: 'T2 = π dni (lo que falta)', expr: 'T2 = π<sub>dni</sub>((T1 × PROY_PEREZ) − EMP_PROY)', f: (R) => A.proy(A.dif(A.prod(A.proy(R.EMP_PROY, ['dni']), R.PROY_PEREZ), R.EMP_PROY), ['dni']) },
          { label: 'EMP_PROY ÷ PROY_PEREZ', expr: 'EMP_PROY ÷ PROY_PEREZ = T1 − T2', f: (R) => A.cociente(R.EMP_PROY, R.PROY_PEREZ), nota: 'Pérez y 33444555 trabajan en todos los proyectos de Pérez. Que 33444555 tenga además el proyecto 3 no importa.' },
        ] },
    ],
    exercises: [
      { title: 'Tipos de join y compatibilidad', official: '2.1', level: 1,
        prompt: '<p>(3) ¿Qué requisitos de compatibilidad exige la unión? (4) Explique join natural, theta-join y equijoin.</p>',
        solution: { explain: '<p>(3) Mismo grado, dominios compatibles en las columnas correspondientes y el mismo orden de atributos. (4) <strong>Natural</strong>: combina por los atributos de igual nombre y dominio y deja una sola copia. <strong>Theta</strong>: usa una condición con cualquier operador de comparación (&lt;, &gt;, =, ≠, ≤, ≥). <strong>Equijoin</strong>: caso especial del theta con igualdad; conserva las dos columnas comparadas.</p>' } },
    ],
    quiz: [
      { q: 'Si A tiene grado 4 y 5 tuplas y B tiene grado 2 y 3 tuplas, A × B tiene:', o: ['Grado 6 y 15 tuplas', 'Grado 8 y 8 tuplas', 'Grado 6 y 8 tuplas', 'Grado 8 y 15 tuplas'], a: 0, e: 'Grados se suman; cardinalidades se multiplican.' },
      { q: 'El join es un operador derivado porque equivale a:', o: ['Una selección sobre un producto, con una proyección opcional', 'Una unión seguida de una diferencia', 'Una proyección sobre una intersección', 'Un cociente seguido de un producto'], a: 0, e: 'σ(A × B), y π para quitar columnas repetidas.' },
      { q: '¿Qué join conserva las tuplas de la relación izquierda que no tienen pareja?', o: ['El externo izquierdo (LEFT JOIN)', 'El equijoin', 'El join natural', 'El theta-join'], a: 0, e: 'Completa con NULL las columnas de la derecha.' },
      { q: '“Proveedores que vendieron todos los artículos de Electricidad” se resuelve con:', o: ['El cociente', 'La intersección', 'El producto cartesiano', 'La unión'], a: 0, e: 'La palabra “todos” indica división.' },
      { q: 'La diferencia entre equijoin y join natural es que el natural:', o: ['Deja una sola copia de las columnas comparadas', 'Admite cualquier operador de comparación', 'Conserva las tuplas sin pareja', 'No necesita columnas en común'], a: 0, e: 'El equijoin conserva las dos columnas iguales.' },
    ],
    sources: [{ title: 'Diapositivas Unidad V', ref: 'Gestión de Datos 2025', points: ['Producto, join (equijoin, natural, externos), cociente con Empleado_Proyecto ÷ Proyecto_Perez.'] }],
  },
  {
    id: 'consultas-en-algebra',
    module: 'm7',
    title: 'Consultas en álgebra y en SQL',
    keywords: 'consultas álgebra relacional SQL equivalencia expresión árbol selección conjuntiva división empleados departamento proyecto proveedor rubro artículo orden de compra TP 2',
    tldr: 'Para escribir una consulta en álgebra: <strong>identificá las tablas</strong>, <strong>combinalas con ⋈</strong> por sus claves, <strong>filtrá con σ</strong> y <strong>proyectá con π</strong> lo pedido. “Que no tienen” es una <mark>diferencia</mark>; “todos”, un <mark>cociente</mark>. Cada expresión tiene su SQL equivalente, y podés comprobarla en la base de la empresa.',
    goals: ['Escribir consultas del TP 2 en álgebra relacional.', 'Traducirlas a SQL y verificarlas sobre datos reales.', 'Aplicar equivalencias, como σ<sub>A∧B</sub>(R) = σ<sub>A</sub>(σ<sub>B</sub>(R)).'],
    body: `
      <h2>El esquema del TP 2</h2>
      <p>EMPLEADO(dni, nombre, apellido, fecha_nac, salario, depto_id), DEPARTAMENTO(id, nombre, ubicacion, gerente_dni), PROYECTO(id, nombre, presupuesto, fecha_inicio, depto_id), ASIGNACION(empleado_dni, proyecto_id, horas, rol), PROVEEDOR, RUBRO, ARTICULO, ORDEN_COMPRA y DETALLE_OC. Está cargado en la <a href="#/consola/empresa">consola</a> como base “empresa”.</p>

      <h2>Receta</h2>
      <ol>
        <li>¿Qué tablas tienen los datos? Si son varias, ⋈ por las claves.</li>
        <li>¿Qué condición? σ (con ∧ para “y”, ∨ para “o”).</li>
        <li>¿Qué columnas piden? π al final.</li>
        <li>¿“No tienen”, “nunca”? Diferencia: todos − los que sí.</li>
        <li>¿“Todos”? Cociente.</li>
      </ol>

      <h2>Del álgebra al SQL, con datos</h2>
      <p><strong>Departamentos sin proyectos</strong>: <code>π<sub>id</sub>(DEPARTAMENTO) − π<sub>depto_id</sub>(PROYECTO)</code></p>
      ${lab(0)}
      <p><strong>Empleados que ganan más que el gerente de su departamento</strong>: hay que usar EMPLEADO dos veces (una como gerente). En álgebra se renombra: <code>π<sub>e.dni</sub>(σ<sub>e.salario &gt; g.salario</sub>(EMPLEADO e ⋈<sub>e.depto_id = d.id</sub> DEPARTAMENTO d ⋈<sub>d.gerente_dni = g.dni</sub> EMPLEADO g))</code></p>
      ${lab(1)}
      <p><strong>Empleados asignados a todos los proyectos de IT</strong>: <code>π<sub>empleado_dni, proyecto_id</sub>(ASIGNACION) ÷ π<sub>id</sub>(σ<sub>nombre = "IT"</sub>(DEPARTAMENTO) ⋈ PROYECTO)</code> (renombrando id como proyecto_id).</p>
      ${lab(2)}

      <h2>Una equivalencia útil</h2>
      <p><code>σ<sub>A ∧ B</sub>(R) = σ<sub>A</sub>(σ<sub>B</sub>(R)) = σ<sub>B</sub>(σ<sub>A</sub>(R))</code>. Demostración: una tupla t está en el lado izquierdo si y solo si cumple A y cumple B; en el derecho, si cumple B (pasa el primer filtro) y además cumple A (pasa el segundo). Es la misma condición. Por eso el optimizador puede aplicar primero la condición más selectiva, o empujar las selecciones debajo de los joins para achicar las relaciones antes de combinarlas.</p>

      <h2>Renombrar: ρ</h2>
      <p><code>ρ<sub>nuevo</sub>(R)</code> cambia el nombre de una relación, y <code>ρ<sub>R(a1, …, an)</sub>(S)</code> el de sus atributos. Hace falta para combinar una tabla consigo misma (el gerente es otro EMPLEADO) y para que dos relaciones queden compatibles antes de una unión o un cociente. En SQL es el alias: <code>FROM empleado e JOIN empleado g …</code>.</p>

      <h2>Push-down y antipatrones del álgebra</h2>
      <p><strong>Push-down</strong>: aplicar las selecciones y proyecciones lo antes posible, antes de los productos y joins grandes, para que lo que se combina sea chico. <code>π<sub>nombre</sub>(ESTUDIANTE ⋈ σ<sub>materia = 'BD'</sub>(INSCRIPCION))</code> es mejor que filtrar después del join.</p>
      <ul>
        <li>Ignorar la compatibilidad de unión (unir relaciones de distinto grado o dominio).</li>
        <li>Confundir join con producto: un <code>FROM a, b</code> sin condición es un producto cartesiano.</li>
        <li>Pensar fila por fila, como en un programa imperativo, en lugar de pensar en conjuntos.</li>
      </ul>`,
    labs: [
      { type: 'sql', base: 'empresa', title: 'Departamentos que no tienen proyectos', consigna: '<p>Traducí la diferencia a SQL (con <code>EXCEPT</code> o con <code>NOT IN</code>). Mostrá id y nombre.</p>',
        inicial: 'SELECT d.id, d.nombre\nFROM departamento d\nWHERE ',
        solucion: 'SELECT d.id, d.nombre\nFROM departamento d\nWHERE d.id NOT IN (SELECT depto_id FROM proyecto);' },
      { type: 'sql', base: 'empresa', title: 'Ganan más que su gerente', consigna: '<p>Mostrá dni, nombre, apellido y salario de los empleados que ganan más que el gerente de su departamento.</p>',
        inicial: 'SELECT e.dni, e.nombre, e.apellido, e.salario\nFROM empleado e\nJOIN departamento d ON e.depto_id = d.id\n',
        solucion: 'SELECT e.dni, e.nombre, e.apellido, e.salario\nFROM empleado e\nJOIN departamento d ON e.depto_id = d.id\nJOIN empleado g ON d.gerente_dni = g.dni\nWHERE e.salario > g.salario;' },
      { type: 'sql', base: 'empresa', title: 'Asignados a todos los proyectos de IT', consigna: '<p>Simulá el cociente: contá en cuántos proyectos de IT está cada empleado y quedate con los que están en todos.</p>',
        solucion: "SELECT a.empleado_dni\nFROM asignacion a\nWHERE a.proyecto_id IN (SELECT p.id FROM proyecto p JOIN departamento d ON p.depto_id = d.id WHERE d.nombre = 'IT')\nGROUP BY a.empleado_dni\nHAVING COUNT(DISTINCT a.proyecto_id) = (SELECT COUNT(*) FROM proyecto p JOIN departamento d ON p.depto_id = d.id WHERE d.nombre = 'IT');" },
    ],
    exercises: [
      { title: 'Consultas básicas en álgebra y SQL', official: '2.2', level: 1,
        prompt: '<p>Escriba en álgebra relacional y en SQL: (a) empleados del departamento Ventas con salario mayor a 50000; (b) nombres y apellidos de todos los empleados; (c) proveedores de Tucumán o Salta; (d) artículos del rubro Electricidad con stock mayor a 100; (e) departamentos que no tienen proyectos.</p>',
        solution: { explain: `<ol>
          <li>π<sub>dni, nombre, apellido, salario</sub>(σ<sub>d.nombre = "Ventas" ∧ salario &gt; 50000</sub>(EMPLEADO ⋈<sub>depto_id = id</sub> DEPARTAMENTO))</li>
          <li>π<sub>nombre, apellido</sub>(EMPLEADO)</li>
          <li>σ<sub>provincia = "Tucumán" ∨ provincia = "Salta"</sub>(PROVEEDOR)</li>
          <li>π<sub>codigo, descripcion, stock</sub>(σ<sub>r.nombre = "Electricidad" ∧ stock &gt; 100</sub>(ARTICULO ⋈<sub>rubro_id = id</sub> RUBRO))</li>
          <li>π<sub>id</sub>(DEPARTAMENTO) − π<sub>depto_id</sub>(PROYECTO)</li></ol>
          ${sql(`SELECT e.dni, e.nombre, e.apellido, e.salario
FROM empleado e JOIN departamento d ON e.depto_id = d.id
WHERE d.nombre = 'Ventas' AND e.salario > 50000;

SELECT DISTINCT nombre, apellido FROM empleado;

SELECT * FROM proveedor WHERE provincia IN ('Tucumán', 'Salta');

SELECT a.codigo, a.descripcion, a.stock
FROM articulo a JOIN rubro r ON a.rubro_id = r.id
WHERE r.nombre = 'Electricidad' AND a.stock > 100;

SELECT id FROM departamento
EXCEPT
SELECT depto_id FROM proyecto;`)}
          <p>Ojo: en (e), la solución del TP con <code>NOT IN</code> falla si algún depto_id de PROYECTO es NULL (devuelve vacío). <code>EXCEPT</code> o <code>NOT EXISTS</code> no tienen ese problema.</p>` } },
      { title: 'Artículos pedidos en todas las órdenes de compra', official: '2.3', level: 3,
        prompt: '<p>(e) Artículos pedidos en TODAS las órdenes de compra, en álgebra y en SQL. Revise la solución del TP: <code>π(articulo_codigo)(DETALLE_OC) ÷ π(numero)(ORDEN_COMPRA)</code>. ¿Es correcta?</p>',
        solution: { explain: `<p>La expresión del TP tiene un error de esquema: para dividir, el dividendo tiene que tener los atributos del divisor. π<sub>articulo_codigo</sub>(DETALLE_OC) tiene una sola columna y no contiene “número de orden”. Correcto:</p>
          <p class="formula">π<sub>articulo_codigo, orden_numero</sub>(DETALLE_OC) ÷ ρ<sub>orden_numero ← numero</sub>(π<sub>numero</sub>(ORDEN_COMPRA))</p>
          ${sql(`SELECT articulo_codigo
FROM detalle_oc
GROUP BY articulo_codigo
HAVING COUNT(DISTINCT orden_numero) = (SELECT COUNT(*) FROM orden_compra);`)}
          <p>Este tipo de corrección (“¿la IA usa bien la división?”) es lo que pide el ejercicio 5 del TP.</p>` } },
      { title: 'Proveedores que vendieron todos los artículos de Electricidad', official: '2.4', level: 3,
        prompt: '<p>(c) Use la división para obtener los proveedores que vendieron todos los artículos del rubro Electricidad.</p>',
        solution: { explain: `<p class="formula">R = π<sub>proveedor_cuit, articulo_codigo</sub>(ORDEN_COMPRA ⋈<sub>numero = orden_numero</sub> DETALLE_OC)<br>S = ρ<sub>articulo_codigo ← codigo</sub>(π<sub>codigo</sub>(σ<sub>rubro = "Electricidad"</sub>(ARTICULO)))<br>Resultado = R ÷ S</p>
          ${sql(`SELECT p.cuit, p.razon_social
FROM proveedor p
WHERE NOT EXISTS (
  SELECT * FROM articulo a
  WHERE a.rubro = 'Electricidad'
    AND NOT EXISTS (
      SELECT * FROM orden_compra oc JOIN detalle_oc d ON d.orden_numero = oc.numero
      WHERE oc.proveedor_cuit = p.cuit AND d.articulo_codigo = a.codigo));`)}
          <p>Doble negación: “no existe un artículo de Electricidad que este proveedor no haya vendido”. En la base empresa devuelve Eléctrica Norte.</p>` } },
    ],
    quiz: [
      { q: '“Departamentos que NO tienen proyectos” se resuelve en álgebra con:', o: ['Una diferencia', 'Un cociente', 'Una intersección', 'Un producto'], a: 0, e: 'Todos los departamentos menos los que aparecen en PROYECTO.' },
      { q: 'Para comparar el salario de un empleado con el de su gerente hay que:', o: ['Usar la tabla EMPLEADO dos veces, con alias distintos', 'Usar un cociente entre EMPLEADO y DEPARTAMENTO', 'Proyectar el salario antes del join', 'Hacer una unión entre EMPLEADO y DEPARTAMENTO'], a: 0, e: 'Una autocombinación (self-join), renombrando.' },
      { q: 'σ<sub>A∧B</sub>(R) es equivalente a:', o: ['σ<sub>A</sub>(σ<sub>B</sub>(R))', 'σ<sub>A</sub>(R) ∪ σ<sub>B</sub>(R)', 'σ<sub>A</sub>(R) × σ<sub>B</sub>(R)', 'π<sub>A</sub>(σ<sub>B</sub>(R))'], a: 0, e: 'La unión correspondería a A ∨ B.' },
      { q: '¿Por qué el divisor tiene que tener atributos que estén en el dividendo?', o: ['Porque R ÷ S devuelve los atributos de R que no están en S', 'Porque el cociente exige compatibilidad de unión', 'Porque el cociente es un operador básico', 'Porque el divisor siempre tiene una sola tupla'], a: 0, e: 'Si S tiene atributos que R no tiene, la operación no está definida.' },
    ],
    sources: [{ title: 'TP 2, parte 1', ref: 'Gestión de Datos 2026', points: ['Esquema base y ejercicios 1 a 5 de álgebra relacional.'] }],
  },
);
export default L;
