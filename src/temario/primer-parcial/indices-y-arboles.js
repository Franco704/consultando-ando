/* Unidad I (segunda parte): archivos secuenciales indexados, tipos de índice y árboles AVL, B y B+.
   Diapositivas "Unidad I - Archivos" (2025) y TP 0, ejercicios 1.7 y 4. */
import { note, def, table, lab, flow } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'indices',
    module: 'm2',
    title: 'Archivos secuenciales indexados',
    keywords: 'índice indice secuencial indexado clave puntero índice primario principal secundario denso indexado perfecto escaso disperso indexado por bloques cubrimiento multinivel niveles',
    tldr: 'Un <mark>índice</mark> es un archivo chico con dos campos, <strong>clave y puntero</strong>, que permite buscar en él (que cabe en memoria) y leer del archivo de datos solo el bloque necesario. El índice <strong>primario</strong> va sobre la clave; los <strong>secundarios</strong>, sobre otros campos. Es <strong>denso</strong> si tiene una entrada por registro y <strong>disperso</strong> si tiene una por bloque (con la clave mayor del bloque). Si el índice crece demasiado, se indexa el índice: <strong>multinivel</strong>.',
    goals: ['Explicar para qué se agrega un índice a un archivo secuencial.', 'Distinguir índice primario de secundario.', 'Distinguir índice denso (indexado perfecto) de disperso (indexado por bloques).', 'Calcular el tamaño y el costo de un índice de uno o varios niveles.'],
    body: `
      <h2>La idea del índice</h2>
      <p>El archivo de datos no cabe entero en memoria. La idea es buscar en una estructura auxiliar mucho más pequeña, el <strong>índice</strong>, y acceder solo a los bloques necesarios del archivo de datos.</p>
      ${table(['Archivo índice', 'Archivo de datos'], [['Clave + puntero. Chico: puede caber en memoria principal.', 'Toda la información. Voluminoso: no cabe en memoria.']])}

      <h2>Índice primario y secundario</h2>
      ${table(['', 'Índice primario o principal', 'Índice secundario'], [
        ['Sobre qué campo', 'La clave.', 'Otros campos (apellido, fecha, localidad).'],
        ['Valores', 'Únicos: garantiza la univocidad entre clave y registro.', 'Pueden repetirse.'],
        ['Cuántos', 'Al menos uno en todo archivo secuencial indexado.', 'Los que hagan falta, pero cada uno se actualiza en cada alta, baja o modificación: muchos índices degradan la performance.'],
      ])}

      <h2>Denso o disperso</h2>
      ${table(['', 'Índice denso', 'Índice escaso o disperso'], [
        ['Esquema', '<strong>Indexado perfecto</strong>', '<strong>Indexado por bloques</strong>'],
        ['Entradas', 'Una por cada registro: tantas como el archivo de datos.', 'Una por cada bloque del archivo de datos.'],
        ['Qué clave guarda', 'La de cada registro.', 'La clave <strong>mayor</strong> del bloque (cubrimiento).'],
        ['Requisito', 'El archivo de datos puede estar desordenado.', 'El archivo de datos tiene que estar ordenado por la clave.'],
        ['Cuándo', 'Índice chico o archivo desordenado.', 'Cuando el índice denso sería muy grande para caber en memoria.'],
      ])}
      <p>En el disperso, para buscar la clave K se busca en el índice la primera entrada con clave ≥ K y se lee ese bloque: K está ahí o no está en el archivo.</p>
      ${lab(0)}

      <h2>Indexado por niveles</h2>
      <p>Si el archivo de datos y el índice son muy grandes, se particiona el índice en varios niveles: un índice de segundo nivel (disperso) sobre el índice de primer nivel. Cada nivel divide el tamaño por el factor de bloqueo del índice, así que unos pocos niveles alcanzan para millones de registros. Es exactamente la idea que generalizan los árboles B.</p>
      ${table(['Datos', 'Índice de 1.er nivel', 'Índice de 2.º nivel'], [['10, 20 │ 30, 40 │ 50, 60 │ 70, 80', '20, 40, 60, 80 (clave mayor de cada bloque)', '40, 80 (clave mayor de cada bloque del índice)']])}
      ${lab(1)}`,
    labs: [
      { type: 'classify', title: '¿Denso o disperso?', buckets: ['Índice denso', 'Índice disperso'], items: [
        { t: 'Tiene tantas entradas como registros el archivo de datos.', b: 0 },
        { t: 'Guarda la clave mayor de cada bloque.', b: 1 },
        { t: 'Se lo llama indexado perfecto.', b: 0 },
        { t: 'Exige que el archivo de datos esté ordenado por la clave.', b: 1, why: 'Si no, la clave mayor del bloque no dice nada sobre las demás.' },
        { t: 'Sirve para un índice secundario sobre un campo cualquiera.', b: 0, why: 'El archivo no está ordenado por ese campo: hace falta una entrada por registro.' },
        { t: 'Se usa cuando el índice denso no cabría en memoria.', b: 1 },
      ] },
      { type: 'calc', title: 'Cuántos niveles de índice hacen falta', intro: 'Cada bloque del índice guarda f entradas (clave + puntero). El primer nivel es disperso: una entrada por bloque de datos.',
        fields: [{ id: 'bl', label: 'Bloques del archivo de datos', value: 18519 }, { id: 'f', label: 'Entradas del índice por bloque', value: 200 }],
        run: ({ bl, f }) => {
          if (!(bl >= 1 && f >= 2)) return '<p>Ingresá valores válidos.</p>';
          const niveles = []; let n = bl;
          while (n > 1) { n = Math.ceil(n / f); niveles.push(n); }
          if (!niveles.length) niveles.push(1);
          return `<p>${niveles.map((x, i) => `Nivel ${i + 1}: ${x.toLocaleString('es-AR')} ${x === 1 ? 'bloque' : 'bloques'}`).join('. ')}.</p><p>Búsqueda: <strong>${niveles.length} ${niveles.length === 1 ? 'lectura' : 'lecturas'} de índice + 1 de datos = ${niveles.length + 1} accesos</strong>, contra ${Math.ceil(bl / 2).toLocaleString('es-AR')} en promedio sin índice. Si el nivel superior queda en memoria, es un acceso menos.</p>`;
        } },
    ],
    exercises: [
      { title: 'Índice denso y disperso sobre el mismo archivo', level: 2,
        prompt: '<p>Un archivo ordenado por legajo tiene 30.000 registros de 200 bytes en bloques de 4.000 bytes. Cada entrada del índice ocupa 20 bytes. Calcule cuántos bloques ocupa (a) un índice denso y (b) un índice disperso. (c) ¿Cuántos accesos cuesta buscar un legajo con cada uno si se recorre el índice con búsqueda binaria?</p>',
        solution: { explain: `<p>Datos: factor 4000 ÷ 200 = 20 registros por bloque, 30.000 ÷ 20 = 1.500 bloques. Índice: 4000 ÷ 20 = 200 entradas por bloque.</p>
          <ol><li><strong>Denso</strong>: 30.000 entradas ÷ 200 = <strong>150 bloques</strong>.</li><li><strong>Disperso</strong>: 1.500 entradas (una por bloque de datos) ÷ 200 = 7,5 → <strong>8 bloques</strong>.</li>
          <li>Búsqueda binaria en el índice + 1 acceso a datos: denso ⌈log₂ 150⌉ + 1 = 8 + 1 = <strong>9 accesos</strong>; disperso ⌈log₂ 8⌉ + 1 = 3 + 1 = <strong>4 accesos</strong> (y con 8 bloques, el índice entero entra en memoria: 1 solo acceso a disco).</li></ol>` } },
    ],
    quiz: [
      { q: 'Un índice contiene:', o: ['La clave y un puntero al archivo de datos', 'Todos los campos del registro ordenados por la clave', 'Solo los registros que se consultan más seguido', 'La función hash que calcula la dirección de cada registro'], a: 0, e: 'Solo dos campos: clave y puntero. Por eso es chico.' },
      { q: 'Un índice disperso guarda:', o: ['Una entrada por bloque, con la clave mayor de ese bloque', 'Una entrada por registro, con la clave de cada registro', 'Una entrada por cada valor distinto de un campo no clave', 'Una entrada por cubeta, con el puntero al desborde'], a: 0, e: 'Indexado por bloques: tantas entradas como bloques, con la clave mayor (cubrimiento).' },
      { q: '¿Por qué una proliferación de índices secundarios degrada la performance?', o: ['Porque cada alta, baja o modificación debe actualizar todos los índices', 'Porque los índices secundarios no admiten valores repetidos', 'Porque solo puede haber un índice cargado en memoria a la vez', 'Porque obligan a reordenar el archivo de datos'], a: 0, e: 'Aceleran consultas, pero encarecen cada actualización.' },
      { q: 'El indexado perfecto corresponde a:', o: ['Un índice denso', 'Un índice disperso', 'Un índice multinivel', 'Un árbol AVL'], a: 0, e: 'Correspondencia unívoca: una entrada por registro.' },
      { q: 'El índice primario se construye sobre:', o: ['La clave del archivo', 'El campo más consultado aunque se repita', 'Cualquier campo numérico', 'El puntero al bloque de datos'], a: 0, e: 'Sobre la clave, y garantiza la univocidad.' },
    ],
    sources: [{ title: 'Diapositivas de la cátedra, Unidad I', ref: 'Gestión de Datos 2025', points: ['Archivos secuenciales indexados.', 'Índices primarios y secundarios; densos (indexado perfecto) y escasos (indexado por bloques).', 'Indexado por niveles.'] }],
  },
  {
    id: 'arboles-avl',
    module: 'm2',
    title: 'Árboles en los índices: AVL',
    keywords: 'árbol arbol nodo raíz hoja terminal profundidad altura grado orden equilibrado AVL binario de búsqueda balance factor rotación simple doble puntero hijo izquierdo derecho archivo de datos',
    tldr: 'Un <mark>árbol</mark> es una jerarquía de nodos con una raíz y hojas; su <strong>altura</strong> es la cantidad de niveles y su <strong>grado u orden</strong>, el máximo de hijos por nodo: a mayor grado, menor altura. Un <strong>AVL</strong> es un árbol binario de búsqueda (menores a la izquierda, mayores a la derecha) en el que las alturas de los dos subárboles de cada nodo <strong>no difieren en más de 1</strong>; cuando una inserción lo desbalancea, se corrige con <strong>rotaciones</strong>.',
    goals: ['Definir raíz, hoja, altura y grado de un árbol.', 'Construir un AVL a partir de una secuencia de claves.', 'Armar la tabla del índice con punteros a hijos y al archivo de datos.', 'Reconocer los cuatro casos de rotación.'],
    body: `
      <h2>Vocabulario</h2>
      <ul>
        <li><strong>Nodo raíz</strong>: el único sin padre. <strong>Nodo hoja</strong> o terminal: el que no tiene hijos.</li>
        <li><strong>Profundidad o altura</strong>: número máximo de niveles entre la raíz y las hojas. Se busca que sea <strong>equilibrada y mínima</strong>, porque cada nivel es un acceso.</li>
        <li><strong>Grado u orden</strong>: número máximo de hijos por nodo. A mayor grado, menor altura.</li>
      </ul>

      <h2>Árbol AVL</h2>
      ${def('Árbol AVL', 'Árbol binario de búsqueda, con la regla de que las claves menores se ubican a la izquierda del nodo y las mayores a su derecha, en el que no se permite que la diferencia de altura entre los dos subárboles de un nodo sea superior a 1.', 'Diapositivas de la cátedra.')}
      <p>Cada registro del archivo índice tiene cuatro campos:</p>
      ${table(['Clave', 'Puntero hijo izquierdo (PHI)', 'Puntero hijo derecho (PHD)', 'Puntero al archivo de datos (PAD)'], [['La clave', 'Registro del índice con el subárbol menor', 'Registro del índice con el subárbol mayor', 'Dirección del registro en el archivo de datos']])}

      <h2>El ejemplo de la cátedra: 32, 20, 70, 10, 50, 79</h2>
      ${table(['N.º', 'Clave', 'PHI', 'PHD', 'PAD'], [['1', '32', '2', '3', '100'], ['2', '20', '4', '—', '101'], ['3', '70', '5', '6', '102'], ['4', '10', '—', '—', '103'], ['5', '50', '—', '—', '104'], ['6', '79', '—', '—', '105']])}
      <p>32 es la raíz; 20 y 70 sus hijos; 10 cuelga de 20, y 50 y 79 de 70. Ninguna inserción desbalanceó el árbol: no hizo falta rotar. El registro en el índice queda en el orden de llegada; lo que da la estructura son los punteros.</p>

      <h2>Rotaciones</h2>
      <p>El <strong>factor de balance</strong> de un nodo es la altura del subárbol izquierdo menos la del derecho. Si una inserción lo lleva a +2 o −2, se rota:</p>
      ${table(['Caso', 'Cómo se reconoce', 'Corrección'], [
        ['Izquierda-izquierda', 'Factor +2 y la clave entró a la izquierda del hijo izquierdo', 'Rotación simple a la derecha'],
        ['Derecha-derecha', 'Factor −2 y la clave entró a la derecha del hijo derecho', 'Rotación simple a la izquierda'],
        ['Izquierda-derecha', 'Factor +2 y la clave entró a la derecha del hijo izquierdo', 'Rotación doble: izquierda sobre el hijo, derecha sobre el nodo'],
        ['Derecha-izquierda', 'Factor −2 y la clave entró a la izquierda del hijo derecho', 'Rotación doble: derecha sobre el hijo, izquierda sobre el nodo'],
      ])}
      ${lab(0)}
      ${note('Probá con la secuencia 10, 20, 30: sin rotar sería una lista (altura 3); con la rotación queda 20 arriba y altura 2. Ese es el sentido del AVL: que la búsqueda nunca degenere en lineal.', 'tip')}
      ${lab(1)}`,
    labs: [
      { type: 'arbol', tipo: 'avl', title: 'AVL de la cátedra', claves: [32, 20, 70, 10, 50, 79] },
      { type: 'arbol', tipo: 'avl', title: 'AVL con rotaciones', intro: 'Una secuencia que obliga a rotar en los cuatro casos.', claves: [10, 20, 30, 25, 28, 5, 3, 40, 50, 45] },
    ],
    exercises: [
      { title: 'AVL con rotaciones', level: 2,
        prompt: '<p>Construya el AVL insertando 50, 40, 30, 45, 47, 60, 70. Indique cada rotación y dibuje el árbol final.</p>',
        hints: ['Después de 30 hay un caso izquierda-izquierda.', 'Al insertar 47 aparece un caso doble.'],
        solution: { explain: `<ol>
          <li>50, 40, 30: el 50 queda con factor +2 (izquierda-izquierda) → rotación simple a la derecha: raíz 40, hijos 30 y 50.</li>
          <li>45 va a la izquierda de 50. Balanceado.</li>
          <li>47: 50 queda con factor +2 y 47 entró a la derecha de 45 (izquierda-derecha) → rotación doble: 47 sube y queda con hijos 45 y 50.</li>
          <li>60 va a la derecha de 50. Ahora la raíz 40 tiene factor −2 (subárbol derecho de altura 3) y 60 entró a la derecha del hijo derecho 47 → rotación simple a la izquierda: raíz 47, con 40 (hijos 30 y 45) y 50 (hijo 60).</li>
          <li>70: el 50 queda con factor −2 (derecha-derecha) → rotación a la izquierda: 60 con hijos 50 y 70.</li></ol>
          <p>Final: raíz <strong>47</strong>; izquierda 40 (30, 45); derecha 60 (50, 70). Altura 3. Verificalo en el laboratorio cargando la secuencia con «Otra clave».</p>` } },
    ],
    quiz: [
      { q: 'En un AVL, la diferencia de altura entre los subárboles de cada nodo:', o: ['No puede superar 1', 'Tiene que ser exactamente 0', 'No puede superar el orden del árbol', 'Puede ser cualquiera si la raíz está balanceada'], a: 0, e: 'Esa es la regla del AVL; si se viola, se rota.' },
      { q: 'El grado u orden de un árbol es:', o: ['El número máximo de hijos por nodo', 'La cantidad de niveles entre la raíz y las hojas', 'La cantidad de claves del índice', 'El factor de balance de la raíz'], a: 0, e: 'Lo otro es la altura. A mayor grado, menor altura.' },
      { q: 'El registro del índice de un AVL tiene:', o: ['Clave, puntero al hijo izquierdo, puntero al hijo derecho y puntero al archivo de datos', 'Clave y puntero al archivo de datos solamente', 'Hasta m − 1 claves y m punteros a hijos', 'Clave, puntero al padre y factor de balance'], a: 0, e: 'Cuatro campos: CLAVE, PHI, PHD y PAD.' },
      { q: 'Insertar 10, 20, 30 en un AVL vacío produce:', o: ['Una rotación simple a la izquierda: 20 queda como raíz', 'Una rotación doble: 30 queda como raíz', 'Ninguna rotación: queda 10 como raíz y altura 3', 'Una rotación simple a la derecha: 10 queda como raíz'], a: 0, e: 'Caso derecha-derecha en el 10: se rota a la izquierda.' },
      { q: 'Un nodo hoja es:', o: ['Un nodo sin hijos', 'El nodo que no tiene padre', 'Un nodo con un solo hijo', 'El nodo de mayor clave'], a: 0, e: 'Hoja o terminal: sin hijos. El que no tiene padre es la raíz.' },
    ],
    sources: [{ title: 'Diapositivas de la cátedra, Unidad I', ref: 'Gestión de Datos 2025', points: ['Indexado con árboles: profundidad, grado u orden.', 'Índices con árboles AVL y el ejemplo 32, 20, 70, 10, 50, 79.'] }],
  },
  {
    id: 'arboles-b',
    module: 'm2',
    title: 'Árboles B y B+',
    keywords: 'árbol B orden m claves punteros hijos partición split mediana equilibrado hojas enlazadas B+ B* índice SGBD costo accesos altura capacidad heap mejora',
    tldr: 'Un <mark>árbol B de orden m</mark> permite hasta <strong>m − 1 claves y m hijos</strong> por nodo; cada nodo interno (salvo la raíz) tiene entre m/2 y m hijos, y todas las hojas están al mismo nivel. Cuando un nodo se llena, se <strong>parte</strong> y la mediana sube: el árbol crece hacia arriba y nunca se desbalancea. En el <strong>B+</strong> los datos están en las hojas, que se <strong>enlazan</strong> en orden: por eso es el índice estándar de los SGBD.',
    goals: ['Enunciar las reglas de un árbol B de orden m.', 'Insertar claves con partición de nodos.', 'Diferenciar árbol B, B+ y B*.', 'Calcular la capacidad y el costo en accesos de un B+ (TP 0, ejercicio 4.2).'],
    body: `
      <h2>Las reglas del árbol B de orden m</h2>
      ${flow('Si la raíz no es hoja, tiene al menos dos hijos.', 'Cada nodo, salvo la raíz y las hojas, tiene entre ⌈m/2⌉ y m punteros a hijos.', 'Cada hoja tiene entre ⌈(m − 1)/2⌉ y m − 1 claves.', 'Un nodo no hoja tiene una clave menos que punteros.', 'El árbol está <strong>equilibrado</strong>: todas las hojas al mismo nivel.', 'Los nodos hoja están <strong>enlazados</strong> según el orden de las claves (esta es la característica del B+).')}
      <p>El registro del índice es distinto según el esquema:</p>
      ${table(['Esquema', 'Contenido de cada nodo'], [['Indexado perfecto', 'm − 1 claves, m punteros a hijos y m − 1 punteros al archivo de datos (uno por clave).'], ['Indexado por bloques', 'm − 1 claves, m punteros a hijos y 1 puntero al bloque del archivo de datos.']])}

      <h2>Inserción con partición</h2>
      ${flow('Se baja desde la raíz hasta la hoja donde corresponde la clave.', 'Si la hoja tiene lugar (menos de m − 1 claves), la clave entra ordenada y listo.', 'Si se llena (m claves), se parte en dos: las menores a la mediana quedan a la izquierda, las mayores a la derecha, y la <strong>mediana sube</strong> al padre.', 'Si el padre también se llena, se parte igual, y así hasta la raíz.', 'Si se parte la raíz, la mediana forma una raíz nueva: el árbol <strong>crece un nivel hacia arriba</strong>.')}
      ${lab(0)}
      ${note('A diferencia del AVL, el árbol B no necesita rotaciones: como crece por la raíz, todas las hojas están siempre al mismo nivel. Probá el mismo laboratorio con orden 5: la altura baja.', 'tip')}

      <h2>B, B+ y B*</h2>
      ${table(['', 'Árbol B', 'Árbol B+', 'Árbol B*'], [
        ['Datos (punteros al registro)', 'En cualquier nodo', 'Solo en las hojas; los nodos internos guían la búsqueda', 'Como el B'],
        ['Hojas', 'No enlazadas', '<strong>Enlazadas en orden</strong>', 'No enlazadas'],
        ['Llenado mínimo', 'La mitad', 'La mitad', 'Dos tercios: antes de partir, redistribuye con un hermano'],
        ['Rango (BETWEEN)', 'Hay que recorrer el árbol', 'Se baja una vez y se recorre la lista de hojas', 'Hay que recorrer el árbol'],
      ])}

      <h2>Por qué todos los SGBD usan B+</h2>
      <ul>
        <li><strong>Altura mínima</strong>: con orden 100 y altura 3 caben 100³ = 1.000.000 de claves. Cada nivel es un acceso: buscar entre un millón cuesta 3 + 1 accesos.</li>
        <li>Búsqueda puntual, inserción y borrado en O(log n), y <strong>rangos</strong> en O(log n + k) gracias a las hojas enlazadas.</li>
        <li>El nodo tiene el tamaño de una página de disco, así que cada lectura trae cientos de claves.</li>
      </ul>
      ${lab(1)}`,
    labs: [
      { type: 'arbol', tipo: 'b', orden: 3, title: 'Árbol B con partición de nodos', claves: [10, 20, 5, 6, 12, 30, 7, 17, 3, 25, 28, 40] },
      { type: 'calc', title: 'Heap contra B+ (TP 0, ejercicio 4.2)', intro: 'Accesos para encontrar un registro en un heap y en un B+ de orden m y altura h.',
        fields: [{ id: 'n', label: 'Registros', value: 500000 }, { id: 'r', label: 'Bytes por registro', value: 150 }, { id: 'b', label: 'Bytes por bloque', value: 4096 }, { id: 'm', label: 'Orden m del B+', value: 100 }, { id: 'h', label: 'Altura h', value: 3 }],
        run: ({ n, r, b, m, h }) => {
          if (!(n > 0 && r > 0 && b >= r && m > 2 && h >= 1)) return '<p>Ingresá valores válidos.</p>';
          const f = Math.floor(b / r), bl = Math.ceil(n / f), heap = Math.ceil(bl / 2), cap = m ** h, bt = h + 1;
          return `<p>(a) ⌊${b} ÷ ${r}⌋ = ${f} registros por bloque → <strong>${bl.toLocaleString('es-AR')} bloques</strong>.</p><p>(b) Heap: en promedio ${bl.toLocaleString('es-AR')} ÷ 2 = <strong>${heap.toLocaleString('es-AR')} accesos</strong>.</p><p>(c) B+: capacidad ${m}<sup>${h}</sup> = ${cap.toLocaleString('es-AR')} claves ${cap >= n ? '(alcanza)' : '<strong>(no alcanza: hace falta otro nivel)</strong>'}; ${h} niveles + 1 bloque de datos = <strong>${bt} accesos</strong>.</p><p>(d) Mejora: ${heap.toLocaleString('es-AR')} ÷ ${bt} ≈ <strong>${Math.round(heap / bt).toLocaleString('es-AR')} veces más rápido</strong>.</p>`;
        } },
    ],
    exercises: [
      { title: 'Estructura de índice de los SGBD modernos', official: '0.1', level: 1,
        prompt: '<p>¿Qué estructura de índice usan los SGBD modernos y por qué?</p>',
        solution: { explain: '<p>El <strong>árbol B+</strong> (PostgreSQL, MySQL/InnoDB, SQL Server, Oracle y SQLite lo usan como índice por defecto). Porque: (1) es equilibrado, así que el costo de cualquier búsqueda es la altura, que con órdenes de cientos es 3 o 4 aun para millones de filas; (2) inserta y borra en O(log n) sin reorganizar el archivo; (3) sus hojas enlazadas resuelven rangos y ORDER BY recorriendo la lista; (4) el nodo coincide con la página del disco. El hash solo gana en igualdad exacta y por eso es un índice opcional.</p>' } },
      { title: 'Cálculo de accesos: heap contra B+', official: '0.4', level: 2,
        prompt: '<p>Una tabla tiene 500.000 registros de 150 bytes y bloques de 4 KB. (a) ¿Cuántos bloques ocupa como heap? (b) ¿Cuántos accesos promedio cuesta una búsqueda? (c) Con un B+ de orden 100 y altura 3, ¿alcanza la capacidad y cuántos accesos cuesta? (d) ¿Cuánto mejora?</p>',
        solution: { explain: '<ol><li>4096 ÷ 150 = 27,3 → 27 registros por bloque; 500.000 ÷ 27 = 18.518,5 → <strong>18.519 bloques</strong>.</li><li>18.519 ÷ 2 ≈ <strong>9.260 accesos</strong> en promedio.</li><li>100³ = 1.000.000 ≥ 500.000: alcanza. 3 niveles + 1 bloque de datos = <strong>4 accesos</strong> como máximo.</li><li>9.260 ÷ 4 ≈ <strong>2.315 veces</strong> más rápido.</li></ol>' } },
      { title: 'Árbol B de orden 3', level: 2,
        prompt: '<p>Inserte en un árbol B de orden 3 (hasta 2 claves por nodo): 10, 20, 5, 6, 12, 30, 7, 17. Indique cada partición y la altura final.</p>',
        solution: { explain: `<ol><li>10, 20 entran en la raíz.</li><li>5: [5, 10, 20] tiene 3 claves → se parte, sube 10: raíz [10], hojas [5] y [20].</li><li>6 → [5, 6]. 12 → [12, 20].</li><li>30: [12, 20, 30] se parte, sube 20: raíz [10, 20], hojas [5, 6], [12], [30].</li><li>7: [5, 6, 7] se parte, sube 6: la raíz queda [6, 10, 20] y se parte, sube 10. Nueva raíz [10]; nivel 2: [6] y [20]; hojas [5], [7], [12], [30].</li><li>17 → [12, 17].</li></ol><p>Altura final: <strong>3</strong>. Todas las hojas al mismo nivel. Comprobalo en el laboratorio.</p>` } },
    ],
    quiz: [
      { q: 'En un árbol B de orden m, cada nodo tiene como máximo:', o: ['m − 1 claves y m hijos', 'm claves y m + 1 hijos', 'm/2 claves y m hijos', '2 claves y 3 hijos'], a: 0, e: 'Una clave menos que punteros, con m punteros como máximo.' },
      { q: 'Cuando un nodo de un árbol B se llena:', o: ['Se parte en dos y la mediana sube al padre', 'Se rota como en un AVL', 'Se encadena un bloque de desborde', 'Se reorganiza todo el árbol'], a: 0, e: 'Partición y promoción de la mediana; si se parte la raíz, el árbol crece un nivel.' },
      { q: '¿Qué tiene el B+ que lo hace ideal para consultas por rango?', o: ['Las hojas enlazadas en orden', 'Los datos repartidos en todos los nodos', 'Un llenado mínimo de dos tercios', 'Una función hash en cada nodo'], a: 0, e: 'Se baja una vez hasta la primera clave del rango y se sigue la lista de hojas.' },
      { q: 'Un B+ de orden 100 y altura 3 puede indexar hasta:', o: ['1.000.000 de claves', '300 claves', '10.000 claves', '100.000.000 de claves'], a: 0, e: '100³ = 1.000.000.' },
      { q: 'El árbol B se mantiene equilibrado porque:', o: ['Crece hacia arriba, partiendo nodos hasta la raíz', 'Aplica rotaciones después de cada inserción', 'Rechaza las claves que lo desbalancearían', 'Reconstruye el índice completo periódicamente'], a: 0, e: 'Todas las hojas quedan siempre al mismo nivel.' },
      { q: 'El árbol B* se diferencia del B en que:', o: ['Exige nodos llenos al menos en dos tercios y redistribuye antes de partir', 'Tiene las hojas enlazadas', 'Solo guarda datos en las hojas', 'Es binario'], a: 0, e: 'Mayor ocupación: menos nodos y menor altura.' },
    ],
    sources: [{ title: 'Diapositivas de la cátedra, Unidad I', ref: 'Gestión de Datos 2025', points: ['Índices con árboles B de orden m: reglas y estructura del registro.'] },
      { title: 'Sistemas de bases de datos', ref: 'Connolly y Begg, 4.ª ed., apéndice C', points: ['Árboles B+ e índices en los SGBD.'] }],
  },
);
export default L;
