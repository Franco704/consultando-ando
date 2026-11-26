/* Unidad I: Archivos. Medios de almacenamiento, archivo, registro, campo y clave, organizaciones y archivos hash.
   Diapositivas "Unidad I - Archivos" (2025) y TP 0, parte 1. */
import { note, def, table, lab, flow } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'medios-y-archivos',
    module: 'm1',
    title: 'Medios de almacenamiento, archivos y registros',
    keywords: 'almacenamiento principal secundario memoria volátil disco archivo fichero file registro campo dominio clave llave key registro lógico registro físico bloque página factor de bloqueo operaciones consulta query actualización inserción modificación eliminación organización método de acceso',
    tldr: 'Los datos viven en el <mark>almacenamiento secundario</mark> (disco), que es permanente pero lento; el <strong>principal</strong> (RAM) es rápido pero volátil y chico. Un <strong>archivo</strong> es un conjunto de <strong>registros</strong>, cada uno formado por <strong>campos</strong> que toman valores de un <strong>dominio</strong>. La <strong>clave</strong> identifica unívocamente al registro. El disco no transfiere registros sueltos sino <strong>bloques</strong> (registros físicos): todo el diseño de archivos busca leer la menor cantidad de bloques posible.',
    goals: ['Distinguir almacenamiento principal y secundario y explicar por qué el acceso a disco es el cuello de botella.', 'Definir archivo, registro, campo, dominio y clave.', 'Diferenciar registro lógico de registro físico (bloque o página) y calcular el factor de bloqueo.', 'Enumerar las operaciones sobre un archivo y distinguir organización de método de acceso.'],
    body: `
      <h2>Dos niveles de almacenamiento</h2>
      ${table(['', 'Almacenamiento principal', 'Almacenamiento secundario'], [
        ['Qué es', 'La memoria principal (RAM).', 'Dispositivos auxiliares: discos (HDD, SSD), cintas.'],
        ['Persistencia', '<strong>Volátil</strong>: se pierde al cortar la energía.', '<strong>Durable</strong>: la información permanece.'],
        ['Velocidad', 'Rápida (nanosegundos).', 'Lenta (micro a milisegundos): hay que reducir los accesos al mínimo.'],
        ['Tamaño', 'Chica para grandes volúmenes.', 'Grande y barata por byte.'],
        ['Para qué', 'Los datos que necesita la consulta en curso.', 'Guardar todo en forma permanente.'],
      ])}
      ${note('<strong>La idea que ordena toda la unidad:</strong> el acceso al almacenamiento secundario es el cuello de botella de los sistemas de información. Por eso se mide el costo de una búsqueda en <em>accesos a bloque</em>, no en comparaciones: comparar en memoria es gratis al lado de leer el disco.', 'exam')}

      <h2>Archivo, registro, campo y clave</h2>
      ${def('Archivo (fichero, file)', 'Conjunto finito de información estructurada en subconjuntos llamados registros, los cuales suelen estar guardados en dispositivos secundarios de almacenamiento.', 'Diapositivas de la cátedra, Unidad I.')}
      <ul>
        <li><strong>Registro</strong>: conjunto de <strong>campos</strong> que describen una misma ocurrencia (un alumno, un proveedor).</li>
        <li><strong>Campo</strong>: la unidad más chica a la que uno puede referirse; toma un valor de un conjunto de valores posibles o <strong>dominio</strong>.</li>
        <li><strong>Clave o llave (key)</strong>: campo o conjunto de campos que identifica en forma <strong>unívoca</strong> a un registro. Se usa para buscar, ordenar y relacionar.</li>
      </ul>
      ${table(['Legajo (clave)', 'Apellido', 'Nombre', 'DNI'], [['123', 'Pérez', 'Juan', '43434343'], ['456', 'Gómez', 'María', '44444444'], ['789', 'Juárez', 'Gustavo', '45454545']])}
      <p>En el archivo ALUMNOS de la diapositiva, cada fila es un registro, cada columna un campo, y <code>Legajo</code> es la clave. El DNI también identifica a cada alumno: sería una clave alternativa.</p>

      <h2>Registro lógico y registro físico</h2>
      ${table(['Registro lógico', 'Registro físico (bloque o página)'], [
        ['Lo que ve el programa: un alumno, una factura.', 'La unidad de transferencia entre el almacenamiento secundario y el principal.'],
        ['Tamaño según sus campos (por ejemplo, 150 bytes).', 'Tamaño fijo del dispositivo o del SGBD (por ejemplo, 4 KB u 8 KB).'],
      ])}
      <p>Un bloque contiene varios registros lógicos: así, con un solo acceso a disco se traen muchos registros. La cantidad que entra se llama <strong>factor de bloqueo</strong>:</p>
      <p class="formula">factor de bloqueo = ⌊ tamaño del bloque ÷ tamaño del registro ⌋ &nbsp;&nbsp; bloques = ⌈ cantidad de registros ÷ factor ⌉</p>
      <p>Se redondea hacia abajo el factor (un registro no se parte entre dos bloques) y hacia arriba los bloques (el último puede quedar a medias).</p>
      ${lab(0)}

      <h2>Operaciones sobre archivos</h2>
      ${table(['Operación', 'Qué hace'], [
        ['<strong>Recuperación o consulta</strong> (query)', 'Recupera un conjunto de registros según un criterio, <em>sin modificarlos</em>. La búsqueda es la operación base: casi todas las demás empiezan buscando.'],
        ['<strong>Inserción</strong> (alta)', 'Agrega un registro nuevo.'],
        ['<strong>Modificación</strong>', 'Cambia valores de un registro existente.'],
        ['<strong>Eliminación</strong> (baja)', 'Quita un registro existente.'],
      ])}
      <p>Inserción, modificación y eliminación son las tres formas de <strong>actualización</strong>.</p>

      <h2>Organización y método de acceso</h2>
      <ul>
        <li>La <strong>organización de archivo</strong> es el criterio para representar, almacenar y recuperar los registros en el soporte físico.</li>
        <li>El <strong>método de acceso</strong> son los pasos necesarios para almacenar y extraer los registros.</li>
      </ul>
      <p>Están íntimamente relacionados: algunos métodos solo se pueden aplicar en algunas organizaciones (la búsqueda binaria, por ejemplo, exige un archivo ordenado).</p>`,
    labs: [
      { type: 'calc', title: 'Factor de bloqueo y costo de un recorrido', intro: 'Los datos del TP 0 (ejercicio 4.2): 500.000 registros de 150 bytes en bloques de 4 KB. Cambiá los valores y mirá cómo se mueve el costo.',
        fields: [{ id: 'n', label: 'Cantidad de registros', value: 500000 }, { id: 'r', label: 'Tamaño del registro (bytes)', value: 150 }, { id: 'b', label: 'Tamaño del bloque (bytes)', value: 4096 }],
        run: ({ n, r, b }) => {
          if (!(n > 0 && r > 0 && b >= r)) return '<p>El bloque tiene que ser al menos tan grande como un registro.</p>';
          const f = Math.floor(b / r), bl = Math.ceil(n / f);
          return `<p>Factor de bloqueo: ⌊${b} ÷ ${r}⌋ = <strong>${f} registros por bloque</strong>.</p><p>Bloques del archivo: ⌈${n.toLocaleString('es-AR')} ÷ ${f}⌉ = <strong>${bl.toLocaleString('es-AR')} bloques</strong>.</p><p>Búsqueda lineal de una clave que existe: en promedio se lee la mitad, <strong>${Math.ceil(bl / 2).toLocaleString('es-AR')} accesos</strong>; si no existe, se leen los ${bl.toLocaleString('es-AR')}.</p>`;
        } },
    ],
    exercises: [
      { title: 'Definiciones de archivo, tabla, registro y clave', official: '0.1', level: 1,
        prompt: '<p>Responda: (1) ¿qué es un archivo de datos y para qué se usa? (2) Defina tabla de datos y registro. ¿Cuál es la estructura de un registro? (3) ¿Qué es una clave o llave y cuál es su uso? (4) ¿Qué operaciones se pueden realizar sobre un archivo? Describa la búsqueda.</p>',
        solution: { explain: `<ol>
          <li><strong>Archivo de datos</strong>: conjunto finito de información estructurada en registros, guardado en almacenamiento secundario para que persista. Se usa para conservar los datos de una organización y recuperarlos cuando se los necesita.</li>
          <li>Una <strong>tabla de datos</strong> es la vista bidimensional de un archivo: cada fila es un registro y cada columna un campo. Un <strong>registro</strong> es un conjunto de campos relacionados que describen una misma ocurrencia; su estructura es la lista de campos con su dominio (tipo y tamaño), por ejemplo <code>[Legajo: entero | Apellido: texto(25) | Nombre: texto(25) | DNI: texto(8)]</code>.</li>
          <li>La <strong>clave</strong> es el campo o conjunto de campos que identifica unívocamente a cada registro. Se usa para buscar un registro concreto, para ordenar el archivo, para construir índices y para relacionar registros de archivos distintos.</li>
          <li>Operaciones: <strong>consulta</strong> (recuperar sin modificar) y <strong>actualización</strong> (inserción, modificación y eliminación). La <strong>búsqueda</strong> localiza el o los registros que cumplen un criterio: en un archivo desordenado es lineal (se lee registro por registro hasta encontrarlo o llegar al final); en uno ordenado puede ser binaria; con hash o índice se va directo al bloque.</li></ol>` } },
      { title: 'Diseño de registros con clave primaria', official: '0.2', level: 1,
        prompt: '<p>Dé un ejemplo de registro con al menos 5 atributos para (a) proveedores de materiales de construcción, (b) clientes de un e-commerce y (c) productos de una ferretería, indicando la clave primaria.</p>',
        solution: { explain: `${table(['Archivo', 'Estructura del registro', 'Clave primaria'], [
          ['Proveedores', 'ID_Proveedor | Nombre | Dirección | Teléfono | Email | Especialidad | Estado', 'ID_Proveedor'],
          ['Clientes', 'ID_Cliente | Nombre | Email | Teléfono | Dirección_Envío | Fecha_Registro | Estado', 'ID_Cliente'],
          ['Productos', 'ID_Producto | Nombre | Categoría | Precio | Stock | Proveedor | Descripción', 'ID_Producto'],
        ])}<p>Conviene que la clave sea un código artificial y estable: el nombre o el email pueden cambiar o repetirse. El email del cliente puede declararse además como clave alternativa (único).</p>` } },
    ],
    quiz: [
      { q: '¿Por qué el costo de una búsqueda en archivos se mide en accesos a bloque y no en comparaciones?', o: ['Porque leer el almacenamiento secundario es órdenes de magnitud más lento que comparar en memoria', 'Porque las comparaciones de claves siempre se hacen dentro del disco y no consumen tiempo de CPU', 'Porque los registros lógicos se transfieren de a uno entre el disco y la memoria principal', 'Porque la memoria principal es volátil y por eso no puede usarse para comparar las claves'], a: 0, e: 'El acceso al almacenamiento secundario es el cuello de botella; las comparaciones en RAM son despreciables al lado de cada lectura de bloque.' },
      { q: 'Un registro físico, también llamado bloque o página, es:', o: ['La unidad de transferencia entre el almacenamiento secundario y el principal', 'El conjunto de campos que describe una ocurrencia, como un alumno o una factura', 'El campo o conjunto de campos que identifica de forma unívoca a un registro', 'Un registro que ya fue grabado en el disco y no puede modificarse más'], a: 0, e: 'El registro lógico es lo que ve el programa; el físico (bloque) es lo que viaja entre disco y memoria, y suele contener varios lógicos.' },
      { q: 'Con bloques de 4096 bytes y registros de 150 bytes, el factor de bloqueo es:', o: ['27', '28', '27,3', '26'], a: 0, e: '4096 ÷ 150 = 27,3; se redondea hacia abajo porque un registro no se parte entre dos bloques.' },
      { q: '¿Cuál de estas operaciones NO es una actualización?', o: ['La consulta', 'La inserción', 'La modificación', 'La eliminación'], a: 0, e: 'La consulta recupera registros sin modificarlos. Inserción, modificación y eliminación son los tres tipos de actualización.' },
      { q: 'La organización de un archivo y su método de acceso:', o: ['Están íntimamente relacionados: algunos métodos solo se aplican en ciertas organizaciones', 'Son independientes: cualquier método de acceso funciona sobre cualquier organización', 'Son sinónimos: los dos nombran el criterio para ubicar físicamente los registros', 'Solo importan en el almacenamiento principal, porque el disco se recorre siempre en orden'], a: 0, e: 'La búsqueda binaria, por ejemplo, solo puede usarse si el archivo está ordenado por la clave.' },
      { q: 'El dominio de un campo es:', o: ['El conjunto de valores posibles que puede tomar', 'El campo que identifica unívocamente al registro', 'La cantidad de registros que entran en un bloque', 'El archivo al que pertenece ese campo'], a: 0, e: 'Cada campo toma un valor particular de un conjunto de valores posibles, su dominio.' },
    ],
    sources: [{ title: 'Diapositivas de la cátedra, Unidad I: Archivos', ref: 'Gestión de Datos 2025, UTN-FRT', points: ['Medios de almacenamiento: principal y secundario.', 'Archivo, registro, campo, dominio y clave (ejemplo del archivo ALUMNOS).', 'Registros lógicos y físicos; operaciones; organización y método de acceso.'] },
      { title: 'Fundamentos de bases de datos', ref: 'Silberschatz, Korth y Sudarshan, 5.ª ed., cap. 11', points: ['Organización de registros en archivos y almacenamiento en bloques.'] }],
  },
  {
    id: 'organizaciones-de-archivo',
    module: 'm1',
    title: 'Archivos en cúmulo y secuenciales',
    keywords: 'organización de archivos desordenado cúmulo heap pila secuencial ordenado búsqueda lineal búsqueda binaria orden lineal logarítmico inserción borrado costo comparación heap hash secuencial indexado B+tree',
    tldr: 'Hay cuatro organizaciones: <mark>cúmulo</mark> (desordenado), <mark>secuencial</mark> (ordenado por la clave), <mark>hash</mark> y <mark>secuencial indexado</mark>. El cúmulo inserta al final en un paso pero solo admite búsqueda <strong>lineal</strong> (costo proporcional a N). El secuencial admite búsqueda <strong>binaria</strong> (costo logarítmico) pero insertar y borrar es caro porque hay que mantener el orden.',
    goals: ['Enumerar las cuatro organizaciones de archivo de la cátedra.', 'Comparar cúmulo y secuencial en búsqueda, inserción y borrado.', 'Calcular el costo de una búsqueda lineal y de una binaria.', 'Elegir la organización según el tipo de consulta.'],
    body: `
      <h2>Las cuatro organizaciones</h2>
      ${flow('<strong>Desordenado o en cúmulo</strong> (heap): los registros quedan en el orden en que se insertan.', '<strong>Ordenado o secuencial</strong>: los registros se guardan ordenados por el valor de la clave.', '<strong>Hash</strong> (acceso directo): una función calcula en qué cubeta está el registro. Próxima lección.', '<strong>Secuencial indexado</strong>: un archivo secuencial con un índice para no recorrerlo. Módulo siguiente.')}

      <h2>Archivo en cúmulo</h2>
      <ul>
        <li>No hay ningún criterio de orden: cada registro se agrega <strong>al final</strong>, así que la inserción es muy eficiente (un acceso).</li>
        <li>Solo se puede aplicar la <strong>búsqueda lineal</strong>: leer uno por uno los registros hasta encontrar el buscado o llegar al fin del archivo.</li>
        <li>El tiempo de búsqueda crece en <strong>orden lineal</strong> con la cantidad de datos N: si el archivo se duplica, la búsqueda tarda el doble.</li>
      </ul>

      <h2>Archivo secuencial</h2>
      <ul>
        <li>Los registros forman una secuencia ordenada por la clave.</li>
        <li>Se puede aplicar la <strong>búsqueda binaria</strong>: se lee la mitad del archivo; si la clave buscada es menor, se repite en la mitad inferior, y si no, en la superior. Cada lectura descarta la mitad de lo que queda.</li>
        <li>El tiempo crece en <strong>orden logarítmico</strong>: con 18.519 bloques alcanzan ⌈log₂ 18.519⌉ = 15 lecturas, contra 9.260 en promedio de la lineal.</li>
        <li>La inserción y el borrado son <strong>problemáticos</strong>: para mantener el orden hay que desplazar registros (o usar un archivo de novedades que después se intercala).</li>
      </ul>
      ${lab(0)}

      <h2>Comparación de costos</h2>
      ${table(['Estructura', 'Búsqueda puntual', 'Búsqueda por rango', 'Inserción', 'Recorrido ordenado', 'Uso típico'], [
        ['Cúmulo (heap)', 'O(n)', 'O(n)', 'O(1)', 'O(n log n): hay que ordenar', 'Cargas masivas, tablas chicas, logs'],
        ['Hash estático', 'O(1) ideal', 'O(n): el hash desordena', 'O(1) promedio', 'O(n log n)', 'Búsquedas exactas por clave'],
        ['Secuencial indexado', 'O(log n)', 'O(log n + k)', 'O(n): mantener el orden', 'O(n)', 'Datos que se leen ordenados'],
        ['Árbol B+', 'O(log n)', 'O(log n + k)', 'O(log n)', 'O(n): hojas enlazadas', 'Estándar de los SGBD'],
      ])}
      <p>k es la cantidad de registros del rango. Esta tabla es el ejercicio 4.1 del TP 0: fijate que ninguna estructura gana en todo, y que el árbol B+ es el mejor compromiso, por eso lo usan todos los SGBD modernos.</p>
      ${note('En el parcial suelen pedir “¿qué organización conviene si…?”. Si se busca siempre por igualdad de clave: hash. Si hay rangos o hay que listar ordenado: secuencial indexado o árbol B+. Si casi solo se agregan registros y rara vez se buscan: cúmulo.', 'exam')}`,
    labs: [
      { type: 'calc', title: 'Búsqueda lineal contra binaria', intro: 'Cuántos bloques hay que leer, en promedio, para encontrar un registro.',
        fields: [{ id: 'n', label: 'Bloques del archivo', value: 18519 }],
        run: ({ n }) => {
          if (!(n >= 1)) return '<p>Ingresá una cantidad de bloques.</p>';
          const lin = Math.ceil(n / 2), bin = Math.ceil(Math.log2(n + 1));
          return `<p>Lineal (cúmulo): en promedio <strong>${lin.toLocaleString('es-AR')}</strong> lecturas; en el peor caso, ${n.toLocaleString('es-AR')}.</p><p>Binaria (secuencial): como máximo <strong>${bin}</strong> lecturas (⌈log₂(${n.toLocaleString('es-AR')} + 1)⌉).</p><p>La binaria es <strong>${(lin / bin).toLocaleString('es-AR', { maximumFractionDigits: 0 })} veces</strong> más rápida. Duplicá los bloques: la lineal se duplica y la binaria suma una sola lectura.</p>`;
        } },
      { type: 'classify', title: '¿Qué organización conviene?', buckets: ['Cúmulo', 'Secuencial', 'Hash', 'Secuencial indexado o árbol B+'], items: [
        { t: 'Registro de accesos al sistema: se escriben miles de líneas por hora y casi nunca se consultan.', b: 0, why: 'Insertar al final es lo más barato y las búsquedas son raras.' },
        { t: 'Buscar un socio por su número exacto, cientos de veces por minuto, sin listados.', b: 2, why: 'Igualdad de clave: el hash va directo a la cubeta.' },
        { t: 'Listar las facturas entre dos fechas y también buscar una por número.', b: 3, why: 'Hay rangos y búsquedas puntuales: el índice ordenado resuelve las dos.' },
        { t: 'Archivo maestro de sueldos que se procesa entero una vez por mes, en orden de legajo, y casi no cambia.', b: 1, why: 'Se recorre completo y ordenado; las altas son pocas y pueden intercalarse en el proceso mensual.' },
        { t: 'Buscar artículos cuyo precio esté entre $1.000 y $5.000.', b: 3, why: 'El hash desordena las claves y no sirve para rangos.' },
      ] },
    ],
    exercises: [
      { title: 'Tabla comparativa de estructuras', official: '0.4', level: 2,
        prompt: '<p>Compare en una tabla Heap, Hash estático, Secuencial indexado y B+Tree para: búsqueda puntual, búsqueda por rango, inserción, eliminación y recorrido ordenado.</p>',
        solution: { explain: `${table(['', 'Heap', 'Hash estático', 'Secuencial indexado', 'B+Tree'], [
          ['Búsqueda puntual', 'O(n)', 'O(1) ideal', 'O(log n)', 'O(log n)'],
          ['Búsqueda por rango', 'O(n)', 'O(n)', 'O(log n + k)', 'O(log n + k)'],
          ['Inserción', 'O(1)', 'O(1) promedio', 'O(n)', 'O(log n)'],
          ['Eliminación', 'O(n): primero hay que buscar', 'O(1) promedio', 'O(n) o marca de borrado', 'O(log n)'],
          ['Recorrido ordenado', 'O(n log n)', 'O(n log n)', 'O(n)', 'O(n)'],
        ])}<p>Conclusión: el B+Tree es el único que no tiene ninguna operación lineal salvo el recorrido completo, que es inevitable. El hash gana solo en igualdad exacta.</p>` } },
    ],
    quiz: [
      { q: 'En un archivo en cúmulo, ¿qué búsqueda se puede aplicar?', o: ['Solo la lineal, registro por registro', 'La binaria, porque los registros tienen clave', 'La directa, calculando la dirección con la clave', 'La indexada, porque todo archivo tiene un índice primario'], a: 0, e: 'Sin ningún orden, la única forma es recorrer hasta encontrarlo o llegar al fin del archivo.' },
      { q: '¿Cuál es la principal desventaja del archivo secuencial?', o: ['La inserción y el borrado, porque hay que mantener el orden', 'La búsqueda, porque solo admite búsqueda lineal', 'Que no puede tener clave primaria', 'Que ocupa el doble de bloques que un cúmulo'], a: 0, e: 'Mantener el orden obliga a desplazar registros o a usar archivos de novedades.' },
      { q: 'Si un archivo secuencial pasa de 1.000 a 2.000 bloques, la búsqueda binaria necesita en el peor caso:', o: ['Una lectura más', 'El doble de lecturas', 'Diez lecturas más', 'La misma cantidad'], a: 0, e: 'Crecimiento logarítmico: duplicar N suma 1 a log₂ N (de 10 a 11).' },
      { q: '¿Para qué consulta NO sirve un archivo hash?', o: ['Listar los registros cuya clave está en un rango', 'Buscar un registro por igualdad de clave', 'Insertar un registro nuevo', 'Eliminar un registro conociendo su clave'], a: 0, e: 'La función hash dispersa las claves: claves vecinas quedan en cubetas cualesquiera, así que un rango obliga a leer todo.' },
      { q: 'El crecimiento del tiempo de búsqueda en un archivo en cúmulo es:', o: ['Lineal', 'Logarítmico', 'Constante', 'Cuadrático'], a: 0, e: 'Proporcional a la masa de datos N.' },
    ],
    sources: [{ title: 'Diapositivas de la cátedra, Unidad I', ref: 'Gestión de Datos 2025', points: ['Archivos desordenados o en cúmulo: orden lineal.', 'Archivos ordenados o secuenciales: búsqueda binaria, orden logarítmico.'] }],
  },
  {
    id: 'archivos-hash',
    module: 'm1',
    title: 'Archivos hash y colisiones',
    keywords: 'hash hashing acceso directo función hash cubeta bucket tabla hash puntero función módulo plegado colisión sinónimos desborde encadenado área de desborde común hash múltiple rehashing capacidad ranuras slots',
    tldr: 'Un <mark>archivo hash</mark> (de acceso directo) usa una <strong>función hash h(x)</strong> que transforma la clave en el número de una <strong>cubeta</strong> (bucket) donde se espera encontrar el registro. Cuando dos claves caen en la misma cubeta son <strong>sinónimos</strong> y hay una <strong>colisión</strong>; si la cubeta se llena, hace falta un mecanismo de desborde: <strong>encadenado</strong>, <strong>área de desborde común</strong> o <strong>rehashing</strong>.',
    goals: ['Explicar el funcionamiento de un archivo hash: función, tabla hash y cubetas.', 'Aplicar las funciones módulo y plegado.', 'Definir colisión y sinónimo y comparar los tres mecanismos de gestión.', 'Resolver el ejercicio del TP 0: capacidad de la cubeta, inserción con desborde encadenado y modificaciones.'],
    body: `
      <h2>Cómo funciona</h2>
      <p>La función hash toma como argumento el valor de la clave y devuelve una dirección: el número de una <strong>cubeta</strong> o bucket. Por razones técnicas (por ejemplo, para que el archivo sea reubicable), cada valor de h(x) se asocia a una entrada de una <strong>tabla hash</strong>, y cada entrada tiene un puntero a su cubeta.</p>
      ${flow('Clave x (por ejemplo, TUCUMÁN).', 'h(x) calcula un número entre 0 y B − 1 (B = cantidad de entradas de la tabla hash).', 'La tabla hash da el puntero a la cubeta.', 'Se lee ese bloque: en el caso ideal, <strong>un solo acceso</strong>.')}

      <h2>La función hash</h2>
      <p>Su elección es crítica: tiene que distribuir los registros de la manera más <strong>uniforme</strong> posible a lo largo del archivo. Dos funciones usuales:</p>
      <ul>
        <li><strong>Módulo</strong> (división): se divide la clave por un entero predeterminado y se toma el <strong>resto</strong>. h(x) = x MOD B. Conviene que B sea primo.</li>
        <li><strong>Plegado</strong>: la clave en binario se parte en secciones de la misma longitud, y la suma de esas secciones es el valor de la función.</li>
      </ul>

      <h2>Colisiones</h2>
      ${def('Colisión', 'Las funciones hash no siempre garantizan una dirección unívoca: es posible que más de un registro tenga asignada la misma cubeta. Esos registros son sinónimos y se genera una colisión, que requiere un mecanismo de gestión.', 'Diapositivas de la cátedra.')}
      ${table(['Mecanismo', 'Cómo funciona', 'A favor', 'En contra'], [
        ['<strong>Desborde encadenado</strong>', 'Cuando la cubeta se llena, se le encadena con un puntero un bloque de desborde, y así sucesivamente.', 'Simple; nunca se “llena” el archivo.', 'Cadenas largas: cada eslabón es un acceso más.'],
        ['<strong>Área de desborde común</strong>', 'Los registros que no entran van a una zona separada compartida por todas las cubetas.', 'No hay que reservar bloques por cubeta.', 'El área se vuelve un cúmulo: búsqueda lineal adentro.'],
        ['<strong>Hash múltiple o rehashing</strong>', 'Si la cubeta está llena, se aplica una segunda función (y una tercera…) para obtener otra dirección.', 'Sin punteros ni áreas extra.', 'Borrar es complicado; las funciones deben recorrer todo el archivo.'],
      ])}

      <h2>Capacidad de la cubeta</h2>
      <p>Si la cubeta es un buffer de tamaño fijo y debe guardar el puntero al bloque de desborde, entran:</p>
      <p class="formula">ranuras = ⌊ (buffer − puntero) ÷ registro ⌋</p>
      <p>En el TP 0: ⌊(1024 − 15) ÷ 280⌋ = ⌊3,6⌋ = <strong>3 registros por cubeta</strong>.</p>

      <h2>Probalo: las ciudades del TP 0</h2>
      <p>Función “cantidad de letras MOD 5”, 5 cubetas de 3 ranuras. Insertá en orden y mirá qué pasa con la cubeta 2.</p>
      ${lab(0)}
      ${note('Ocho de las trece ciudades tienen 7 letras, así que caen todas en la cubeta 2: la función es mala porque <strong>no distribuye uniformemente</strong>. La cubeta 3 queda vacía y la 2 necesita dos bloques de desborde. Este análisis es lo que se espera en el parcial además del gráfico.', 'exam')}

      <h2>Una función mejor: suma de letras</h2>
      <p>El ejercicio de la ferretería usa (Σ valor de cada letra, A = 1 … Z = 26) MOD 7. La distribución es mucho más pareja. Con cubetas de 2 ranuras:</p>
      ${lab(1)}`,
    labs: [
      { type: 'hash', title: 'Ciudades argentinas: cantidad de letras MOD 5', claves: ['CÓRDOBA', 'MENDOZA', 'ROSARIO', 'TUCUMÁN', 'SALTA', 'NEUQUÉN', 'POSADAS', 'USHUAIA', 'BARILOCHE', 'RESISTENCIA', 'PARANÁ', 'JUJUY', 'FORMOSA'], B: 5, capacidad: 3, funcion: 'letras',
        despues: [['eliminar', 'NEUQUÉN'], ['insertar', 'CATAMARCA'], ['modificar', 'ROSARIO', 'RAWSON']] },
      { type: 'hash', title: 'Artículos de ferretería: suma de letras MOD 7', claves: ['MARTILLO', 'DESTORNILLADOR', 'TALADRO', 'SIERRA', 'CLAVOS', 'TORNILLOS', 'LLAVE', 'PINZA', 'CEMENTO', 'ARENA', 'CAL', 'PINTURA', 'BROCHA', 'RODILLO', 'CINTA', 'MASILLA'], B: 7, capacidad: 2, funcion: 'suma' },
    ],
    exercises: [
      { title: 'Archivo hash, hashing y colisiones', official: '0.3', level: 1,
        prompt: '<p>¿Qué es un archivo hash? ¿Qué es hashing? ¿Qué son las colisiones?</p>',
        solution: { explain: '<p>Un <strong>archivo hash</strong> (o de acceso directo) particiona los registros en cubetas mediante una función h(x) que, a partir de la clave, devuelve la dirección de la cubeta donde está el registro. <strong>Hashing</strong> es la técnica de calcular esa dirección con la función, en lugar de buscarla recorriendo o con un índice: en el caso ideal, un solo acceso. Una <strong>colisión</strong> ocurre cuando dos claves distintas (sinónimos) obtienen la misma dirección; si la cubeta se llena, hay que gestionar el desborde (encadenado, área común o rehashing).</p>' } },
      { title: 'Hash de ciudades argentinas con desborde encadenado', official: '0.3', level: 2,
        prompt: '<p>CÓRDOBA, MENDOZA, ROSARIO, TUCUMÁN, SALTA, NEUQUÉN, POSADAS, USHUAIA, BARILOCHE, RESISTENCIA, PARANÁ, JUJUY, FORMOSA. Hash de 5 entradas (0 a 4), función “cantidad de letras MOD 5”. (a) Con buffer de 1024 bytes, registro de 280 y puntero de 15, determine la capacidad de la cubeta. (b) Inserte con desborde encadenado y grafique. (c) Elimine NEUQUÉN, agregue CATAMARCA y cambie ROSARIO por RAWSON; grafique el resultado.</p>',
        hints: ['Las letras con tilde cuentan como una letra (TUCUMÁN tiene 7).', 'Modificar la clave cambia el valor de h(x): es una baja más un alta.'],
        solution: { explain: `<p><strong>(a)</strong> (1024 − 15) ÷ 280 = 3,6 → <strong>3 registros por cubeta</strong>; sobran 1009 − 840 = 169 bytes sin usar.</p>
          <p><strong>(b)</strong> h(x): SALTA y JUJUY 5 → 0; RESISTENCIA 11 y PARANÁ 6 → 1; BARILOCHE 9 → 4; las otras ocho (7 letras) → 2.</p>
          ${table(['Cubeta', 'Bloque principal', 'Desborde 1', 'Desborde 2'], [['0', 'SALTA, JUJUY', '', ''], ['1', 'RESISTENCIA, PARANÁ', '', ''], ['2', 'CÓRDOBA, MENDOZA, ROSARIO', 'TUCUMÁN, NEUQUÉN, POSADAS', 'USHUAIA, FORMOSA'], ['3', '(vacía)', '', ''], ['4', 'BARILOCHE', '', '']])}
          <p>Hubo 9 colisiones (13 registros en 4 cubetas ocupadas) y 2 bloques de desborde. Buscar FORMOSA cuesta 3 accesos.</p>
          <p><strong>(c)</strong> NEUQUÉN sale del desborde 1 de la cubeta 2. CATAMARCA (9 letras) → 4, junto a BARILOCHE. ROSARIO sale de la cubeta 2 y RAWSON (6 letras) entra en la 1.</p>
          ${table(['Cubeta', 'Bloque principal', 'Desborde 1', 'Desborde 2'], [['0', 'SALTA, JUJUY', '', ''], ['1', 'RESISTENCIA, PARANÁ, RAWSON', '', ''], ['2', 'CÓRDOBA, MENDOZA, (libre)', 'TUCUMÁN, POSADAS, (libre)', 'USHUAIA, FORMOSA'], ['3', '(vacía)', '', ''], ['4', 'BARILOCHE, CATAMARCA', '', '']])}
          <p>Conclusión: la función agrupa casi todo en la cubeta 2 porque muchos nombres tienen 7 letras; una función como la suma de las letras distribuye mejor.</p>` } },
      { title: 'Hash de artículos de ferretería', official: '0.3', level: 2,
        prompt: '<p>Martillo, Destornillador, Taladro, Sierra, Clavos, Tornillos, Llave, Pinza, Cemento, Arena, Cal, Pintura, Brocha, Rodillo, Cinta, Masilla. Hash de 7 entradas, función (Σ valor de cada carácter) MOD 7 con A = 1 … Z = 26. (a) Inserte con desborde encadenado (cubetas de 2 registros) y grafique. (b) ¿Cuántas colisiones se produjeron?</p>',
        solution: { explain: `${table(['Artículo', 'Σ', 'h'], [['Martillo', '100', '2'], ['Destornillador', '166', '5'], ['Taladro', '71', '1'], ['Sierra', '70', '0'], ['Clavos', '72', '2'], ['Tornillos', '134', '1'], ['Llave', '52', '3'], ['Pinza', '66', '3'], ['Cemento', '75', '5'], ['Arena', '39', '4'], ['Cal', '16', '2'], ['Pintura', '99', '1'], ['Brocha', '47', '5'], ['Rodillo', '85', '1'], ['Cinta', '47', '5'], ['Masilla', '67', '4']])}
          ${table(['Cubeta', 'Principal', 'Desborde'], [['0', 'Sierra', ''], ['1', 'Taladro, Tornillos', 'Pintura, Rodillo'], ['2', 'Martillo, Clavos', 'Cal'], ['3', 'Llave, Pinza', ''], ['4', 'Arena, Masilla', ''], ['5', 'Destornillador, Cemento', 'Brocha, Cinta'], ['6', '(vacía)', '']])}
          <p><strong>(b)</strong> Se producen <strong>10 colisiones</strong> (16 registros en 6 cubetas ocupadas: 16 − 6) y 3 bloques de desborde. Brocha y Cinta suman lo mismo (47): son sinónimos aunque no se parezcan.</p>` } },
    ],
    quiz: [
      { q: 'En un archivo hash, la función h(x) devuelve:', o: ['La dirección de la cubeta donde se espera encontrar el registro', 'La posición del registro dentro del archivo ordenado por clave', 'El puntero al bloque de desborde de la cubeta', 'La cantidad de registros que entran en cada cubeta'], a: 0, e: 'Toma la clave y devuelve una dirección (bucket), en general a través de una tabla hash con punteros.' },
      { q: 'Dos registros con claves distintas que obtienen la misma dirección se llaman:', o: ['Sinónimos, y producen una colisión', 'Duplicados, y violan la clave primaria', 'Desbordes, y van al área común', 'Homónimos, y la función los separa sola'], a: 0, e: 'Son sinónimos: hay colisión y hace falta un mecanismo para gestionarla.' },
      { q: 'La función módulo consiste en:', o: ['Dividir la clave por un entero y tomar el resto', 'Partir la clave en binario en secciones y sumarlas', 'Elevar la clave al cuadrado y tomar los dígitos centrales', 'Contar los caracteres de la clave'], a: 0, e: 'h(x) = x MOD B. Partir en secciones y sumar es el plegado.' },
      { q: '¿Qué mecanismo encadena con un puntero un bloque nuevo a la cubeta llena?', o: ['Desborde encadenado', 'Área de desborde común', 'Rehashing', 'Plegado'], a: 0, e: 'El área común es una zona compartida; el rehashing aplica otra función.' },
      { q: 'Con buffer de 1024 bytes, registros de 280 y puntero de 15, la cubeta guarda:', o: ['3 registros', '4 registros', '3,6 registros', '2 registros'], a: 0, e: '⌊(1024 − 15) ÷ 280⌋ = ⌊3,6⌋ = 3.' },
      { q: 'En el ejercicio de las ciudades, la función “letras MOD 5” es mala porque:', o: ['No distribuye uniformemente: casi todas caen en la misma cubeta', 'Produce valores fuera del rango 0 a 4', 'No admite claves con tilde', 'Obliga a usar rehashing'], a: 0, e: 'Ocho ciudades tienen 7 letras y van a la cubeta 2, mientras la 3 queda vacía.' },
      { q: 'Modificar el valor de la clave de un registro en un archivo hash equivale a:', o: ['Una baja seguida de un alta, porque cambia h(x)', 'Reescribir el registro en la misma ranura', 'Mover el registro al área de desborde', 'Recalcular la función para todo el archivo'], a: 0, e: 'Con otra clave cambia la cubeta: hay que sacarlo de la vieja e insertarlo en la nueva.' },
    ],
    sources: [{ title: 'Diapositivas de la cátedra, Unidad I', ref: 'Gestión de Datos 2025', points: ['Archivos hash: función, tabla hash y cubetas.', 'Funciones módulo y plegado.', 'Colisiones: desborde encadenado, área de desborde común y hash múltiple.'] },
      { title: 'TP 0, ejercicio 3', ref: 'Gestión de Datos 2026', points: ['Ciudades con letras MOD 5 y ferretería con suma MOD 7.'] }],
  },
);
export default L;
