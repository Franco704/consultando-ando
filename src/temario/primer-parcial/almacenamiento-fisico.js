/* Unidad II: medios físicos de almacenamiento. Diapositivas "Unidad II - Parte II - DB Storage" (2025) y TP 0, ejercicios 1.5 y 1.6. */
import { note, table, lab } from '../redaccion.js';

const L = [];
L.push(
  {
    id: 'jerarquia-y-raid',
    module: 'm4',
    title: 'Jerarquía de memoria y RAID',
    keywords: 'jerarquía de almacenamiento registros CPU caché RAM SSD HDD disco latencia volátil RAID redundant array of independent disks striping mirroring espejo paridad distribuida RAID 0 RAID 1 RAID 5 RAID 10 0+1 tolerancia a fallos rendimiento capacidad',
    tldr: 'Cuanto más cerca del procesador, más rápido, más caro y más chico: <strong>registros → caché → RAM → SSD → HDD</strong>. Por eso el SGBD trae bloques a un buffer en RAM. <mark>RAID</mark> combina varios discos en una unidad lógica: <strong>RAID 0</strong> reparte (máxima velocidad, sin tolerancia), <strong>RAID 1</strong> espeja (tolera fallas, la mitad de capacidad), <strong>RAID 5</strong> reparte con paridad distribuida (el mejor precio por megabyte) y <strong>RAID 10</strong> combina espejo y reparto.',
    goals: ['Ordenar la jerarquía de almacenamiento y explicar su impacto en las bases de datos.', 'Explicar qué es RAID y cómo protege los datos.', 'Comparar RAID 0, 1, 5 y 10 en capacidad, tolerancia y rendimiento.', 'Calcular la capacidad útil de un arreglo.'],
    body: `
      <h2>La jerarquía de almacenamiento</h2>
      ${table(['Nivel', 'Tiempo de acceso aproximado', 'Volátil', 'Rol en una base de datos'], [
        ['Registros de la CPU', 'menos de 1 ns', 'Sí', 'Los valores que se están comparando.'],
        ['Caché (L1 a L3)', '1 a 40 ns', 'Sí', 'Lo que la CPU usó recién.'],
        ['RAM', '≈ 100 ns', 'Sí', '<strong>Buffer pool</strong>: las páginas de la base que están en uso.'],
        ['SSD', '≈ 100 µs (mil veces la RAM)', 'No', 'Datos y, sobre todo, el log de transacciones.'],
        ['HDD', '≈ 10 ms (cien mil veces la RAM)', 'No', 'Datos voluminosos, respaldos.'],
      ])}
      <p>El impacto: una consulta que encuentra sus páginas en el buffer es miles de veces más rápida que una que va al disco. Por eso importan los índices (leen menos bloques), el factor de bloqueo (más registros por lectura) y el tamaño del buffer. Y como la RAM es volátil, todo cambio confirmado tiene que llegar al disco: de eso se ocupa el log (Unidad IX).</p>

      <h2>RAID</h2>
      <p><strong>Redundant Array of Independent Disks</strong>: matriz redundante de discos independientes. Combina dos o más discos en una única unidad lógica en la que los datos se guardan de forma redundante.</p>
      <ul>
        <li>Los datos se parten en fragmentos y se escriben en varios discos <strong>simultáneamente</strong>.</li>
        <li>Protege contra la falla de un disco y mantiene el servidor funcionando hasta que se reemplace (24 × 7 × 365).</li>
        <li>Varios discos trabajando en paralelo <strong>aumentan el rendimiento</strong>.</li>
      </ul>
      ${table(['Nivel', 'Cómo funciona', 'Capacidad útil con n discos', 'Tolera', 'Rendimiento'], [
        ['<strong>RAID 0</strong> (striping)', 'Fracciona los datos en segmentos y los distribuye entre los discos.', 'n (100 %)', 'Ninguna falla: si se rompe un disco, se pierde todo.', 'La más alta transferencia en lectura y escritura.'],
        ['<strong>RAID 1</strong> (mirroring)', 'Cada dato se copia en un disco espejo en todo momento.', 'n ÷ 2 (50 %)', 'La falla de un disco de cada par.', 'Lectura rápida (dos copias); escritura como un disco.'],
        ['<strong>RAID 5</strong>', 'Acceso independiente con <strong>paridad distribuida</strong>: la paridad de cada franja va en un disco distinto.', 'n − 1 (con 5 discos, 80 %)', 'La falla de un disco (se reconstruye con la paridad).', 'Buena lectura; la escritura paga el cálculo de paridad.'],
        ['<strong>RAID 10</strong> (0+1, 1+0)', 'Pares en espejo (RAID 1) y reparto entre los pares (RAID 0).', 'n ÷ 2 (50 %)', 'Un disco por par.', 'Velocidad y tolerancia a la vez: el preferido para bases de datos con muchas escrituras.'],
      ])}
      ${lab(0)}
      ${note('“¿Qué RAID para una base de datos?” es pregunta frecuente. RAID 0 nunca solo: no tolera fallas. RAID 5 es el más económico por megabyte y va bien para lecturas. RAID 10 es el recomendado para bases transaccionales con muchas escrituras, como el log, porque no calcula paridad.', 'exam')}`,
    labs: [
      { type: 'calc', title: 'Capacidad y tolerancia de un arreglo RAID',
        fields: [{ id: 'nivel', label: 'Nivel', options: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 10'], value: 'RAID 5' }, { id: 'n', label: 'Cantidad de discos', value: 5 }, { id: 't', label: 'Capacidad de cada disco (TB)', value: 4 }],
        run: ({ nivel, n, t }) => {
          const min = { 'RAID 0': 2, 'RAID 1': 2, 'RAID 5': 3, 'RAID 10': 4 }[nivel];
          if (!(n >= min) || !(t > 0)) return `<p>${nivel} necesita al menos ${min} discos.</p>`;
          if ((nivel === 'RAID 10' || nivel === 'RAID 1') && n % 2) return `<p>${nivel} usa pares de discos: ingresá una cantidad par.</p>`;
          const util = { 'RAID 0': n, 'RAID 1': n / 2, 'RAID 5': n - 1, 'RAID 10': n / 2 }[nivel] * t;
          const tol = { 'RAID 0': 'ninguna falla', 'RAID 1': 'un disco de cada par', 'RAID 5': 'un disco cualquiera', 'RAID 10': `hasta ${n / 2} discos si son de pares distintos` }[nivel];
          return `<p>Capacidad bruta ${n * t} TB; útil <strong>${util.toLocaleString('es-AR')} TB (${Math.round((util / (n * t)) * 100)} %)</strong>.</p><p>Tolera: <strong>${tol}</strong>.</p>`;
        } },
    ],
    exercises: [
      { title: 'Jerarquía de almacenamiento y comparación de RAID', official: '0.1', level: 1,
        prompt: '<p>(5) Explique la jerarquía de almacenamiento (registros CPU, RAM, SSD, HDD) y su impacto en BD. (6) ¿Qué es RAID? Compare los niveles 0, 1, 5 y 10 en una tabla.</p>',
        solution: { explain: '<p>(5) De arriba hacia abajo crece la capacidad y bajan la velocidad y el costo por byte; los niveles superiores son volátiles. El SGBD mantiene en RAM un buffer con las páginas en uso y trata de minimizar las lecturas a disco (índices, factor de bloqueo); los cambios confirmados se fuerzan al disco vía el log para no perderse. (6) RAID combina varios discos en una unidad lógica con redundancia; ver la tabla de la lección: RAID 0 sin tolerancia y máxima velocidad, RAID 1 espejo con 50 % de capacidad, RAID 5 paridad distribuida con n − 1 discos útiles, RAID 10 espejo más reparto.</p>' } },
    ],
    quiz: [
      { q: '¿Qué nivel de RAID no ofrece tolerancia a fallos?', o: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 10'], a: 0, e: 'Solo reparte (striping): si falla un disco, se pierden los datos.' },
      { q: 'Con 5 discos de 2 TB en RAID 5, la capacidad útil es:', o: ['8 TB', '10 TB', '5 TB', '4 TB'], a: 0, e: 'n − 1 discos útiles: 4 × 2 TB. Es el 80 % que menciona la cátedra.' },
      { q: 'RAID 1 consiste en:', o: ['Copiar cada dato en un disco espejo', 'Repartir los datos entre los discos sin redundancia', 'Distribuir la paridad entre todos los discos', 'Guardar los datos en una red separada'], a: 0, e: 'Mirroring.' },
      { q: '¿Qué nivel recomienda la cátedra como la mejor relación precio, rendimiento y disponibilidad?', o: ['RAID 5', 'RAID 0', 'RAID 1', 'RAID 10'], a: 0, e: '“La solución más económica por megabyte”.' },
      { q: 'El buffer pool de un SGBD vive en:', o: ['La memoria RAM', 'El disco SSD', 'La caché de la CPU', 'El arreglo RAID'], a: 0, e: 'Las páginas en uso se mantienen en memoria principal.' },
    ],
    sources: [{ title: 'Diapositivas Unidad II, parte II: DB Storage', ref: 'Gestión de Datos 2025', points: ['RAID: qué es, cómo trabaja, usos y niveles 0, 1, 10 y 5; ventajas.'] }],
  },
  {
    id: 'san-nas-nube',
    module: 'm4',
    title: 'SAN, NAS y almacenamiento en la nube',
    keywords: 'SAN storage area network red de almacenamiento fibra NAS network attached storage TCP/IP FTP cloud storage nube almacenamiento virtualizado data warehouse backup',
    tldr: 'Una <mark>SAN</mark> es una subred de alta velocidad, separada de la red principal, que conecta servidores con almacenamiento masivo, normalmente sobre <strong>fibra</strong>: los servidores ven discos. Una <mark>NAS</mark> es un equipo que comparte su almacenamiento por la red común (TCP/IP): los clientes ven archivos. El <strong>almacenamiento en la nube</strong> aloja los datos en espacios virtualizados que provee un tercero.',
    goals: ['Explicar qué es una SAN y por qué surge.', 'Diferenciar SAN de NAS.', 'Describir el almacenamiento en la nube y cuándo conviene.'],
    body: `
      <h2>SAN: Storage Area Network</h2>
      <ul>
        <li>Red de alta velocidad que conecta servidores con dispositivos de almacenamiento masivo.</li>
        <li>Es una <strong>subred separada</strong> de la red principal, especializada en almacenamiento, construida sobre una interfaz de <strong>fibra</strong>.</li>
        <li>Admite mayor ancho de banda y mayores distancias, con conectividad sencilla y alta fiabilidad.</li>
        <li>Surge por la necesidad de capacidad para data warehouse, data mining, internet y multimedia, y para respaldar más datos en menos tiempo.</li>
      </ul>
      <h2>NAS: Network Attached Storage</h2>
      <p>Tecnología dedicada a compartir la capacidad de almacenamiento de un servidor con computadoras o servidores clientes <strong>a través de la red común</strong> (normalmente TCP/IP), con un sistema operativo optimizado y protocolos como FTP o TFTP (y hoy NFS o SMB).</p>
      ${table(['', 'SAN', 'NAS'], [
        ['Red', 'Propia, separada (fibra).', 'La red de datos común (TCP/IP).'],
        ['Qué ve el servidor', 'Bloques: discos, como si fueran locales.', 'Archivos compartidos.'],
        ['Rendimiento', 'Muy alto; ideal para un SGBD.', 'Menor; ideal para compartir archivos.'],
        ['Costo', 'Alto.', 'Bajo.'],
      ])}
      <h2>Almacenamiento en la nube</h2>
      <p>Modelo de almacenamiento basado en redes, ideado en los años 60, donde los datos se alojan en espacios virtualizados, por lo general aportados por terceros (Amazon S3, Google Cloud Storage, Azure). Se paga por uso, escala sin comprar hardware y la replicación la hace el proveedor; a cambio, hay dependencia del proveedor y de la conexión, y hay que cuidar la privacidad de los datos personales (en Argentina, la Ley 25.326).</p>
      ${lab(0)}`,
    labs: [
      { type: 'classify', title: '¿SAN, NAS o nube?', buckets: ['SAN', 'NAS', 'Nube'], items: [
        { t: 'Los servidores del SGBD de un banco acceden a un arreglo de discos por fibra, como si fueran locales.', b: 0 },
        { t: 'Una oficina comparte las carpetas de proyectos desde un equipo conectado al switch común.', b: 1 },
        { t: 'Los respaldos diarios se suben a un servicio de un tercero que cobra por gigabyte.', b: 2 },
        { t: 'El servidor ve archivos, no bloques.', b: 1 },
        { t: 'Subred separada de la red principal, especializada en almacenamiento.', b: 0 },
      ] },
    ],
    quiz: [
      { q: 'Una SAN se caracteriza por:', o: ['Ser una subred separada, especializada en almacenamiento, normalmente sobre fibra', 'Compartir archivos por la red común TCP/IP con protocolos como FTP', 'Alojar los datos en espacios virtualizados de un tercero', 'Combinar discos en una unidad lógica con paridad'], a: 0, e: 'La segunda es NAS, la tercera nube y la cuarta RAID.' },
      { q: 'En una NAS, los clientes acceden a:', o: ['Archivos compartidos a través de la red común', 'Bloques de disco por una red de fibra dedicada', 'Discos locales espejados', 'Cintas magnéticas'], a: 0, e: 'NAS comparte almacenamiento a nivel de archivos.' },
      { q: '¿Qué necesidad dio origen a las SAN?', o: ['Capacidad para data warehouse, data mining y multimedia, y respaldos más rápidos', 'Reemplazar el modelo relacional', 'Evitar el uso de RAID', 'Permitir el acceso sin contraseña'], a: 0, e: 'Así lo plantean las diapositivas.' },
    ],
    sources: [{ title: 'Diapositivas Unidad II, parte II', ref: 'Gestión de Datos 2025', points: ['SAN, NAS y cloud storage.'] }],
  },
);
export default L;
