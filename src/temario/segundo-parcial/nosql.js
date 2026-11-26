/* Complemento: bases de datos no relacionales. Diapositivas "Bases de Datos No Relacionales" (2025) y TP 5, parte C. */
import { note, table, lab, sql } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'tipos-nosql',
    module: 'm15',
    title: 'NoSQL: qué es y sus cuatro tipos',
    keywords: 'NoSQL Not Only SQL documentales MongoDB CouchDB JSON BSON clave-valor Redis DynamoDB Riak columnas anchas Cassandra HBase grafos Neo4j ArangoDB esquema flexible schema-less escalabilidad horizontal big data',
    tldr: '<mark>NoSQL</mark> significa “Not Only SQL”: no reemplaza a SQL, lo complementa donde las relacionales no son óptimas (grandes volúmenes, esquemas variables, escritura masiva). Hay cuatro tipos: <strong>documentales</strong> (MongoDB: JSON), <strong>clave-valor</strong> (Redis: cachés, sesiones), <strong>columnas anchas</strong> (Cassandra: big data, series temporales) y <strong>grafos</strong> (Neo4j: relaciones). Escalan <strong>horizontalmente</strong> (más servidores) y el diseño se orienta al uso, no a la normalización.',
    goals: ['Explicar qué significa NoSQL y por qué surge.', 'Distinguir los cuatro tipos con ejemplos y usos.', 'Modelar un documento embebido y compararlo con tablas.'],
    body: `
      <h2>Fundamentos</h2>
      <ul>
        <li><strong>Modelo de datos flexible</strong>: rompe con el esquema rígido de las tablas; se puede agregar un campo sin alterar toda la estructura (schema-less).</li>
        <li><strong>Alta disponibilidad y tolerancia a fallos</strong>: diseñadas para sistemas distribuidos, con replicación automática, balanceo de carga y recuperación ante fallos.</li>
        <li><strong>Grandes volúmenes</strong>: datos masivos, no estructurados o semiestructurados (redes sociales, IoT, recomendaciones, análisis en tiempo real).</li>
        <li><strong>Escalabilidad horizontal</strong>: se agregan servidores para crecer, en vez de un servidor más grande (vertical).</li>
      </ul>
      ${table(['Tipo', 'Ejemplos', 'Modelo', 'Uso común'], [
        ['Documentales', 'MongoDB, CouchDB', 'Documentos JSON/BSON con estructura propia.', 'Aplicaciones web, APIs, perfiles, catálogos, blogs.'],
        ['Clave-valor', 'Redis, DynamoDB, Riak', 'Pares clave: valor, acceso por clave única.', 'Cachés, sesiones, contadores, juegos online.'],
        ['Columnas anchas', 'Cassandra, HBase', 'Familias de columnas por fila; lecturas masivas.', 'Big data, logs, series temporales, IoT.'],
        ['Grafos', 'Neo4j, ArangoDB', 'Nodos y aristas: relaciones nativas.', 'Redes sociales, logística, recomendaciones.'],
      ])}
      ${lab(0)}

      <h2>Otros tipos que vas a escuchar</h2>
      ${table(['Tipo', 'Qué es', 'Ejemplos'], [
        ['En memoria', 'Datos en RAM, con latencia de microsegundos; para cachés y datos temporales.', 'Redis, Memcached'],
        ['Columnar (analítica)', 'Guarda los valores de cada columna juntos en disco: una consulta lee solo las columnas que necesita. Ideal para OLAP.', 'BigQuery, Snowflake, ClickHouse'],
        ['Vectorial', 'Guarda vectores de alta dimensión (embeddings) que representan el significado de textos o imágenes, y busca por similitud. Es la base del RAG (generación aumentada por recuperación) que usan los asistentes de IA para responder con documentos propios.', 'pgvector, Pinecone, Milvus'],
        ['NewSQL', 'Relacionales con ACID que escalan horizontalmente como las NoSQL.', 'CockroachDB, Spanner'],
      ])}
      ${table(['SQL', 'MongoDB', 'DynamoDB', 'Cassandra'], [['Tabla', 'Colección', 'Tabla', 'Tabla'], ['Fila', 'Documento', 'Ítem', 'Fila'], ['Columna', 'Campo', 'Atributo', 'Columna'], ['Clave primaria', '_id (ObjectId)', 'Partition key', 'Primary key']])}
      <p>Y un término de programación que aparece todo el tiempo: un <strong>ORM</strong> (Object-Relational Mapping) traduce objetos del código a filas de tablas y viceversa (Entity Framework, Hibernate, SQLAlchemy).</p>

      <h2>Un documento contra tablas</h2>
      ${sql(`{
  "cliente": "Juan Pérez",
  "email": "juanperez@gmail.com",
  "pedidos": [
    { "producto": "Notebook", "cantidad": 1 },
    { "producto": "Mouse", "cantidad": 2 }
  ]
}`, 'json')}
      <p>En relacional serían tres tablas (CLIENTE, PEDIDO, DETALLE) y joins. En el documento no hace falta definir la tabla ni la relación: todo se lee de una vez. El costo: si el producto “Mouse” cambia de nombre, hay que actualizarlo en cada documento que lo repite. La redundancia que la normalización elimina, acá se acepta a propósito para leer rápido.</p>
      ${sql(`db.clientes.find({ "pedidos.producto": "Mouse" })            // consultas tipo SQL
db.clientes.updateOne({ email: "juanperez@gmail.com" },
                      { $push: { pedidos: { producto: "Teclado", cantidad: 1 } } })
db.access_logs.aggregate([{ $group: { _id: "$socio", checkins: { $sum: 1 } } },
                          { $sort: { checkins: -1 } }, { $limit: 10 }])`, 'mongosh')}`,
    labs: [
      { type: 'classify', title: '¿Qué tipo de NoSQL conviene?', buckets: ['Documental', 'Clave-valor', 'Columnas anchas', 'Grafos'], items: [
        { t: 'Guardar la sesión de cada usuario logueado, con expiración, consultada miles de veces por segundo.', b: 1 },
        { t: 'Rutinas de entrenamiento con distinta cantidad y tipo de ejercicios por socio.', b: 0 },
        { t: '“Amigos de mis amigos que compraron este libro”.', b: 3 },
        { t: 'Lecturas de sensores de 2.000 máquinas cada segundo durante años.', b: 2 },
        { t: 'Catálogo de productos con atributos distintos por categoría.', b: 0 },
        { t: 'Rutas entre depósitos y costo de cada tramo para optimizar la logística.', b: 3 },
      ] },
    ],
    quiz: [
      { q: 'NoSQL significa:', o: ['Not Only SQL: complementa a SQL', 'No SQL: prohíbe el uso de SQL', 'New SQL: la versión nueva del estándar', 'Non-relational Object SQL'], a: 0, e: 'No necesariamente “sin SQL”.' },
      { q: 'Redis es una base:', o: ['Clave-valor', 'Documental', 'De grafos', 'De columnas anchas'], a: 0, e: 'Ideal para cachés y sesiones.' },
      { q: 'La escalabilidad horizontal consiste en:', o: ['Agregar servidores', 'Comprar un servidor más potente', 'Agregar índices', 'Normalizar las tablas'], a: 0, e: 'La vertical es agrandar el servidor.' },
      { q: 'Neo4j conviene cuando:', o: ['Las relaciones entre entidades son lo central y complejas', 'Hay que guardar sesiones', 'Se escriben logs masivos', 'Se necesitan transacciones bancarias'], a: 0, e: 'Modelado nativo de relaciones.' },
      { q: 'En NoSQL el diseño se orienta a:', o: ['El uso (cómo se van a leer los datos), no a la normalización', 'La tercera forma normal', 'El álgebra relacional', 'Las claves foráneas'], a: 0, e: 'Así lo resume la diapositiva.' },
    ],
    sources: [{ title: 'Diapositivas “Bases de Datos No Relacionales”', ref: 'Gestión de Datos 2025', points: ['Fundamentos, tipos, comparación, ejemplos MongoDB y casos de uso.'] }],
  },
  {
    id: 'cap-y-poliglota',
    module: 'm15',
    title: 'ACID contra BASE, CAP y persistencia políglota',
    keywords: 'CAP consistencia disponibilidad tolerancia a particiones BASE eventual consistency consistencia eventual ACID escalabilidad vertical persistencia políglota PostgreSQL MongoDB integración FitChain',
    tldr: 'El <mark>teorema CAP</mark>: un sistema distribuido, ante una partición de red, tiene que elegir entre <strong>consistencia</strong> y <strong>disponibilidad</strong>. Las relacionales priorizan ACID; muchas NoSQL priorizan disponibilidad con <strong>BASE</strong> (consistencia eventual). La <mark>persistencia políglota</mark> usa cada motor para lo que mejor hace: PostgreSQL para lo transaccional, MongoDB para lo semiestructurado y de alta velocidad.',
    goals: ['Enunciar el teorema CAP y BASE.', 'Comparar relacional y NoSQL.', 'Decidir qué datos van a cada motor en una arquitectura políglota.'],
    body: `
      <h2>CAP y BASE</h2>
      ${table(['Letra', 'Propiedad', 'Significado'], [['C', 'Consistencia', 'Todos los nodos ven el mismo dato al mismo tiempo.'], ['A', 'Disponibilidad', 'Toda petición recibe respuesta.'], ['P', 'Tolerancia a particiones', 'El sistema sigue funcionando aunque se corte la red entre nodos.']])}
      <p>Como en un sistema distribuido las particiones ocurren, la elección real es C o A durante la partición. <strong>BASE</strong> (Basically Available, Soft state, Eventual consistency) elige disponibilidad: las réplicas pueden diferir un tiempo y terminan coincidiendo.</p>
      ${table(['', 'Relacional', 'NoSQL'], [['Modelo', 'Fijo, tablas normalizadas.', 'Flexible, orientado al uso.'], ['Garantías', 'ACID.', 'BASE, consistencia eventual (hoy muchas ofrecen transacciones).'], ['Escala', 'Vertical (principalmente).', 'Horizontal.'], ['Casos', 'Bancos, ERP, facturación.', 'Redes sociales, catálogos, logs, IoT.']])}

      <h2>OLTP contra OLAP</h2>
      ${table(['', 'OLTP (transaccional)', 'OLAP (analítico)'], [['Consultas', 'Cortas y simples, de lectura y escritura.', 'Complejas y largas, de lectura.'], ['Datos', 'En tiempo real.', 'Históricos, cargados por lotes.'], ['Almacenamiento', 'Orientado a filas.', 'Orientado a columnas.'], ['Objetivo', 'Baja latencia y alta concurrencia.', 'Recorrer volúmenes masivos rápido.'], ['Ejemplo', 'Un pago, el saldo de una cuenta.', 'El tablero de ventas anuales.']])}
      <p>Las transacciones no siempre hacen falta: logs de eventos (se tolera perder alguno), cachés y métricas analíticas viven bien con consistencia eventual. Y hoy MongoDB (desde la 4.0), DynamoDB y CockroachDB ofrecen transacciones ACID, parciales o completas.</p>

      <h2>Persistencia políglota: el caso FitChain (TP 5)</h2>
      ${table(['Dato', 'Motor', 'Por qué'], [['Socios, membresías, facturas, pagos', 'PostgreSQL', 'Integridad referencial y transacciones ACID: es dinero.'], ['Rutinas de entrenamiento', 'MongoDB', 'Estructura variable por socio.'], ['Logs de acceso (check-in)', 'MongoDB', 'Miles de escrituras por día, sin relaciones complejas.'], ['Mediciones corporales e IoT de equipos', 'MongoDB (series temporales)', 'Campos variables y alto volumen.']])}
      ${note('La dificultad de lo políglota es la <strong>consistencia entre motores</strong>: no hay una transacción que abarque los dos. Se diseña cada flujo con un motor “dueño” de la verdad, se escribe primero en él, y si el segundo falla se reintenta o se compensa (por ejemplo, una cola de pendientes). Es lo que pide la parte C.4 del TP 5.', 'tip')}
      ${lab(0)}`,
    labs: [
      { type: 'classify', title: '¿PostgreSQL o MongoDB?', buckets: ['PostgreSQL', 'MongoDB'], items: [
        { t: 'Pagos de cuotas con descuentos y control de morosidad.', b: 0 },
        { t: 'Encuestas de clases con preguntas distintas cada mes.', b: 1 },
        { t: 'Inscripción a una clase con cupo máximo y lista de espera.', b: 0, why: 'Hay que evitar sobrecupo con transacciones concurrentes.' },
        { t: 'Vibración y temperatura de cada cinta cada 10 segundos.', b: 1 },
        { t: 'Liquidación de sueldos de los empleados.', b: 0 },
      ] },
    ],
    quiz: [
      { q: 'Según CAP, durante una partición de red un sistema distribuido debe elegir entre:', o: ['Consistencia y disponibilidad', 'Atomicidad y durabilidad', 'Escalabilidad vertical y horizontal', 'Normalización y rendimiento'], a: 0, e: 'La tolerancia a particiones no es opcional en sistemas distribuidos.' },
      { q: 'La consistencia eventual significa que:', o: ['Las réplicas pueden diferir un tiempo y terminan coincidiendo', 'Los datos nunca son consistentes', 'Solo el nodo principal tiene datos', 'Cada transacción es serializable'], a: 0, e: 'Es la E de BASE.' },
      { q: 'En una arquitectura políglota, la facturación conviene en:', o: ['Una base relacional con ACID', 'Una base clave-valor', 'Una base de grafos', 'Un archivo de log'], a: 0, e: 'Integridad y transacciones.' },
    ],
    sources: [{ title: 'Diapositivas NoSQL', ref: 'Gestión de Datos 2025', points: ['Modelo CAP, comparación con relacionales, consideraciones finales.'] }, { title: 'TP 5', ref: 'Gestión de Datos 2026', points: ['Persistencia políglota PostgreSQL y MongoDB.'] }],
  },
);
export default L;
