/* Unidad II: generalidades sobre bases de datos. Diapositivas "Unidad II - Parte I" y "Parte III - Introducción" (2025),
   la tarea sobre definiciones de bases de datos y TP 0, parte 2. */
import { note, def, table, lab } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'dato-e-informacion',
    module: 'm3',
    title: 'Dato, información y bases de datos',
    keywords: 'dato información cualidades precisión oportunidad completitud significancia coherencia definición base de datos James Martin Connolly Begg Kroenke autodescriptivo redundancia VLDB historia Babbage Hollerith tarjetas perforadas cintas jerárquico red CODASYL SABRE IDS Codd SQL SEQUEL relacional orientado a objetos',
    tldr: 'Un <strong>dato</strong> es un hecho sin evaluar; procesado se vuelve <strong>información</strong>, que debe ser precisa, oportuna, completa, significativa y coherente. Una <mark>base de datos</mark> es una colección <strong>compartida</strong> de datos <strong>interrelacionados</strong>, <strong>sin redundancias perjudiciales</strong>, <strong>autodescriptiva</strong> (guarda su propia descripción) y pensada para las necesidades de información de una organización.',
    goals: ['Distinguir dato de información y enumerar las cualidades de la información.', 'Analizar las definiciones de Martin, Connolly-Begg y Kroenke y extraer sus elementos.', 'Ubicar los hitos de la historia de las bases de datos.'],
    body: `
      <h2>Dato e información</h2>
      ${table(['Dato', 'Información'], [['Significa simplemente “hechos” sin evaluar.', 'Conjunto ordenado de datos procesados, que se recupera según la necesidad del usuario.'], ['Ejemplo: 38.', 'Ejemplo: “la temperatura del paciente es 38 °C: tiene fiebre”.']])}
      <p class="formula">dato + proceso = información</p>
      <p>La toma de decisiones exige información <strong>precisa, oportuna y completa</strong>. Las cualidades que la cátedra pide:</p>
      ${table(['Cualidad', 'Significado'], [
        ['Precisión', 'Porcentaje de información correcta sobre la información total del sistema.'],
        ['Oportunidad', 'Tiempo desde que ocurrió el hecho que originó el dato hasta que está disponible para el usuario.'],
        ['Completitud', 'Contener toda la información necesaria para cumplir los fines.'],
        ['Significancia', 'Tener el máximo contenido semántico posible.'],
        ['Coherencia', 'Ser consistente con las reglas del mundo real que representa.'],
      ])}

      <h2>Tres definiciones de base de datos</h2>
      ${def('James Martin (1975)', 'Una base de datos puede definirse como una colección de datos interrelacionados, almacenados en conjuntos sin redundancias perjudiciales o innecesarias.', 'Citado por Rovarini y De la Vega.')}
      ${def('Connolly y Begg', 'Una colección compartida de datos lógicamente relacionados, junto con una descripción de esos datos, que están diseñados para satisfacer las necesidades de información de una organización.')}
      ${def('David Kroenke', 'Una base de datos es un conjunto autodescriptivo de registros integrados.')}
      <p>Los elementos que aparecen (la consigna 1 de la tarea de la cátedra):</p>
      ${table(['Elemento', 'Dónde aparece', 'Qué significa'], [
        ['Colección de datos', 'Las tres', 'Un conjunto de registros o datos almacenados.'],
        ['Interrelacionados o integrados', 'Las tres', 'Los datos están vinculados entre sí, no son archivos aislados.'],
        ['Sin redundancia perjudicial', 'Martin', 'Cada dato se guarda una vez (o con redundancia controlada).'],
        ['Compartida', 'Connolly-Begg', 'La usan muchos usuarios y aplicaciones a la vez.'],
        ['Autodescriptiva', 'Kroenke y Connolly-Begg (“descripción de esos datos”)', 'Guarda su propio esquema: el diccionario de datos o metadatos.'],
        ['Orientada a necesidades de una organización', 'Connolly-Begg', 'Modela una parte del mundo real con un propósito.'],
      ])}
      ${note('Para la consigna 2 (“elabore su propia definición”), combiná los elementos: <em>una base de datos es una colección compartida y autodescriptiva de datos interrelacionados, almacenados con redundancia mínima y controlada, que modela una parte de la realidad para satisfacer las necesidades de información de una organización</em>.', 'exam')}

      <h2>Un poco de historia</h2>
      ${lab(0)}
      ${table(['Época', 'Hito'], [
        ['Siglo XIX', 'Charles Babbage diseña la máquina de diferencias y la máquina analítica.'],
        ['1884-1890', 'Herman Hollerith y la máquina perforadora de tarjetas: el censo de EE. UU. de 1890 se procesa en 2 años y medio (el anterior tardó 7).'],
        ['Años 50', 'Cintas magnéticas para automatizar la información y hacer respaldos.'],
        ['1963', 'El término “base de datos” se usa por primera vez en un simposio en California, como un conjunto de información relacionada y estructurada.'],
        ['Años 60', 'Bases de datos jerárquicas y en red. IBM y American Airlines crean SABRE (reservas). General Electric desarrolla IDS; la conferencia CODASYL da uno de los primeros estándares.'],
        ['1970', 'Edgar F. Codd (IBM, San José) publica “A Relational Model of Data for Large Shared Data Banks”: nace el modelo relacional.'],
        ['Años 70', 'IBM desarrolla SEQUEL (luego SQL) en el proyecto System R.'],
        ['Años 80', 'Comercialización de los sistemas relacionales; SQL se vuelve el estándar de la industria (ANSI 1986).'],
        ['Años 90 en adelante', 'Bases de datos orientadas a objetos, data warehouse, y luego NoSQL para big data.'],
      ])}
      <h2>Tres preguntas que se toman de memoria</h2>
      ${table(['Concepto', 'Definición'], [
        ['Habeas data', 'El derecho de toda persona a conocer, corregir, actualizar o pedir la eliminación de sus datos personales en bases públicas o privadas. En Argentina lo regula la Ley 25.326 de Protección de Datos Personales.'],
        ['Data warehouse', 'Un almacén que centraliza datos históricos de distintas fuentes, optimizado para analizar (OLAP) y no para operar.'],
        ['Data mining', 'El proceso de analizar grandes volúmenes de datos para descubrir patrones y conocimiento que no son evidentes.'],
      ])}
      <p>La <strong>VLDB Foundation</strong> (Very Large Database) promueve el trabajo académico sobre grandes bases de datos: calidad de datos, datos inciertos, redes de sensores, inteligencia de negocios en tiempo real, XML, seguridad y datos semánticos.</p>`,
    labs: [
      { type: 'order', title: 'Ordená la historia', items: ['Hollerith procesa el censo de 1890 con tarjetas perforadas', 'Cintas magnéticas para automatizar y respaldar', 'Bases jerárquicas y en red; SABRE e IDS; CODASYL', 'Codd publica el modelo relacional', 'SEQUEL en el System R de IBM', 'SQL se vuelve el estándar de la industria', 'Bases NoSQL para big data'], explain: 'El orden refleja la presión del volumen: cada salto tecnológico en almacenamiento trajo un modelo nuevo para organizar más datos.' },
    ],
    exercises: [
      { title: 'Elementos de las definiciones de base de datos', level: 1,
        prompt: '<p>A partir de las definiciones de Martin, Connolly-Begg y Kroenke: (1) enuncie los elementos que integran la definición de base de datos; (2) elabore su propia definición.</p>',
        solution: { explain: '<p>(1) Colección de datos; datos interrelacionados o integrados; sin redundancias perjudiciales; compartida por varios usuarios; autodescriptiva (incluye la descripción de sus datos); diseñada para las necesidades de información de una organización. (2) “Colección compartida y autodescriptiva de datos interrelacionados, almacenados con redundancia mínima y controlada, administrada por un SGBD para satisfacer las necesidades de información de una organización.”</p>' } },
    ],
    quiz: [
      { q: '¿Qué agrega la definición de Kroenke que no está en la de Martin?', o: ['Que la base de datos es autodescriptiva', 'Que los datos están interrelacionados', 'Que no tiene redundancias perjudiciales', 'Que es una colección de datos'], a: 0, e: 'Kroenke: “conjunto autodescriptivo de registros integrados”. La base guarda su propio esquema.' },
      { q: 'La oportunidad de la información se refiere a:', o: ['El tiempo desde que ocurrió el hecho hasta que el dato está disponible', 'El porcentaje de información correcta sobre el total', 'Que contenga toda la información necesaria', 'Que sea consistente con las reglas del mundo real'], a: 0, e: 'Lo otro es precisión, completitud y coherencia.' },
      { q: '¿Quién definió el modelo relacional y en qué año?', o: ['Edgar F. Codd, en 1970', 'Peter Chen, en 1976', 'James Martin, en 1975', 'Herman Hollerith, en 1890'], a: 0, e: 'Codd, en IBM San José: “A Relational Model of Data for Large Shared Data Banks”.' },
      { q: 'Los modelos jerárquico y en red corresponden a:', o: ['La década del 60', 'La década del 80', 'El siglo XIX', 'La década del 2000'], a: 0, e: 'Con IDS de General Electric y el estándar CODASYL.' },
      { q: 'Según Connolly y Begg, una base de datos es una colección compartida de datos lógicamente relacionados:', o: ['Junto con una descripción de esos datos, diseñada para las necesidades de información de una organización', 'Almacenada en un único archivo secuencial indexado por la clave primaria', 'Sin ninguna redundancia, ni siquiera controlada, en ningún caso', 'Que solo puede consultarse mediante SQL'], a: 0, e: 'Es la definición textual de Connolly y Begg.' },
    ],
    sources: [{ title: 'Tarea sobre definiciones de bases de datos', ref: 'Cátedra Gestión de Datos 2025', points: ['Definiciones de Martin, Connolly-Begg y Kroenke; consignas 1 y 2.'] },
      { title: 'Diapositivas Unidad II, parte I', ref: 'Gestión de Datos 2025', points: ['Cualidades de la información, VLDB, evolución histórica.'] }],
  },
  {
    id: 'sgbd',
    module: 'm3',
    title: 'El SGBD, sus objetivos y el DBA',
    keywords: 'SGBD DBMS sistema de gestión de bases de datos funciones sistema de base de datos hardware software datos aplicación usuario transacción objetivos independencia física lógica redundancia integridad concurrencia seguridad DBA administrador DDL DML DQL comerciales open source Oracle SQL Server PostgreSQL MySQL',
    tldr: 'El <mark>SGBD</mark> (DBMS) es la colección de datos interrelacionados más el conjunto de programas para acceder a ellos de forma práctica y eficiente. Sus objetivos: <strong>independencia</strong> de datos (física y lógica), <strong>mínima redundancia</strong>, <strong>integridad</strong>, <strong>control de concurrencia</strong> y <strong>seguridad</strong>. El <strong>DBA</strong> es quien tiene el control central: define el esquema, el almacenamiento, los permisos y las restricciones.',
    goals: ['Definir SGBD y sistema de base de datos.', 'Enumerar las funciones del SGBD.', 'Explicar los cinco objetivos de un sistema de base de datos y qué problema evita cada uno.', 'Describir las funciones del DBA y los lenguajes DDL, DML y DQL.'],
    body: `
      <h2>SGBD</h2>
      ${def('DBMS o SGBD', 'Consiste en una colección de datos interrelacionados y un conjunto de programas para acceder a dichos datos. La colección de datos se denomina base de datos y contiene información relevante para la empresa. Su objetivo principal es proporcionar una forma de almacenar y recuperar la información de una base de datos de manera que sea tanto práctica como eficiente.', 'Silberschatz, Korth y Sudarshan, 2006.')}
      <p>Funciones del SGBD según las diapositivas:</p>
      <ul>
        <li>Crear y organizar las bases de datos.</li>
        <li>Manejar las <strong>transacciones</strong> y controlar la <strong>concurrencia</strong> de accesos simultáneos.</li>
        <li>Manejar los datos según las peticiones de los usuarios.</li>
        <li>Mantener la <strong>integridad</strong> (datos correctos y válidos) y la <strong>seguridad</strong> (accesos no autorizados, borrados accidentales, fallas, catástrofes).</li>
        <li>Registrar el uso de las bases de datos (auditoría).</li>
        <li>Permitir <strong>respaldos</strong> para recuperarse de fallas de hardware o software, y proveer las rutinas de entrada y salida.</li>
      </ul>

      <h2>Sistema de base de datos</h2>
      <p>Es un sistema computarizado de información que maneja los datos por medio del SGBD. Sus componentes son <strong>hardware, software y datos</strong>; el software incluye al SGBD y a las aplicaciones. El usuario usa la aplicación, la aplicación le pide al SGBD, y el SGBD accede a la base.</p>
      <p>En este contexto, una <strong>transacción</strong> es una petición en línea a la base de datos que llama a rutinas del SGBD para operaciones de entrada y salida (la Unidad IX la formaliza).</p>

      <h2>Los cinco objetivos</h2>
      ${table(['Objetivo', 'Qué problema evita', 'Cómo se logra'], [
        ['<strong>Independencia de datos</strong>', 'Que cambiar cómo se guardan los datos obligue a reescribir los programas.', 'Separar esquemas: independencia física (cambiar el almacenamiento sin tocar el esquema lógico) y lógica (cambiar el esquema lógico sin tocar las vistas de los usuarios).'],
        ['<strong>Minimizar la redundancia</strong>', 'Gasto de almacenamiento e información inconsistente.', 'Guardar cada dato una vez; normalizar.'],
        ['<strong>Integridad</strong>', 'Datos incorrectos por fallas de hardware, actualizaciones incompletas, errores de software o humanos.', 'Validación, integridad referencial y recuperación.'],
        ['<strong>Control de concurrencia</strong>', 'Que programas concurrentes interfieran entre sí al actualizar.', 'Secuenciar las actualizaciones y bloquear los datos (con su granularidad).'],
        ['<strong>Seguridad</strong>', 'Accesos o modificaciones no autorizados, delitos.', 'Control de acceso y cifrado.'],
      ])}
      ${lab(0)}

      <h2>El DBA</h2>
      <p>El <strong>administrador de la base de datos</strong> (Database Administrator) tiene el control central del sistema. Sus funciones:</p>
      <ol>
        <li>Definir el <strong>esquema</strong>.</li>
        <li>Definir la estructura de almacenamiento y el método de acceso.</li>
        <li>Modificar el esquema y la organización física (manteniendo el diccionario de datos).</li>
        <li>Conceder <strong>autorizaciones</strong> de acceso.</li>
        <li>Especificar las <strong>restricciones de integridad</strong>.</li>
      </ol>

      <h2>Los lenguajes de la metaestructura</h2>
      ${table(['Lenguaje', 'Para qué', 'Ejemplos en SQL'], [['DDL (definición)', 'Definir la estructura general de los datos.', 'CREATE, ALTER, DROP'], ['DML (manipulación)', 'Transformar los datos.', 'INSERT, UPDATE, DELETE'], ['DQL (consulta)', 'Recuperar subconjuntos de datos.', 'SELECT']])}

      <h2>SGBD conocidos</h2>
      ${table(['Comerciales', 'Open source'], [['Oracle Database: el más usado en grandes empresas, muy completo y caro.', 'PostgreSQL: el más completo de los libres; MVCC, tipos avanzados, extensiones.'], ['Microsoft SQL Server: integrado al ecosistema Windows y .NET.', 'MySQL / MariaDB: muy difundido en la web, simple y rápido.'], ['IBM Db2: mainframes y grandes volúmenes.', 'SQLite: embebido en un archivo, sin servidor (el que usa esta guía).']])}`,
    labs: [
      { type: 'classify', title: '¿Qué objetivo protege cada medida?', buckets: ['Independencia', 'Redundancia mínima', 'Integridad', 'Concurrencia', 'Seguridad'], items: [
        { t: 'Se agrega un índice y ningún programa tiene que cambiar.', b: 0, why: 'Independencia física: cambió el almacenamiento, no el esquema lógico.' },
        { t: 'El domicilio del cliente se guarda en una sola tabla.', b: 1 },
        { t: 'No se puede cargar una factura de un cliente inexistente.', b: 2, why: 'Integridad referencial.' },
        { t: 'Dos cajeros no pueden vender el último artículo al mismo tiempo.', b: 3, why: 'Bloqueo del dato mientras una transacción lo usa.' },
        { t: 'El vendedor no puede ver los sueldos.', b: 4 },
        { t: 'Se agrega una columna a una tabla y las vistas de los usuarios siguen funcionando.', b: 0, why: 'Independencia lógica.' },
        { t: 'Los números de tarjeta se guardan cifrados.', b: 4 },
      ] },
    ],
    exercises: [
      { title: 'SGBD y sus funciones; independencia; DBA', official: '0.6', level: 1,
        prompt: '<p>(2) ¿Qué es un SGBD? Mencione al menos 5 funciones. (4) ¿Qué es la independencia lógica y física de datos? (5) ¿Qué es un DBA y cuáles son sus responsabilidades? (6) Mencione 3 SGBD comerciales y 3 open source.</p>',
        solution: { explain: `<p><strong>SGBD</strong>: colección de datos interrelacionados y conjunto de programas para accederlos de forma práctica y eficiente. Funciones: crear y organizar la base; manejar transacciones y concurrencia; procesar las consultas y actualizaciones; mantener integridad y seguridad; registrar el uso (auditoría); respaldo y recuperación; diccionario de datos.</p>
          <p><strong>Independencia física</strong>: poder cambiar el esquema físico (archivos, índices, discos) sin modificar el esquema lógico ni los programas. <strong>Independencia lógica</strong>: poder cambiar el esquema lógico (agregar tablas o columnas) sin modificar las vistas externas ni las aplicaciones que no usan lo cambiado. La lógica es más difícil de lograr.</p>
          <p><strong>DBA</strong>: persona con el control central del sistema. Define el esquema y el almacenamiento, modifica la organización física, concede permisos, especifica restricciones de integridad, planifica respaldos y monitorea el rendimiento.</p>
          <p>Comerciales: Oracle, SQL Server, Db2. Open source: PostgreSQL, MySQL/MariaDB, SQLite.</p>` } },
    ],
    quiz: [
      { q: 'La independencia física de datos permite:', o: ['Cambiar el almacenamiento físico sin modificar el esquema lógico ni los programas', 'Cambiar el esquema lógico sin modificar las vistas de los usuarios', 'Que cada usuario tenga su propia copia física de los datos', 'Guardar los datos en discos de distintos fabricantes'], a: 0, e: 'La segunda opción describe la independencia lógica.' },
      { q: '¿Cuál de estas NO es una función del DBA según la cátedra?', o: ['Escribir el código de las aplicaciones de los usuarios', 'Definir el esquema', 'Conceder autorizaciones de acceso', 'Especificar las restricciones de integridad'], a: 0, e: 'El DBA administra la base; las aplicaciones las programan los desarrolladores.' },
      { q: 'La redundancia de datos genera dos problemas:', o: ['Gasto de almacenamiento y posibilidad de información inconsistente', 'Lentitud de las consultas y pérdida de la seguridad', 'Interbloqueos y lecturas sucias', 'Pérdida de la independencia física y lógica'], a: 0, e: 'Así lo plantean las diapositivas.' },
      { q: 'Los componentes de un sistema de base de datos son:', o: ['Hardware, software y datos', 'Tablas, vistas e índices', 'DDL, DML y DQL', 'Usuarios, DBA y programadores'], a: 0, e: 'El software incluye al SGBD y a las aplicaciones.' },
      { q: 'SELECT pertenece al:', o: ['DQL, lenguaje de consulta', 'DDL, lenguaje de definición', 'DCL, lenguaje de control', 'TCL, lenguaje de transacciones'], a: 0, e: 'En la metaestructura de la cátedra, la recuperación de subconjuntos de datos es el DQL (muchos libros la incluyen en el DML).' },
      { q: 'Bloquear los datos mientras una transacción los actualiza busca:', o: ['El control de la concurrencia', 'La independencia de datos', 'Minimizar la redundancia', 'La autenticación de usuarios'], a: 0, e: 'Evita que programas concurrentes interfieran entre sí.' },
    ],
    sources: [{ title: 'Diapositivas Unidad II, parte III: Introducción a las bases de datos', ref: 'Gestión de Datos 2025', points: ['DBMS: definición y funciones; sistema de base de datos; objetivos; DBA.'] },
      { title: 'Fundamentos de bases de datos', ref: 'Silberschatz, Korth y Sudarshan, 5.ª ed., cap. 1', points: ['Definición de SGBD y sus objetivos.'] }],
  },
  {
    id: 'esquemas-y-modelos',
    module: 'm3',
    title: 'Arquitectura funcional y modelos de datos',
    keywords: 'arquitectura funcional esquema conceptual lógico físico CS LS PS tres niveles ANSI SPARC externo interno subsistema privacidad integridad recuperación respaldo modelo de datos entidad relación semántico infológico relacional jerárquico red objetos registros ODL Chen Hammer McLeod Codd',
    tldr: 'La <mark>arquitectura funcional</mark> separa tres esquemas: el <strong>conceptual</strong> (el universo del discurso en lenguaje natural, el más abstracto), el <strong>lógico</strong> (los datos con sus tipos, caminos de acceso y restricciones, por ejemplo en el modelo relacional) y el <strong>físico</strong> (archivos, formatos, índices). Alrededor actúan los subsistemas de <strong>privacidad</strong>, <strong>integridad</strong> y <strong>recuperación y respaldo</strong>. Un <strong>modelo de datos</strong> es el conjunto de herramientas conceptuales para describir datos, relaciones, semántica y restricciones.',
    goals: ['Distinguir los esquemas conceptual, lógico y físico con un ejemplo.', 'Relacionar los tres niveles con la independencia de datos.', 'Describir los subsistemas de privacidad, integridad y recuperación.', 'Clasificar los modelos de datos en basados en objetos y basados en registros.'],
    body: `
      <h2>Los tres esquemas</h2>
      ${table(['Esquema', 'Qué describe', 'En qué lenguaje'], [
        ['<strong>Conceptual</strong> (CS)', 'El universo del discurso: qué existe y qué reglas se cumplen. Mayor nivel de abstracción y punto de partida del diseño.', 'Lenguaje natural (o un diagrama E-R).'],
        ['<strong>Lógico</strong> (LS)', 'Los datos almacenados con su tipo y sus caminos de acceso, más las restricciones de privacidad e integridad.', 'Un modelo de datos: relacional, jerárquico, red.'],
        ['<strong>Físico</strong> (PS)', 'La estructura física: tipo de archivos, formato de registros, factores de bloqueo, índices.', 'Detalles del SGBD y del sistema operativo.'],
      ])}
      <p>El ejemplo de la cátedra:</p>
      ${table(['Esquema', 'Descripción'], [
        ['CS', 'El universo consiste en 15 compañías de un mismo grupo económico; ninguna emplea menos de 40 ni más de 250 empleados. Cada empleado trabaja para una sola compañía y no supera los 70 años.'],
        ['LS', 'Modelo relacional: una única relación con dominios nomemp, edad y compañía.'],
        ['PS', 'Un archivo indexado de nivel único con nomemp como llave, más un grupo de listas invertidas, una por compañía.'],
      ])}
      ${lab(0)}

      <h2>Los tres niveles e independencia</h2>
      <p>La arquitectura ANSI/SPARC llama a los mismos niveles <strong>externo</strong> (las vistas de cada usuario), <strong>conceptual</strong> y <strong>interno</strong> (físico). Separarlos da la independencia de datos: entre interno y conceptual, la <strong>física</strong>; entre conceptual y externo, la <strong>lógica</strong>. La ventaja: cada nivel cambia sin arrastrar a los demás, y cada usuario ve solo lo que necesita.</p>

      <h2>Los subsistemas</h2>
      ${table(['Subsistema', 'Qué cuida'], [
        ['Privacidad', 'La medida en que los datos están protegidos contra accesos no autorizados.'],
        ['Integridad', 'La medida en que la base es un modelo fiel de la parte del universo que representa.'],
        ['Recuperación y respaldo', 'Reconstruir la base después de fallas de hardware o software: bloqueos, transacciones, archivos de respaldo.'],
      ])}

      <h2>Modelos de datos</h2>
      ${def('Modelo de datos', 'Grupo de herramientas conceptuales para describir los datos, sus relaciones, su semántica y sus limitaciones, de forma que facilite la interpretación del mundo real y su representación en el sistema informático.', 'Diapositivas de la cátedra.')}
      ${table(['Basados en objetos', 'Basados en registros'], [['Entidad-Relación (Peter Chen), semántico (Hammer y McLeod), infológico, funcional, binario, ODL.', 'Relacional (Codd), jerárquico, red.']])}
      ${table(['', 'Entidad-Relación', 'Relacional', 'Orientado a objetos'], [
        ['Nivel', 'Conceptual: para diseñar y conversar con el usuario.', 'Lógico: lo implementa el SGBD.', 'Lógico: objetos persistentes.'],
        ['Elementos', 'Entidades, atributos, relaciones.', 'Relaciones (tablas), tuplas, atributos, claves.', 'Clases, objetos, herencia, métodos.'],
        ['Relaciones entre datos', 'Explícitas (rombos).', 'Por valores: claves foráneas.', 'Por referencias entre objetos.'],
        ['Fortaleza', 'Fácil de entender.', 'Base matemática, SQL, madurez.', 'Objetos complejos con comportamiento.'],
      ])}`,
    labs: [
      { type: 'classify', title: '¿Conceptual, lógico o físico?', buckets: ['Conceptual', 'Lógico', 'Físico'], items: [
        { t: 'Cada alumno cursa una carrera y una carrera tiene muchos alumnos.', b: 0 },
        { t: 'ALUMNO(legajo, nombre, cod_carrera) con cod_carrera clave foránea.', b: 1 },
        { t: 'La tabla ALUMNO se guarda en bloques de 8 KB con un índice B+ sobre legajo.', b: 2 },
        { t: 'Ningún empleado supera los 70 años.', b: 0, why: 'Regla del universo del discurso; en el esquema lógico se volverá un CHECK.' },
        { t: 'La columna edad es de tipo SMALLINT con CHECK (edad <= 70).', b: 1 },
        { t: 'Una lista invertida por compañía.', b: 2 },
      ] },
    ],
    exercises: [
      { title: 'Arquitectura de 3 niveles y modelos de datos', official: '0.6', level: 2,
        prompt: '<p>(1) Describa la arquitectura de 3 niveles de una BD. ¿Qué ventajas ofrece? (3) Compare los modelos Entidad-Relación, Relacional y Orientado a Objetos.</p>',
        solution: { explain: '<p>(1) Nivel conceptual (el universo del discurso y sus reglas, independiente de la implementación), lógico (la estructura en un modelo de datos concreto, con tipos, claves y restricciones) y físico (archivos, bloques, índices). Ventajas: independencia de datos (física y lógica), cada nivel se modifica sin arrastrar a los otros, cada usuario ve solo su vista, y el diseño avanza de lo abstracto a lo concreto. (3) Ver la tabla comparativa de la lección: el E-R es conceptual y se usa para diseñar; el relacional es lógico, con base matemática y SQL; el OO modela objetos complejos con herencia y métodos, con relaciones por referencia.</p>' } },
    ],
    quiz: [
      { q: 'El esquema que se escribe en lenguaje natural y tiene el mayor nivel de abstracción es:', o: ['El conceptual', 'El lógico', 'El físico', 'El externo'], a: 0, e: 'Es el punto de partida del diseño.' },
      { q: '“Archivo indexado de nivel único con nomemp como llave” pertenece al esquema:', o: ['Físico', 'Lógico', 'Conceptual', 'Externo'], a: 0, e: 'Describe archivos e índices: estructura física.' },
      { q: 'El subsistema de integridad cuida:', o: ['Que la base sea un modelo fiel de la parte del universo que representa', 'Que los datos estén protegidos contra accesos no autorizados', 'Que la base pueda reconstruirse después de una falla', 'Que los programas no dependan del almacenamiento'], a: 0, e: 'La segunda es privacidad y la tercera, recuperación y respaldo.' },
      { q: '¿Cuál de estos modelos está basado en registros?', o: ['Relacional', 'Entidad-Relación', 'Semántico', 'Infológico'], a: 0, e: 'Relacional, jerárquico y red son basados en registros.' },
      { q: 'El modelo Entidad-Relación fue propuesto por:', o: ['Peter Chen', 'Edgar F. Codd', 'Michael Hammer y Dennis McLeod', 'James Martin'], a: 0, e: 'Chen, 1976. Hammer y McLeod propusieron el semántico; Codd, el relacional.' },
    ],
    sources: [{ title: 'Diapositivas Unidad II, partes I y III', ref: 'Gestión de Datos 2025', points: ['Arquitectura funcional: CS, LS, PS y subsistemas.', 'Modelos de datos: definición y clasificación.'] }],
  },
);
export default L;
