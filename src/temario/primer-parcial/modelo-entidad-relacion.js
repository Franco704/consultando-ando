/* Unidad III: modelo Entidad-Relación (Chen). Diapositivas "Unidad III Modelo ER" (Ing. Daniel Ibarra, 2025),
   apuntes del Mg. Ing. Gustavo E. Juárez (técnica de modelado) y TP 1, parte 1. */
import { note, def, table, lab, flow, fig } from '../redaccion.js';
import { er } from '../../diagramas/er.js';

// CLIENTE con los cuatro tipos de atributo
const atributos = er.svg(560, 250, `
  ${er.ent(280, 125, 'EMPLEADO')}
  ${er.atr(110, 40, 'legajo', { clave: true })}${er.ln([[150, 50], [235, 105]])}
  ${er.atr(280, 30, 'nombre')}${er.ln([[280, 44], [280, 105]])}
  ${er.atr(450, 40, 'teléfono', { multi: true })}${er.ln([[410, 50], [325, 105]])}
  ${er.atr(470, 135, 'edad', { derivado: true })}${er.ln([[436, 135], [335, 128]])}
  ${er.atr(120, 210, 'domicilio')}${er.ln([[150, 198], [240, 145]])}
  ${er.atr(40, 160, 'calle', { w: 30 })}${er.ln([[62, 170], [96, 200]])}
  ${er.atr(70, 240, 'ciudad', { w: 32 })}${er.ln([[86, 228], [100, 222]])}
  ${er.atr(330, 220, 'fecha_nac')}${er.ln([[310, 207], [290, 145]])}`,
  'Entidad EMPLEADO con identificador legajo, atributo simple nombre, multivaluado teléfono, derivado edad y compuesto domicilio formado por calle y ciudad');

// La biblioteca de la práctica de SQL, armada paso a paso
const biblioteca = er.svg(740, 350, `
  ${er.ent(80, 80, 'EDITORIAL', { s: 1 })}${er.atr(80, 22, 'cod_editorial', { clave: true, s: 1 })}${er.ln([[80, 36], [80, 60]], { s: 1 })}
  ${er.ent(390, 80, 'LIBRO', { s: 1 })}${er.atr(390, 22, 'cod_libro', { clave: true, s: 1 })}${er.ln([[390, 36], [390, 60]], { s: 1 })}
  ${er.rel(230, 80, 'publica', { s: 2 })}${er.ln([[135, 80], [170, 80]], { s: 2 })}${er.ln([[290, 80], [335, 80]], { total: true, s: 2 })}${er.card(150, 72, '1', { s: 2 })}${er.card(318, 72, 'N', { s: 2 })}
  ${er.ent(670, 80, 'AUTOR', { s: 3 })}${er.atr(670, 22, 'cod_autor', { clave: true, s: 3 })}${er.ln([[670, 36], [670, 60]], { s: 3 })}
  ${er.rel(540, 80, 'escribe', { s: 3 })}${er.ln([[445, 80], [480, 80]], { total: true, s: 3 })}${er.ln([[600, 80], [615, 80]], { s: 3 })}${er.card(462, 72, 'N', { s: 3 })}${er.card(607, 72, 'M', { s: 3 })}
  ${er.rel(390, 170, 'tiene', { s: 4 })}${er.ln([[390, 100], [390, 140]], { s: 4 })}${er.ln([[390, 200], [390, 245]], { total: true, s: 4 })}${er.card(400, 118, '1', { s: 4 })}${er.card(400, 230, 'N', { s: 4 })}
  ${er.ent(390, 265, 'EJEMPLAR', { s: 4 })}${er.atr(560, 240, 'cod_ejemplar', { clave: true, s: 4 })}${er.ln([[505, 245], [445, 258]], { s: 4 })}${er.atr(560, 295, 'disponible', { s: 4 })}${er.ln([[515, 292], [445, 272]], { s: 4 })}
  ${er.ent(80, 265, 'SOCIO', { s: 5 })}${er.atr(80, 325, 'cod_socio', { clave: true, s: 5 })}${er.ln([[80, 311], [80, 285]], { s: 5 })}
  ${er.rel(230, 265, 'presta', { s: 5 })}${er.ln([[135, 265], [170, 265]], { s: 5 })}${er.ln([[290, 265], [335, 265]], { s: 5 })}${er.card(150, 257, 'N', { s: 5 })}${er.card(318, 257, 'M', { s: 5 })}
  ${er.atr(200, 325, 'fecha_préstamo', { s: 5 })}${er.ln([[215, 311], [225, 290]], { s: 5 })}${er.atr(330, 330, 'fecha_devol', { s: 5 })}${er.ln([[310, 317], [240, 290]], { s: 5 })}`,
  'Diagrama E-R de la biblioteca: EDITORIAL publica LIBRO, AUTOR escribe LIBRO, LIBRO tiene EJEMPLAR, SOCIO presta EJEMPLAR con fecha de préstamo y de devolución');

const L = [];
L.push(
  {
    id: 'entidades-y-atributos',
    module: 'm5',
    title: 'Entidades, atributos e identificadores',
    keywords: 'modelo entidad relación Chen 1976 entidad clase de entidad instancia atributo dominio valor identificador clave simple compuesto multivaluado derivado entidad fuerte débil nomenclatura mayúsculas singular infológico',
    tldr: 'El <mark>modelo E-R</mark> (Peter Chen, 1976) diseña la base a un nivel alto de abstracción, sin pensar en hardware ni usuarios, con dos conceptos: <strong>entidad</strong> (una cosa que se puede identificar claramente) y <strong>relación</strong> (una vinculación entre entidades). Las entidades tienen <strong>atributos</strong> que toman valores de un <strong>dominio</strong>, y un <strong>identificador</strong> que da unicidad. Los atributos pueden ser <strong>simples, compuestos, multivaluados o derivados</strong>.',
    goals: ['Definir entidad y distinguir clase de instancia.', 'Definir atributo, dominio e identificador.', 'Reconocer atributos simples, compuestos, multivaluados y derivados y su notación.', 'Distinguir entidad fuerte de entidad débil.'],
    body: `
      <h2>El modelo y su autor</h2>
      <p>Peter Chen lo presentó en <em>“The Entity-Relationship Model: Toward a Unified View of Data”</em> (ACM TODS, 1976). Se centra en un plano <strong>infológico</strong>: usa un lenguaje natural que los usuarios interpretan fácilmente.</p>

      <h2>Entidad</h2>
      ${def('Entidad', 'Algo que se puede identificar en el ambiente de trabajo de los usuarios, aquello a lo que quieren dar seguimiento. Puede ser un objeto real o abstracto. Según ANSI (1977): una persona, lugar, cosa, concepto o suceso, real o abstracto, de interés para una organización.', 'Diapositivas de la cátedra.')}
      ${table(['Clase de entidad', 'Instancia de entidad'], [['Conjunto de entidades, descripto por la estructura o formato de las entidades de esa clase: CLIENTE.', 'Una entidad en particular, descripta por los valores de sus atributos: el cliente 12345, Fábrica AJAX.']])}
      <p>Convención de la cátedra: las clases de entidad van en <strong>MAYÚSCULAS y en singular</strong> (EMPLEADO, no Empleados); los atributos, en Mayúsculas y minúsculas (NombredeEmpleado, FechadeContrato).</p>

      <h2>Atributos, dominio e identificador</h2>
      <ul>
        <li><strong>Atributo</strong>: propiedad que describe una característica de la entidad (o de una relación).</li>
        <li><strong>Dominio</strong>: conjunto de valores homogéneos, con nombre, que tienen características comunes (COLOR: rojo, azul, amarillo).</li>
        <li><strong>Identificador</strong>: atributo que nombra o identifica las instancias para dar unicidad (DNIEmpleado, LegajodelEmpleado). Puede ser <strong>único</strong> o <strong>compuesto</strong> por varios atributos.</li>
      </ul>

      <h2>Tipos de atributo</h2>
      ${table(['Tipo', 'Qué es', 'Ejemplo', 'Notación de Chen'], [
        ['Simple', 'Un único valor indivisible.', 'fecha_nac', 'Óvalo.'],
        ['Compuesto', 'Se subdivide en componentes.', 'domicilio (calle, número, ciudad)', 'Óvalo del que cuelgan otros óvalos.'],
        ['Multivaluado', 'Puede tomar varios valores para la misma instancia.', 'teléfonos', 'Óvalo doble.'],
        ['Derivado', 'Se calcula a partir de otros.', 'edad (a partir de fecha_nac)', 'Óvalo punteado.'],
        ['Identificador', 'Da unicidad.', 'legajo', 'Nombre subrayado.'],
      ])}
      ${fig(atributos, 'Los cuatro tipos de atributo en la entidad EMPLEADO.')}

      <h2>Abstracción</h2>
      <p>Modelar es abstraer: aislar las propiedades que interesan e ignorar el resto. Tres abstracciones del modelo: la <strong>clasificación</strong> (una clase de entidad agrupa objetos con propiedades comunes), la <strong>interrelación</strong> (una clase de hechos que vinculan entidades) y la <strong>agregación de atributos</strong> (los valores que describen a las entidades o a las interrelaciones).</p>

      <h2>Entidad fuerte y entidad débil</h2>
      ${table(['Entidad fuerte', 'Entidad débil'], [['Tiene identificador propio y existe de manera independiente: PROVEEDOR(id_proveedor, nombre).', 'No puede existir en la base a menos que exista otra entidad, la fuerte, a la que le debe su existencia. Se identifica con su identificador parcial más el de la fuerte: FAMILIAR se identifica por (id_empleado, id_familiar).'], ['Rectángulo simple.', 'Rectángulo doble, unida por un rombo doble (relación débil o identificadora).']])}
      ${lab(0)}`,
    labs: [
      { type: 'classify', title: 'Clasificá los atributos', buckets: ['Simple', 'Compuesto', 'Multivaluado', 'Derivado'], items: [
        { t: 'Antigüedad de un empleado, calculada desde su fecha de ingreso.', b: 3 },
        { t: 'Teléfonos de un proveedor.', b: 2 },
        { t: 'Domicilio: calle, número, localidad y provincia.', b: 1 },
        { t: 'CUIT del cliente.', b: 0 },
        { t: 'Total de una factura, suma de sus renglones.', b: 3, why: 'Se puede calcular; si se guarda igual, hay que mantenerlo consistente.' },
        { t: 'Títulos universitarios de un empleado.', b: 2 },
        { t: 'Nombre completo: apellido y nombres.', b: 1 },
      ] },
    ],
    exercises: [
      { title: 'Conceptos fundamentales del modelo E-R', official: '1.1', level: 1,
        prompt: '<p>Defina entidad, atributo, identificador, relación, cardinalidad y participación. Diferencie entidad fuerte de débil, explique cuándo es necesaria una relación ternaria y dé un ejemplo de cada tipo de atributo (simple, compuesto, multivaluado, derivado).</p>',
        solution: { explain: `<ul>
          <li><strong>Entidad</strong>: conjunto de objetos del mundo real (persona, lugar, cosa, concepto o suceso) que comparten características y son de interés para la organización.</li>
          <li><strong>Atributo</strong>: propiedad descriptiva de una entidad o de una relación.</li>
          <li><strong>Identificador</strong>: atributo o conjunto de atributos que identifican de manera única cada ocurrencia.</li>
          <li><strong>Relación</strong>: asociación entre dos o más entidades, no necesariamente distintas.</li>
          <li><strong>Cardinalidad</strong>: número mínimo y máximo de ocurrencias de una entidad que participan en la relación (1:1, 1:N, N:M y mínimos 0 o 1).</li>
          <li><strong>Participación</strong>: total si toda ocurrencia participa obligatoriamente (mínimo 1), parcial si es opcional (mínimo 0).</li>
          <li><strong>Fuerte</strong>: identificador propio, existe sola (PROVEEDOR). <strong>Débil</strong>: depende de una fuerte para identificarse y existir (FAMILIAR de EMPLEADO).</li>
          <li><strong>Ternaria</strong>: cuando el hecho depende de la combinación de tres entidades. SUMINISTRO(PROVEEDOR, ARTICULO, DEPOSITO) dice qué proveedor provee qué artículo a qué depósito; partirla en tres binarias pierde información (se generarían combinaciones falsas).</li>
          <li>Atributos: simple fecha_nacimiento; compuesto domicilio; multivaluado teléfonos; derivado edad.</li></ul>` } },
    ],
    quiz: [
      { q: 'Según la convención de la cátedra, una clase de entidad se nombra:', o: ['En mayúsculas y en singular', 'En minúsculas y en plural', 'En Mayúsculas y minúsculas', 'Con el nombre de su identificador'], a: 0, e: 'EMPLEADO, CLIENTE. Los atributos van en Mayúsculas y minúsculas.' },
      { q: '“El cliente 12345, Fábrica AJAX” es:', o: ['Una instancia de entidad', 'Una clase de entidad', 'Un dominio', 'Un atributo compuesto'], a: 0, e: 'Una entidad particular descripta por los valores de sus atributos.' },
      { q: 'En notación de Chen, un atributo multivaluado se dibuja con:', o: ['Un óvalo doble', 'Un óvalo punteado', 'Un óvalo subrayado', 'Un rectángulo doble'], a: 0, e: 'El punteado es derivado; el subrayado, identificador; el rectángulo doble, entidad débil.' },
      { q: 'Una entidad débil:', o: ['No puede existir sin la entidad fuerte de la que depende', 'Tiene menos atributos que las demás entidades', 'Solo participa en relaciones 1:1', 'No tiene ningún atributo identificador'], a: 0, e: 'Le debe su existencia a la fuerte y se identifica con la clave de esta más su identificador parcial.' },
      { q: 'La edad, calculada a partir de la fecha de nacimiento, es un atributo:', o: ['Derivado', 'Multivaluado', 'Compuesto', 'Identificador'], a: 0, e: 'Se calcula a partir de otros atributos.' },
      { q: 'El modelo E-R se centra en un plano:', o: ['Infológico, con un lenguaje natural comprensible para el usuario', 'Físico, con detalles de archivos e índices', 'Lógico, con tipos de datos y claves foráneas', 'Externo, con las vistas de cada usuario'], a: 0, e: 'Permite diseñar sin considerar hardware ni usuarios.' },
    ],
    sources: [{ title: 'Diapositivas Unidad III: Modelo E-R', ref: 'Ing. Daniel Ibarra, Gestión de Datos 2025', points: ['Entidades, clase e instancia, atributos, dominio, identificadores, entidades débiles.'] },
      { title: 'TP 1, ejercicio 1', ref: 'Gestión de Datos 2026', points: ['Definiciones, fuerte y débil, ternarias y tipos de atributo.'] }],
  },
  {
    id: 'relaciones-y-cardinalidad',
    module: 'm5',
    title: 'Relaciones, grado y cardinalidad',
    keywords: 'relación interrelación grado binaria ternaria N-aria uno a uno 1:1 uno a muchos 1:N muchos a muchos N:M cardinalidad mínima máxima participación total parcial patas de gallo atributo de relación rol reflexiva recursiva notaciones Ross Bachman Martin Chen Rumbaugh',
    tldr: 'Una <mark>relación</mark> asocia dos o más entidades, no necesariamente distintas; la cantidad de entidades es su <strong>grado</strong> (binaria, ternaria, N-aria). La <strong>cardinalidad máxima</strong> la clasifica en 1:1, 1:N o N:M; la <strong>mínima</strong> (0 u 1) dice si la participación es <strong>parcial u obligatoria</strong>. Las relaciones pueden tener atributos (la fecha de un préstamo) y, si son <strong>reflexivas</strong>, hay que nombrar el <strong>rol</strong> de cada lado.',
    goals: ['Definir relación y grado.', 'Clasificar relaciones binarias en 1:1, 1:N y N:M con ejemplos.', 'Leer y escribir cardinalidades mínimas y máximas.', 'Modelar atributos de relación, roles y relaciones reflexivas.'],
    body: `
      <h2>Relación y grado</h2>
      ${def('Relación', 'Asociación entre dos o más entidades, no necesariamente distintas. El número de entidades que participan es el grado de la relación.', 'Diapositivas de la cátedra.')}
      ${table(['Grado', 'Ejemplo de la cátedra'], [['2 (binaria)', 'VEND-PEDIDO entre VENDEDOR y PEDIDO.'], ['3 (ternaria)', 'PADRES entre MADRE, PADRE e HIJO.'], ['N', 'Cualquier cantidad de entidades.']])}

      <h2>Cardinalidad máxima de las binarias</h2>
      ${table(['Tipo', 'Significado', 'Ejemplo de la cátedra'], [
        ['1:1', 'Una instancia de un lado se relaciona con una sola del otro.', 'ASIGNACION_AUTO: un EMPLEADO tiene un único AUTO, y viceversa.'],
        ['1:N', 'Una instancia de un lado se relaciona con muchas del otro.', 'DORM_OCUPANTE: un DORMITORIO aloja a muchos ESTUDIANTES.'],
        ['N:M', 'Muchas con muchas.', 'ESTUDIANTE_CLUB: un estudiante está en varios clubes y un club tiene varios estudiantes.'],
      ])}
      <p>Cuando el nombre va dentro del rombo, la cardinalidad se documenta gráficamente: las <strong>patas de gallo</strong> en el extremo de la línea simbolizan “muchos”.</p>

      <h2>Cardinalidad mínima y participación</h2>
      <p>Declara el rango admitido a cada lado. Sobre la línea: un <strong>óvalo</strong> significa mínimo 0 y una <strong>línea que la cruza</strong>, mínimo 1. En el ejemplo, un ESTUDIANTE tiene cardinalidad (1, 1) con su dormitorio y un CLUB tiene (0, N) estudiantes.</p>
      ${table(['Mínimo', 'Participación', 'Lectura', 'En Chen extendido'], [['0', 'Parcial u opcional', '“puede tener”', 'Línea simple'], ['1', 'Total u obligatoria', '“debe tener”', 'Línea doble']])}
      ${note('No confundas el <strong>grado de la interrelación</strong> (1:1, 1:N: el máximo de cada lado) con la <strong>cardinalidad del rol</strong> (min:MAX). En forma_pareja el grado es 1:1 y cada rol tiene cardinalidad (0:1).', 'warn')}

      <h2>Atributos de una relación</h2>
      <p>Algunos atributos no son de ninguna entidad sino del vínculo: la fecha de un préstamo no es del socio ni del ejemplar, sino de que <em>ese</em> socio se llevó <em>ese</em> ejemplar. Se dibujan como óvalos conectados al rombo. Si hay muchos, pueden listarse en una tabla aparte.</p>

      <h2>Roles y relaciones reflexivas</h2>
      <p>El <strong>rol</strong> es el papel que cumple una entidad en la relación. Suele ser implícito, pero hay que escribirlo cuando la relación es <strong>reflexiva</strong> (una entidad consigo misma): en forma_pareja, PERSONA participa dos veces, como esposo-1 y esposo-2; en es_delegado, ALUMNO participa como delegado y como representado.</p>

      <h2>Notaciones</h2>
      <p>La cátedra muestra cinco notaciones de cardinalidad: (1) Ross, (2) Bachman, (3) Martin (patas de gallo), (4) Chen (números en las líneas) y (5) Rumbaugh (OMT, antecesor de UML). Todas dicen lo mismo; en el parcial usá la que se vio en clase, Chen, y sé consistente.</p>

      <h2>Un diagrama completo</h2>
      <p>La biblioteca de la práctica, paso a paso:</p>
      ${lab(0)}
      ${lab(1)}`,
    labs: [
      { type: 'steps', title: 'El E-R de la biblioteca, paso a paso', fig: biblioteca, steps: [
        { k: 'Entidades', t: 'Del enunciado salen los sustantivos con identificador propio: EDITORIAL y LIBRO, cada una con su código subrayado.' },
        { k: 'publica (1:N)', t: 'Una editorial publica muchos libros; un libro tiene una sola editorial. La línea doble del lado de LIBRO dice que todo libro tiene editorial (participación total).' },
        { k: 'escribe (N:M)', t: 'Un libro puede tener más de un autor y un autor escribe muchos libros. Esta N:M se convertirá en la tabla LIBRO_AUTOR.' },
        { k: 'tiene (1:N)', t: 'Puede haber varios ejemplares por libro. Cada ejemplar tiene código propio y el atributo disponible (Si/No): por eso es fuerte. Si su número se repitiera en cada libro, sería débil.' },
        { k: 'presta (N:M con atributos)', t: 'Un socio se lleva muchos ejemplares y un ejemplar se presta muchas veces. Las fechas son atributos de la relación, no del socio ni del ejemplar.' },
      ] },
      { type: 'classify', title: '¿1:1, 1:N o N:M?', buckets: ['1:1', '1:N', 'N:M'], items: [
        { t: 'Un equipo de fútbol tiene un único presidente y un presidente preside un único club.', b: 0 },
        { t: 'Un departamento tiene muchos empleados y cada empleado pertenece a uno.', b: 1 },
        { t: 'Un cliente compra muchos productos y un producto lo compran muchos clientes.', b: 2 },
        { t: 'Una factura tiene muchos renglones de detalle.', b: 1 },
        { t: 'Un alumno es delegado de muchos alumnos y cada alumno tiene un delegado.', b: 1, why: 'Relación reflexiva 1:N sobre ALUMNO.' },
        { t: 'Un profesor dicta varias materias y una materia la dictan varios profesores.', b: 2 },
      ] },
    ],
    quiz: [
      { q: 'El grado de una relación es:', o: ['La cantidad de entidades que participan en ella', 'La cantidad máxima de instancias de cada lado', 'La cantidad de atributos de la relación', 'El mínimo de participación de cada entidad'], a: 0, e: 'Binaria (2), ternaria (3), N-aria.' },
      { q: 'En la notación de cardinalidad mínima de la cátedra, un óvalo sobre la línea indica:', o: ['Mínimo 0: participación opcional', 'Mínimo 1: participación obligatoria', 'Máximo N: muchas instancias', 'Que la entidad es débil'], a: 0, e: 'La línea que cruza indica mínimo 1.' },
      { q: 'La fecha de un préstamo es un atributo:', o: ['De la relación entre socio y ejemplar', 'Del socio', 'Del ejemplar', 'Derivado del libro'], a: 0, e: 'Describe el vínculo, no a ninguna de las dos entidades.' },
      { q: 'Es imprescindible nombrar los roles cuando la relación es:', o: ['Reflexiva', 'Binaria 1:N', 'De participación total', 'Ternaria'], a: 0, e: 'La misma entidad aparece dos veces: hay que distinguir qué papel cumple cada una.' },
      { q: 'Las patas de gallo en el extremo de una línea simbolizan:', o: ['Muchas instancias de ese lado', 'Participación obligatoria', 'Una entidad débil', 'Un atributo multivaluado'], a: 0, e: 'Notación de Martin.' },
      { q: 'En PADRES(MADRE, PADRE, HIJO) el grado es:', o: ['3', '2', '1', 'N:M'], a: 0, e: 'Tres entidades: es ternaria.' },
    ],
    sources: [{ title: 'Diapositivas Unidad III: Modelo E-R', ref: 'Gestión de Datos 2025', points: ['Relaciones, grado, tipos binarios, cardinalidad mínima, atributos de relación, rol, notaciones.', 'Ejemplo de la biblioteca.'] }],
  },
  {
    id: 'tecnica-de-modelado',
    module: 'm5',
    title: 'Técnica de modelado y casos',
    keywords: 'técnica modelado sustantivos verbos requisitos diagrama entidad relación ternaria SUMINISTRO proveedor artículo depósito COMPRAS VENTAS RRHH empresa constructora BOAT barcos delivery',
    tldr: 'La técnica de la cátedra: partir del <strong>texto de los requisitos</strong>, listar <mark>sustantivos</mark> (posibles entidades o atributos) y <mark>verbos</mark> (posibles relaciones), analizar las frases para fijar cardinalidades, dibujar el diagrama y completarlo con atributos y restricciones que el dibujo no expresa. Después vienen el pasaje a binarias, la normalización y la conversión a tablas.',
    goals: ['Aplicar la técnica de los sustantivos y los verbos.', 'Decidir si un concepto es entidad, atributo o relación.', 'Reconocer cuándo hace falta una relación ternaria.', 'Modelar el módulo de Compras del TP 1.'],
    body: `
      <h2>Los cinco pasos</h2>
      ${flow('Partir de la descripción textual del problema (los requisitos).', 'Hacer una lista de los <strong>sustantivos</strong> (posibles entidades o atributos) y de los <strong>verbos</strong> (posibles relaciones).', 'Analizando las frases, determinar la <strong>cardinalidad</strong> de las relaciones y otros detalles.', 'Elaborar el diagrama (o los diagramas).', 'Completar el modelo con la lista de atributos y las restricciones que no se pueden reflejar en el diagrama.')}
      <p>Dado lo rudimentario de la técnica, se necesita entrenamiento. Y el modelado no termina acá: después se transforman las relaciones múltiples en binarias (cuando corresponde), se normaliza y se convierte en tablas.</p>

      <h2>¿Entidad, atributo o relación?</h2>
      ${table(['Pregunta', 'Si la respuesta es sí'], [
        ['¿Tiene identificador propio y otros datos que me interesan?', 'Entidad (PROVEEDOR tiene CUIT, razón social, teléfono…).'],
        ['¿Solo describe a otra cosa y no tiene datos propios?', 'Atributo (el color de un artículo).'],
        ['¿Toma varios valores y no tiene más datos?', 'Atributo multivaluado (teléfonos). Si después le agregás tipo o descripción, pasa a ser entidad.'],
        ['¿Es una acción o un vínculo entre dos cosas, con fecha o cantidad?', 'Relación con atributos (presta, con fecha).'],
        ['¿Ese vínculo tiene a su vez relaciones con otras entidades?', 'Conviene convertirlo en entidad (ORDEN_COMPRA en lugar de una relación “compra”).'],
      ])}

      <h2>Cuándo es ternaria</h2>
      <p>SUMINISTRO(PROVEEDOR, ARTICULO, DEPOSITO): qué proveedor provee qué artículo <em>a qué depósito</em>. Si se parte en tres binarias (proveedor-artículo, artículo-depósito, proveedor-depósito), se pierde información: de “Cementos Avellaneda provee cemento” y “Cementos Avellaneda abastece el depósito norte” y “el depósito norte recibe cemento” no se puede deducir que Cementos Avellaneda le lleve cemento al depósito norte (puede que ese cemento lo traiga otro). Es la misma idea que verás en la 5FN.</p>
      ${note('En el parcial, una relación ternaria mal partida en binarias es uno de los errores más castigados. Preguntate: ¿el hecho necesita las tres entidades a la vez para ser verdadero?', 'exam')}

      <h2>El caso de la empresa constructora: módulo de Compras</h2>
      <p>Sustantivos del enunciado: pedido de compra, empleado, sector, cotización, proveedor, rubro, ranking, orden de compra, condición de pago, lugar de entrega, recepción, depósito, control de calidad, factura, pago. Verbos: solicita, cotiza, emite, recibe, factura, paga.</p>
      ${table(['Relación', 'Entidades', 'Cardinalidad', 'Por qué'], [
        ['pertenece', 'EMPLEADO – SECTOR', 'N:1', 'Un empleado trabaja en un sector.'],
        ['solicita', 'EMPLEADO – PEDIDO_COMPRA', '1:N', 'Cada pedido lo hace un empleado de un sector.'],
        ['clasifica', 'RUBRO – PROVEEDOR', '1:N', 'Los proveedores se clasifican por rubro (y tienen un ranking: atributo).'],
        ['cotiza', 'PROVEEDOR – PEDIDO_COMPRA (COTIZACION)', 'N:M con atributos', 'Se piden cotizaciones a varios proveedores por pedido; la cotización tiene precio y fecha: conviene como entidad.'],
        ['genera', 'COTIZACION – ORDEN_COMPRA', '1:0..1', 'La cotización elegida genera una orden.'],
        ['detalla', 'ORDEN_COMPRA – ARTICULO', 'N:M con cantidad y precio', 'Se transforma en DETALLE_OC.'],
        ['recibe', 'ORDEN_COMPRA – RECEPCION – DEPOSITO', '1:N y N:1', 'Una orden puede recibirse en varias entregas; RECEPCION es débil respecto de la orden.'],
        ['factura / paga', 'ORDEN_COMPRA – FACTURA_COMPRA – PAGO', '1:N, 1:N', 'Una factura puede pagarse en cuotas: PAGO es débil respecto de FACTURA.'],
      ])}
      ${lab(0)}`,
    labs: [
      { type: 'classify', title: '¿Entidad, atributo o relación?', intro: 'En el enunciado del delivery del TP 1.', buckets: ['Entidad', 'Atributo', 'Relación'], items: [
        { t: 'Restaurante', b: 0 },
        { t: 'Categoría del restaurante (italiana, asiática…), si solo interesa el nombre', b: 1, why: 'Si tuviera descripción o se filtrara mucho por ella, podría ser entidad.' },
        { t: 'Calificación que un cliente le da a un repartidor, con puntaje y comentario', b: 2, why: 'Vincula CLIENTE y REPARTIDOR (o el pedido) con atributos propios.' },
        { t: 'Pedido, con sus ítems, estado y fecha', b: 0 },
        { t: 'Código del cupón', b: 1, why: 'Es el identificador de la entidad CUPON.' },
        { t: 'Zona de cobertura asignada a un repartidor', b: 2, why: 'N:M entre REPARTIDOR y ZONA.' },
      ] },
    ],
    exercises: [
      { title: 'Diagrama E-R del módulo de Compras', official: '1.2', level: 3,
        prompt: '<p>Diseñe el E-R del módulo de COMPRAS de la empresa constructora: pedidos de compra de empleados de distintos sectores, cotizaciones a proveedores (clasificados por rubro y ranking), órdenes de compra con condiciones de pago y lugar de entrega, recepción en depósitos con control de calidad, facturas asociadas a órdenes y pagos. Entidades mínimas: PROVEEDOR, ARTICULO, RUBRO, PEDIDO_COMPRA, COTIZACION, ORDEN_COMPRA, RECEPCION, DEPOSITO, FACTURA_COMPRA, PAGO, EMPLEADO, SECTOR. Indique identificadores, cardinalidades, participación, débiles y ternarias.</p>',
        hints: ['ORDEN_COMPRA y ARTICULO es N:M: el detalle lleva cantidad y precio.', 'RECEPCION y PAGO pueden modelarse como débiles.'],
        solution: { explain: `<p>Entidades con identificador: SECTOR(<u>id_sector</u>, nombre), EMPLEADO(<u>legajo</u>, nombre), RUBRO(<u>id_rubro</u>, nombre), PROVEEDOR(<u>cuit</u>, razón_social, teléfonos [multivaluado], ranking), ARTICULO(<u>código</u>, descripción, precio), DEPOSITO(<u>id_depósito</u>, ubicación), PEDIDO_COMPRA(<u>nro_pedido</u>, fecha), COTIZACION(<u>nro_cotización</u>, fecha, validez), ORDEN_COMPRA(<u>nro_orden</u>, fecha, condición_pago, lugar_entrega), FACTURA_COMPRA(<u>nro_factura</u>, fecha, total).</p>
          <p>Débiles: RECEPCION(<u>nro_recepción</u> parcial, fecha, resultado_control_calidad), identificada por la orden; PAGO(<u>nro_pago</u> parcial, fecha, monto, forma), identificado por la factura.</p>
          <p>Relaciones: EMPLEADO N:1 SECTOR (total); EMPLEADO 1:N PEDIDO_COMPRA (todo pedido tiene un solicitante: total del lado del pedido); PEDIDO_COMPRA N:M ARTICULO con cantidad; PROVEEDOR N:1 RUBRO; PROVEEDOR 1:N COTIZACION y PEDIDO_COMPRA 1:N COTIZACION, con N:M COTIZACION–ARTICULO con precio cotizado; COTIZACION 1:0..1 ORDEN_COMPRA; ORDEN_COMPRA N:M ARTICULO con cantidad y precio; ORDEN_COMPRA 1:N RECEPCION (identificadora) y RECEPCION N:1 DEPOSITO; ORDEN_COMPRA 1:N FACTURA_COMPRA; FACTURA_COMPRA 1:N PAGO (identificadora). Ternaria: SUMINISTRO(PROVEEDOR, ARTICULO, DEPOSITO) si se registra qué proveedor abastece qué artículo a qué depósito.</p>` } },
      { title: 'Diagrama E-R del módulo de RRHH', official: '1.4', level: 3,
        prompt: '<p>Empleados con datos personales, títulos universitarios, cursos realizados, departamentos con sectores e historial de cambios, categorías (operario, mensual, jerárquico), revisaciones médicas anuales, accidentes, liquidación mensual con conceptos, SAC y aguinaldo, y grupo familiar.</p>',
        solution: { explain: '<p>EMPLEADO(<u>legajo</u>, dni, nombre, domicilio [compuesto], teléfonos [multivaluado], categoría [dominio: operario, mensual, jerárquico], fecha_ingreso, antigüedad [derivado]). DEPARTAMENTO 1:N SECTOR. Historial: relación EMPLEADO N:M SECTOR con atributos fecha_desde y fecha_hasta (o entidad HISTORIAL_SECTOR). TITULO_UNIVERSITARIO y CURSO: N:M con EMPLEADO con fecha y, para títulos, institución. REVISACION_MEDICA y ACCIDENTE: débiles o 1:N desde EMPLEADO con fecha y diagnóstico. LIQUIDACION(<u>período</u> parcial, identificada por el empleado) 1:N DETALLE con CONCEPTO_LIQUIDACION (haber, descuento, SAC). FAMILIAR débil: (legajo, nro_familiar, nombre, parentesco, fecha_nac).</p>' } },
    ],
    quiz: [
      { q: 'En la técnica de modelado de la cátedra, los verbos del enunciado son posibles:', o: ['Relaciones', 'Entidades', 'Atributos', 'Dominios'], a: 0, e: 'Los sustantivos son posibles entidades o atributos.' },
      { q: 'SUMINISTRO(PROVEEDOR, ARTICULO, DEPOSITO) no se puede partir en tres binarias porque:', o: ['Se perdería qué proveedor lleva qué artículo a qué depósito', 'Las relaciones binarias no admiten atributos', 'Un depósito no puede relacionarse con un proveedor', 'El modelo E-R no permite relaciones de grado 2 entre tres entidades'], a: 0, e: 'El hecho necesita las tres entidades a la vez.' },
      { q: '¿Qué conviene hacer si un vínculo entre dos entidades tiene a su vez relaciones con otras?', o: ['Convertirlo en una entidad', 'Convertirlo en un atributo multivaluado', 'Eliminarlo del diagrama', 'Hacerlo reflexivo'], a: 0, e: 'Por ejemplo, la compra se modela como ORDEN_COMPRA, que se relaciona con recepciones y facturas.' },
      { q: 'El último paso de la técnica es:', o: ['Completar con atributos y restricciones que el diagrama no expresa', 'Normalizar las tablas', 'Escribir el CREATE TABLE', 'Elegir el SGBD'], a: 0, e: 'Normalizar y pasar a tablas viene después, con otras técnicas.' },
    ],
    sources: [{ title: 'Apuntes del Mg. Ing. Gustavo E. Juárez', ref: 'Técnica para el modelado de datos con diagramas E-R', points: ['Cinco pasos y técnicas posteriores; ejemplos de la biblioteca y de BOAT Co.'] },
      { title: 'TP 1, ejercicios 2 a 6', ref: 'Gestión de Datos 2026', points: ['Módulos de Compras, Ventas y RRHH; delivery; crítica a la IA.'] }],
  },
);
export default L;
