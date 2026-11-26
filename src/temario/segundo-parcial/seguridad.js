/* Unidad VIII: seguridad en bases de datos. Diapositivas "Unidad VIII" (2024) y TP 4, parte 1. */
import { note, def, table, lab, sql, fig } from '../redaccion.js';
import { er } from '../../diagramas/er.js';

// Grafo de concesiones: quién le dio qué a quién, y qué arrastra un REVOKE … CASCADE
const grafo = er.svg(620, 210, `
  ${er.ent(80, 100, 'dueño (DBA)', { s: 1, w: 120 })}
  ${er.ent(300, 50, 'jefe_compras', { s: 1, w: 120 })}${er.ln([[140, 92], [240, 58]], { s: 1 })}${er.card(190, 60, 'WITH GRANT OPTION', { s: 1 })}
  ${er.ent(530, 50, 'asistente', { s: 2, w: 110 })}${er.ln([[360, 50], [475, 50]], { s: 2 })}${er.card(418, 42, 'SELECT', { s: 2 })}
  ${er.ent(300, 160, 'analista', { s: 3, w: 110 })}${er.ln([[140, 110], [245, 158]], { s: 3 })}${er.card(190, 150, 'SELECT', { s: 3 })}
  <g data-s="4"><line x1="250" y1="25" x2="590" y2="75" class="er-l" style="stroke:var(--error);stroke-width:3"/><line x1="250" y1="75" x2="590" y2="25" class="er-l" style="stroke:var(--error);stroke-width:3"/><text x="420" y="105" class="er-t er-card" style="fill:var(--error)">REVOKE … FROM jefe_compras CASCADE</text></g>`,
  'Grafo de concesiones: el dueño da SELECT con GRANT OPTION al jefe de compras, que se lo pasa al asistente; el analista lo recibe directo del dueño');

const L = [];
L.push(
  {
    id: 'amenazas-y-contramedidas',
    module: 'm13',
    title: 'Amenazas, contramedidas y control de acceso',
    keywords: 'seguridad amenaza robo fraude confidencialidad privacidad integridad disponibilidad CIA tríada contramedidas autorización autenticación controles de acceso vistas copias de seguridad recuperación registro cifrado simétrico asimétrico RAID DAC discrecional MAC obligatorio RBAC roles mínimo privilegio reposo tránsito TLS AES',
    tldr: 'La <mark>seguridad</mark> son los mecanismos que protegen la base de <strong>amenazas</strong>, intencionales o accidentales: robo y fraude, pérdida de <strong>confidencialidad</strong>, de <strong>privacidad</strong>, de <strong>integridad</strong> y de <strong>disponibilidad</strong>. Las contramedidas: <strong>autorización</strong> (con autenticación), <strong>controles de acceso</strong> (DAC con GRANT/REVOKE, MAC por niveles), <strong>vistas</strong>, <strong>copias de seguridad</strong>, <strong>integridad</strong>, <strong>cifrado</strong> y <strong>RAID</strong>.',
    goals: ['Enumerar las amenazas y dar un ejemplo de cada una.', 'Relacionar cada contramedida con las amenazas que mitiga.', 'Distinguir autenticación de autorización, y DAC, MAC y RBAC.', 'Explicar cifrado simétrico y asimétrico, en reposo y en tránsito.'],
    body: `
      <h2>Amenazas</h2>
      ${def('Amenaza', 'Cualquier situación o suceso, intencionado o accidental, que puede afectar adversamente a un sistema y, consecuentemente, a la organización.', 'Diapositivas de la cátedra.')}
      ${table(['Amenaza', 'Qué implica', 'Ejemplo'], [
        ['Robo y fraude', 'Abarca a toda la organización, no solo a la base. No necesariamente altera datos.', 'Un empleado copia la cartera de clientes.'],
        ['Pérdida de confidencialidad', 'Se violó el secreto de datos críticos para la organización.', 'Se filtran los costos y márgenes.'],
        ['Pérdida de privacidad', 'No se protegieron los datos de personas: expone a acciones legales (Ley 25.326).', 'Se publican historias clínicas.'],
        ['Pérdida de integridad', 'Datos inválidos o corrompidos.', 'Un error de un programa pone stock negativo.'],
        ['Pérdida de disponibilidad', 'Los datos o el sistema dejan de estar accesibles.', 'Ransomware, falla de disco sin RAID.'],
      ])}
      <p>La tríada <strong>CIA</strong> resume tres dimensiones: Confidencialidad, Integridad y Disponibilidad (Availability).</p>

      <h2>Contramedidas</h2>
      ${table(['Contramedida', 'Qué hace'], [
        ['Autorización', 'Concesión de un derecho o privilegio que permite acceder legítimamente a un sistema u objeto. Requiere <strong>autenticación</strong>: determinar si el usuario es quien dice ser.'],
        ['Controles de acceso', 'Concesión y revocación de privilegios; solo a quien realmente los necesita.'],
        ['Vistas', 'Ocultan partes de la base sin que el usuario sepa que existen otras columnas o filas.'],
        ['Copias de seguridad y recuperación', 'Copia de la base y del archivo de registro (log) en un medio fuera de línea; el registro guarda todos los cambios para recuperar tras una falla.'],
        ['Integridad', 'Las restricciones impiden que los datos sean inválidos.'],
        ['Cifrado', 'Codifica los datos con un algoritmo y una clave para que no los lea quien no tiene la clave de descifrado.'],
        ['RAID', 'Tolerancia a fallas de disco: disponibilidad.'],
      ])}
      ${lab(0)}

      <h2>Autenticación y autorización</h2>
      <p><strong>Autenticación</strong>: ¿quién sos? (usuario y contraseña, certificado, segundo factor). <strong>Autorización</strong>: ¿qué podés hacer? (privilegios). Primero se autentica, después se autoriza.</p>

      <h2>DAC, MAC y roles</h2>
      ${table(['Modelo', 'Cómo funciona', 'En la práctica'], [
        ['<strong>DAC</strong> (discrecional)', 'El dueño de un objeto concede privilegios a su criterio, y quien los recibe puede pasarlos si tiene GRANT OPTION. Debilidad: un usuario puede ser engañado para revelar datos.', 'SQL: GRANT y REVOKE.'],
        ['<strong>MAC</strong> (obligatorio)', 'Políticas del sistema que los usuarios no pueden cambiar: cada objeto tiene una clase de seguridad y cada usuario un nivel de autorización, con reglas de lectura y escritura.', 'Ámbitos militares y gubernamentales.'],
        ['<strong>RBAC</strong> (por roles)', 'Los privilegios se dan a roles (vendedor, auditor) y los usuarios reciben roles.', 'CREATE ROLE, GRANT rol TO usuario.'],
      ])}
      ${note('<strong>Principio de mínimo privilegio</strong>: cada usuario y cada aplicación tienen solo los permisos imprescindibles. Si una cuenta se compromete, el daño queda acotado. La aplicación web nunca debería conectarse como dueña de las tablas.', 'exam')}

      <h2>Cifrado</h2>
      ${table(['', 'Simétrico', 'Asimétrico'], [['Claves', 'La misma para cifrar y descifrar.', 'Una pública para cifrar y una privada para descifrar.'], ['Ejemplo', 'AES-256.', 'RSA, curvas elípticas.'], ['Uso', 'Datos en reposo: columnas sensibles, archivos.', 'Intercambio de claves y <strong>firma digital</strong>.']])}
      <p><strong>En reposo</strong>: cifrar lo guardado (disco, columnas como salario o DNI, respaldos). <strong>En tránsito</strong>: cifrar la conexión entre la aplicación y el SGBD (TLS 1.2 o superior). Las contraseñas no se cifran: se guardan con un <strong>hash lento con sal</strong> (bcrypt, scrypt, Argon2), nunca MD5 ni SHA-1.</p>`,
    labs: [
      { type: 'classify', title: '¿Qué amenaza es?', buckets: ['Confidencialidad', 'Privacidad', 'Integridad', 'Disponibilidad', 'Robo y fraude'], items: [
        { t: 'Un competidor obtiene la lista de precios de costo.', b: 0 },
        { t: 'Se publican los diagnósticos médicos de los socios del gimnasio.', b: 1 },
        { t: 'Un UPDATE sin WHERE deja todos los precios en cero.', b: 2 },
        { t: 'El servidor queda caído un día por un disco roto sin redundancia.', b: 3 },
        { t: 'Un cajero registra devoluciones falsas y se queda con el dinero.', b: 4 },
      ] },
    ],
    exercises: [
      { title: 'Dimensiones de la seguridad', official: '4.1', level: 1,
        prompt: '<p>Describa la tríada CIA con un ejemplo de amenaza para cada una. ¿Qué es DAC y cómo funciona en SQL? Diferencie autenticación de autorización. ¿Qué es el mínimo privilegio? ¿Qué es el cifrado en reposo y en tránsito? ¿Por qué es esencial la auditoría?</p>',
        solution: { explain: '<p><strong>Confidencialidad</strong>: solo acceden los autorizados (amenaza: robo de credenciales). <strong>Integridad</strong>: los datos son correctos y no se alteran sin autorización (amenaza: inyección SQL que modifica saldos). <strong>Disponibilidad</strong>: los datos están accesibles cuando se necesitan (amenaza: denegación de servicio o falla de disco). <strong>DAC</strong>: el dueño concede privilegios a su criterio con GRANT (y WITH GRANT OPTION) y los quita con REVOKE. <strong>Autenticación</strong> verifica la identidad; <strong>autorización</strong> decide qué puede hacer. <strong>Mínimo privilegio</strong>: solo los permisos imprescindibles, para acotar el daño de un error o de una cuenta comprometida. <strong>Reposo</strong>: datos guardados cifrados (AES); <strong>tránsito</strong>: conexión cifrada (TLS). <strong>Auditoría</strong>: registra quién hizo qué y cuándo; permite detectar abusos, reconstruir incidentes, disuadir y cumplir obligaciones legales.</p>' } },
    ],
    quiz: [
      { q: 'La autenticación consiste en:', o: ['Determinar si un usuario es quien pretende ser', 'Conceder privilegios sobre objetos', 'Cifrar los datos en tránsito', 'Registrar las operaciones de cada usuario'], a: 0, e: 'La autorización es la concesión de derechos.' },
      { q: 'En el control de acceso obligatorio (MAC):', o: ['Las políticas del sistema no pueden ser modificadas por usuarios individuales', 'El dueño concede privilegios a su criterio', 'Los usuarios reciben roles', 'Cada usuario cifra sus datos'], a: 0, e: 'Clases de seguridad y niveles de autorización.' },
      { q: 'El cifrado asimétrico se usa típicamente para:', o: ['Firma digital e intercambio de claves', 'Cifrar grandes volúmenes en disco', 'Guardar contraseñas', 'Comprimir los respaldos'], a: 0, e: 'Es más lento; para volumen se usa simétrico.' },
      { q: '¿Cómo se deben guardar las contraseñas de los usuarios?', o: ['Con un hash lento y con sal, como bcrypt', 'Cifradas con AES y la clave en la misma tabla', 'Con MD5', 'En texto plano en una columna protegida por GRANT'], a: 0, e: 'Un hash no se puede revertir; MD5 es demasiado rápido.' },
      { q: '¿Qué contramedida protege principalmente la disponibilidad ante la falla de un disco?', o: ['RAID', 'Vistas', 'GRANT', 'Cifrado'], a: 0, e: 'Junto con las copias de seguridad.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VIII', ref: 'Gestión de Datos 2024', points: ['Amenazas, contramedidas, autorización, DAC, MAC, vistas, copias, cifrado.'] }],
  },
  {
    id: 'grant-revoke',
    module: 'm13',
    title: 'Privilegios en SQL: GRANT y REVOKE',
    keywords: 'GRANT REVOKE privilegios SELECT INSERT UPDATE DELETE ALL PRIVILEGES ON TO PUBLIC WITH GRANT OPTION GRANT OPTION FOR RESTRICT CASCADE objeto abandonado rol CREATE ROLE CREATE USER columnas matriz de roles',
    tldr: '<code>GRANT privilegios ON objeto TO usuarios [WITH GRANT OPTION]</code> concede; <code>REVOKE [GRANT OPTION FOR] privilegios ON objeto FROM usuarios [RESTRICT | CASCADE]</code> revoca. <strong>PUBLIC</strong> son todos los usuarios, presentes y futuros. <strong>WITH GRANT OPTION</strong> permite pasar el privilegio a otros; por eso el REVOKE con <strong>CASCADE</strong> se lo quita también a quienes lo recibieron de él, y con <strong>RESTRICT</strong> se rechaza si dejaría privilegios abandonados.',
    goals: ['Escribir GRANT y REVOKE con sus opciones.', 'Predecir el efecto en cascada de un REVOKE.', 'Diseñar una matriz de roles y permisos con mínimo privilegio.'],
    body: `
      <h2>GRANT</h2>
      ${sql(`GRANT lista_de_privilegios ON objeto TO lista_de_usuarios [WITH GRANT OPTION];

GRANT SELECT ON factura_venta TO analista_ventas;
GRANT SELECT, UPDATE (nombre, apellido, salario) ON empleado TO gerente_rrhh;   -- por columnas
GRANT SELECT ON articulo TO jefe_compras WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON cliente TO admin_bd;
GRANT SELECT ON catalogo_publico TO PUBLIC;`)}
      <ul><li><strong>Privilegios</strong>: SELECT, INSERT, UPDATE, DELETE (y REFERENCES, USAGE…); ALL PRIVILEGES da todos.</li><li><strong>Objeto</strong>: tabla, vista, dominio.</li><li><strong>PUBLIC</strong>: todos los usuarios, presentes y futuros.</li><li><strong>WITH GRANT OPTION</strong>: el receptor puede transmitir el privilegio.</li></ul>

      <h2>REVOKE</h2>
      ${sql(`REVOKE [GRANT OPTION FOR] lista_de_privilegios ON objeto FROM lista_de_usuarios [RESTRICT | CASCADE];

REVOKE ALL PRIVILEGES ON empleado FROM usuario_temporal;
REVOKE GRANT OPTION FOR SELECT ON articulo FROM jefe_compras;   -- conserva el SELECT, pierde el poder de darlo
REVOKE SELECT ON articulo FROM jefe_compras CASCADE;`)}
      <p><strong>RESTRICT</strong>: no permite la revocación si quedaría un objeto o privilegio abandonado. <strong>CASCADE</strong>: revoca también todo lo que dependía de ese privilegio.</p>
      ${lab(0)}

      <h2>Roles</h2>
      ${sql(`CREATE ROLE vendedor;
GRANT SELECT, INSERT, UPDATE ON factura_venta TO vendedor;
GRANT SELECT ON articulo TO vendedor;
CREATE USER mgarcia WITH PASSWORD '…';     -- PostgreSQL
GRANT vendedor TO mgarcia;`)}
      ${note('Combinar <strong>vistas y GRANT</strong> es la forma de dar acceso a filas: <code>CREATE VIEW mis_ventas AS SELECT … WHERE sucursal = \'Centro\'</code> y <code>GRANT SELECT ON mis_ventas TO vendedor_centro</code>, sin darle acceso a la tabla. SQLite no tiene usuarios: estos comandos se prueban en PostgreSQL o MySQL.', 'tip')}`,
    labs: [
      { type: 'steps', title: 'Qué arrastra un REVOKE … CASCADE', fig: grafo, steps: [
        { k: 'GRANT … WITH GRANT OPTION', t: 'El dueño ejecuta GRANT SELECT ON articulo TO jefe_compras WITH GRANT OPTION.' },
        { k: 'El privilegio se propaga', t: 'jefe_compras ejecuta GRANT SELECT ON articulo TO asistente. Puede, porque tiene GRANT OPTION.' },
        { k: 'Una concesión independiente', t: 'El dueño le da SELECT directamente al analista.' },
        { k: 'REVOKE … CASCADE', t: 'REVOKE SELECT ON articulo FROM jefe_compras CASCADE: el jefe lo pierde y también el asistente, porque su privilegio dependía del jefe. El analista lo conserva. Con RESTRICT, la sentencia se habría rechazado porque el asistente quedaría con un privilegio abandonado.' },
      ] },
    ],
    exercises: [
      { title: 'Control de acceso con GRANT y REVOKE', official: '4.2', level: 2,
        prompt: '<p>(1) Crear el usuario analista_ventas con solo SELECT sobre FACTURA_VENTA y CLIENTE. (2) Rol gerente_rrhh con SELECT y UPDATE sobre EMPLEADO, solo nombre, apellido y salario. (3) GRANT SELECT con GRANT OPTION a jefe_compras sobre ARTICULO y ORDEN_COMPRA. (4) Revocar todos los permisos de usuario_temporal. (5) Si jefe_compras dio permisos a asistente y se le revoca al jefe con CASCADE, ¿qué pasa con el asistente?</p>',
        solution: { explain: sql(`CREATE USER analista_ventas WITH PASSWORD 'cambiar-al-ingresar';
GRANT SELECT ON factura_venta, cliente TO analista_ventas;

CREATE ROLE gerente_rrhh;
GRANT SELECT (nombre, apellido, salario), UPDATE (nombre, apellido, salario) ON empleado TO gerente_rrhh;

GRANT SELECT ON articulo, orden_compra TO jefe_compras WITH GRANT OPTION;

REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM usuario_temporal;   -- PostgreSQL`) + '<p>(5) El asistente <strong>pierde</strong> el privilegio: CASCADE revoca también lo que el jefe concedió usando su GRANT OPTION. Si el asistente lo hubiera recibido además de otra fuente (por ejemplo, directo del dueño), lo conservaría por esa otra vía.</p>' } },
      { title: 'Matriz de roles y permisos', official: '4.5', level: 2,
        prompt: '<p>Diseñe la matriz de roles admin_bd, gerente, vendedor, analista y auditor sobre EMPLEADO, DEPARTAMENTO, CLIENTE, FACTURA_VENTA y ARTICULO, y la política de contraseñas.</p>',
        solution: { explain: table(['Rol', 'EMPLEADO', 'DEPARTAMENTO', 'CLIENTE', 'FACTURA_VENTA', 'ARTICULO'], [['admin_bd', 'Todo', 'Todo', 'Todo', 'Todo', 'Todo'], ['gerente', 'SELECT; UPDATE (nombre, apellido, salario)', 'SELECT', 'SELECT', 'SELECT', 'SELECT'], ['vendedor', 'SELECT de una vista sin salario', 'SELECT', 'SELECT, INSERT, UPDATE', 'SELECT, INSERT, UPDATE', 'SELECT'], ['analista', 'SELECT de una vista con salario agregado por departamento', 'SELECT', 'SELECT', 'SELECT', 'SELECT'], ['auditor', 'SELECT de las tablas de auditoría', '', '', '', '']]) + '<p>Contraseñas: mínimo 12 caracteres con mayúsculas, minúsculas, números y símbolos; no reutilizar las últimas 5; bloqueo de 15 minutos tras 5 intentos fallidos; hash bcrypt o scrypt. Mejor que forzar cambios cada 90 días (que lleva a claves previsibles) es exigir segundo factor a los roles con privilegios.</p>' } },
    ],
    quiz: [
      { q: 'WITH GRANT OPTION permite al receptor:', o: ['Transmitir el privilegio a otros usuarios', 'Revocar los privilegios del dueño', 'Ver todas las tablas', 'Crear usuarios nuevos'], a: 0, e: 'Es el corazón del modelo discrecional.' },
      { q: 'GRANT … TO PUBLIC concede el privilegio a:', o: ['Todos los usuarios, presentes y futuros', 'Los usuarios conectados en ese momento', 'Los usuarios sin rol', 'El administrador'], a: 0, e: 'Así lo define la cátedra.' },
      { q: 'REVOKE … RESTRICT:', o: ['No permite la revocación si quedaría un privilegio abandonado', 'Revoca y arrastra a quienes recibieron el privilegio', 'Revoca solo el GRANT OPTION', 'Revoca a todos los usuarios'], a: 0, e: 'CASCADE es la que arrastra.' },
      { q: 'REVOKE GRANT OPTION FOR SELECT ON t FROM u:', o: ['u conserva el SELECT pero ya no puede concederlo', 'u pierde el SELECT', 'u pierde todos sus privilegios', 'Revoca el SELECT a todos los que u lo dio, pero no a u'], a: 0, e: 'Se revoca solo la opción de conceder.' },
      { q: 'Para que un vendedor vea solo las ventas de su sucursal conviene:', o: ['Una vista filtrada y GRANT SELECT sobre la vista', 'GRANT SELECT sobre la tabla completa', 'Un índice por sucursal', 'Cifrar las otras sucursales'], a: 0, e: 'Las vistas son una contramedida de seguridad.' },
    ],
    sources: [{ title: 'Diapositivas Unidad VIII', ref: 'Gestión de Datos 2024', points: ['Cláusulas GRANT y REVOKE con sus opciones.'] }],
  },
  {
    id: 'inyeccion-y-auditoria',
    module: 'm13',
    title: 'Inyección SQL y auditoría',
    keywords: 'inyección SQL injection concatenación login bypass comentario OR 1=1 UNION exfiltración DROP TABLE prepared statement consulta parametrizada placeholder ORM validación WAF NoSQL injection $gt auditoría trigger disparador AFTER UPDATE OLD NEW tabla de auditoría',
    tldr: 'La <mark>inyección SQL</mark> ocurre cuando la aplicación arma la consulta <strong>concatenando</strong> texto del usuario: el atacante escribe código SQL que se ejecuta (saltear el login, leer otras tablas con UNION, borrar tablas). La solución es la <strong>consulta parametrizada</strong> (prepared statement): los valores viajan aparte, como datos. La <strong>auditoría</strong> registra quién cambió qué y cuándo, típicamente con un <strong>trigger</strong> que copia los valores viejos (OLD) y nuevos (NEW).',
    goals: ['Explicar y demostrar tres ataques de inyección.', 'Reescribir una consulta vulnerable con parámetros.', 'Enumerar medidas complementarias.', 'Implementar una auditoría con un trigger.'],
    body: `
      <h2>El ataque</h2>
      ${sql('query = "SELECT * FROM usuarios WHERE user=\'" + input_user + "\' AND pass=\'" + input_pass + "\'"', 'pseudocódigo')}
      <p>Si el usuario escribe <code>admin' --</code>, la consulta queda <code>… WHERE user='admin' --' AND pass='…'</code>: todo lo que sigue a <code>--</code> es comentario y la clave nunca se compara. Probalo con un motor real:</p>
      ${lab(0)}

      <h2>La defensa: parámetros</h2>
      ${sql(`# Python (psycopg2)
cur.execute("SELECT * FROM usuarios WHERE user = %s AND pass = %s", (input_user, input_pass))`, 'python')}
      ${sql(`// Java (JDBC)
PreparedStatement ps = conn.prepareStatement("SELECT * FROM usuarios WHERE user = ? AND pass = ?");
ps.setString(1, inputUser);
ps.setString(2, inputPass);
ResultSet rs = ps.executeQuery();`, 'java')}
      <p>La consulta se compila primero con los huecos y los valores se envían después: no pueden cambiar la estructura de la sentencia.</p>
      ${table(['Medida complementaria', 'Por qué'], [['Validación de entrada (lista blanca, longitud máxima)', 'Rechaza lo que no tiene sentido antes de llegar a la base.'], ['ORM', 'Genera consultas parametrizadas automáticamente (si no se le pasa SQL crudo).'], ['Mínimo privilegio', 'Si igual hay inyección, la cuenta no puede hacer DROP.'], ['Mensajes de error genéricos', 'No darle pistas de la estructura al atacante.'], ['WAF', 'Detecta patrones de ataque en tiempo real.']])}
      ${note('En MongoDB existe la <strong>inyección NoSQL</strong>: si el login hace <code>db.usuarios.find({ user: req.body.user, pass: req.body.pass })</code> y el atacante envía <code>{"$gt": ""}</code> como clave, la condición es “clave mayor que vacío”: siempre verdadera. Se corrige validando que los valores sean strings.', 'tip')}

      <h2>Auditoría con un trigger</h2>
      <p>Un <strong>trigger</strong> (disparador) es código que el SGBD ejecuta solo ante un INSERT, UPDATE o DELETE. Para auditar, se guarda en una tabla aparte quién, cuándo y los valores anteriores y nuevos. En SQLite:</p>
      ${lab(1)}`,
    labs: [
      { type: 'inyeccion', title: 'Atacá un login vulnerable' },
      { type: 'sql', base: 'empresa', title: 'Auditoría de salarios con un trigger', consigna: '<p>Ejecutá todo: se crea la tabla de auditoría, el trigger, se modifica un salario y se consulta la auditoría. Después cambiá otro salario y volvé a consultar.</p>',
        inicial: `CREATE TABLE IF NOT EXISTS auditoria_empleado (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  dni INTEGER, operacion TEXT,
  salario_anterior DECIMAL(12,2), salario_nuevo DECIMAL(12,2),
  fecha_hora TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TRIGGER IF NOT EXISTS tr_auditoria_salario
AFTER UPDATE OF salario ON empleado
BEGIN
  INSERT INTO auditoria_empleado (dni, operacion, salario_anterior, salario_nuevo)
  VALUES (OLD.dni, 'UPDATE', OLD.salario, NEW.salario);
END;
UPDATE empleado SET salario = salario * 1.10 WHERE dni = 34555666;
SELECT * FROM auditoria_empleado;` },
    ],
    exercises: [
      { title: 'Tres ataques y su corrección', official: '4.3', level: 2,
        prompt: '<p>Dado <code>query = "SELECT * FROM usuarios WHERE user=\'" + u + "\' AND pass=\'" + p + "\'"</code>, muestre un ataque de login bypass, uno de exfiltración y uno de destrucción, y la versión segura.</p>',
        solution: { explain: `<ol><li><strong>Bypass</strong>: u = <code>admin' --</code> (o u = p = <code>' OR '1'='1</code>).</li><li><strong>Exfiltración</strong>: u = <code>' UNION SELECT numero, titular FROM tarjetas --</code>: se agregan filas de otra tabla con el mismo grado.</li><li><strong>Destrucción</strong>: u = <code>x'; DROP TABLE usuarios; --</code> (funciona si el driver acepta varias sentencias).</li></ol><p>Versión segura: prepared statement con placeholders (<code>?</code> o <code>%s</code>), como en la lección, más contraseñas con hash y una cuenta de base sin permiso de DROP.</p>` } },
      { title: 'Trigger de auditoría en PostgreSQL', official: '4.4', level: 3,
        prompt: '<p>Diseñe la tabla AUDITORIA_EMPLEADO y un trigger que registre automáticamente INSERT, UPDATE y DELETE. Escriba la consulta: ¿quién modificó el salario del DNI 23456789 en los últimos 30 días?</p>',
        solution: { explain: sql(`CREATE TABLE auditoria_empleado (
  id_auditoria SERIAL PRIMARY KEY,
  dni INTEGER NOT NULL,
  operacion VARCHAR(10) CHECK (operacion IN ('INSERT', 'UPDATE', 'DELETE')),
  usuario VARCHAR(100) NOT NULL DEFAULT current_user,
  fecha_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  salario_anterior DECIMAL(12,2), salario_nuevo DECIMAL(12,2)
);
CREATE OR REPLACE FUNCTION fn_auditoria_empleado() RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    INSERT INTO auditoria_empleado (dni, operacion, salario_anterior) VALUES (OLD.dni, 'DELETE', OLD.salario);
    RETURN OLD;
  END IF;
  INSERT INTO auditoria_empleado (dni, operacion, salario_anterior, salario_nuevo)
  VALUES (NEW.dni, TG_OP, CASE WHEN TG_OP = 'UPDATE' THEN OLD.salario END, NEW.salario);
  RETURN NEW;
END; $$ LANGUAGE plpgsql;
CREATE TRIGGER tr_auditoria_empleado AFTER INSERT OR UPDATE OR DELETE ON empleado
FOR EACH ROW EXECUTE FUNCTION fn_auditoria_empleado();

SELECT usuario, fecha_hora, salario_anterior, salario_nuevo
FROM auditoria_empleado
WHERE dni = 23456789 AND operacion = 'UPDATE'
  AND salario_anterior IS DISTINCT FROM salario_nuevo
  AND fecha_hora >= CURRENT_TIMESTAMP - INTERVAL '30 days'
ORDER BY fecha_hora DESC;`) + '<p>La tabla de auditoría guarda el DNI y no una FK con CASCADE: si se borra el empleado, su historial tiene que seguir existiendo.</p>' } },
    ],
    quiz: [
      { q: 'La causa de la inyección SQL es:', o: ['Armar la consulta concatenando texto ingresado por el usuario', 'Usar contraseñas débiles', 'No tener índices', 'Usar vistas'], a: 0, e: 'El texto del usuario pasa a ser parte del código SQL.' },
      { q: 'Una consulta parametrizada evita la inyección porque:', o: ['Los valores viajan aparte y no pueden cambiar la estructura de la sentencia', 'Cifra la consulta', 'Escapa automáticamente las tildes', 'Solo admite números'], a: 0, e: 'Se compila con huecos y los datos se envían después.' },
      { q: 'En un trigger de auditoría de UPDATE, OLD.salario es:', o: ['El valor antes de la modificación', 'El valor después de la modificación', 'El salario promedio', 'El salario del usuario que modifica'], a: 0, e: 'NEW es el valor nuevo.' },
      { q: "El ataque <code>' UNION SELECT titular, numero FROM tarjetas --</code> busca:", o: ['Leer datos de otra tabla', 'Borrar la tabla de usuarios', 'Saltear la contraseña sin leer nada', 'Bloquear la base'], a: 0, e: 'Exfiltración por UNION.' },
    ],
    sources: [{ title: 'TP 4, ejercicios 3 y 4', ref: 'Gestión de Datos 2026', points: ['Inyección SQL y prevención; auditoría con trigger.'] }],
  },
);
export default L;
