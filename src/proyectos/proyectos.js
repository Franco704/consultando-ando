/* Proyectos: trabajos largos que integran varias unidades, del modelo conceptual a la base funcionando.
   Cada hito es una tarea verificable; el progreso de los hitos se guarda en el navegador (clave bd-proy). */
import { table, sql } from '../temario/redaccion.js';

export const PROYECTOS = [
  {
    id: 'cartilla',
    titulo: 'Cartilla de modelado: 34 ejercicios',
    unidades: 'III y IV', nivel: 2, horas: '20 a 30 h',
    resumen: 'La cartilla de ejercicios de modelado basada en “Data Modeling by Example” de Barry Williams, que compartió Daniel Escalante: 34 enunciados en seis secciones de dificultad creciente, desde una biblioteca municipal hasta un destino turístico con todos los patrones.',
    contexto: '<p>Para cada ejercicio: identificá entidades, atributos y claves primarias; resolvé las N:M con entidades asociativas; modelá la herencia con supertipos y subtipos (clave PF); agregá tablas de referencia (Ref_) para los valores codificados; marcá los campos derivados; y dibujá el diagrama completo. Los ejercicios 13, 16, 19 y 23 están resueltos en la lección <a href="#/jerarquias-y-referencias">Jerarquías, tablas de referencia y criterios de diseño</a>.</p>',
    hitos: [
      { t: 'Sección 1: fundamentos (ejercicios 1 a 6)', d: 'Biblioteca municipal, veterinaria de barrio, estacionamiento privado, registro de estudiantes, tienda de ropa online (N:M con precio al momento de la compra) y club deportivo.' },
      { t: 'Sección 2: relaciones y claves foráneas (7 a 12)', d: 'Turismo en una ciudad histórica (Ref_Tipos_Establecimiento), aerolínea regional, festival de música, turnos de hospital (Ref_Estados_Turno), cadena de restaurantes y plataforma de cursos (inscripciones y reseñas son asociativas distintas).' },
      { t: 'Sección 3: herencia (13 a 18)', d: 'Parque temático (solapada: empleado y artista), flota de transporte, cuentas bancarias, empleados de hotel (idiomas multivaluados), inmobiliaria y tienda de electrónica.' },
      { t: 'Sección 4: relaciones recursivas (19 a 22)', d: 'Categorías de productos, organigrama (el CEO sin jefe), ubicaciones geográficas y recetas con subrecetas (recursiva N:M con cantidad).' },
      { t: 'Sección 5: campos derivados y referencias (23 a 25)', d: 'Facturación (subtotal, total e IVA derivados), recursos humanos (antigüedad y salario con antigüedad) y plataforma de streaming.' },
      { t: 'Sección 6: patrones y modelos complejos (26 a 34)', d: 'Reservas hoteleras con ciclo de estados, clínica integral, logística, eventos culturales con herencia doble, el modelo canónico de una agencia de viajes (clientes, eventos, productos, proveedores, documentos y ubicaciones), red social de recetas, sistema universitario, gestión de proyectos de software y destino turístico integral.' },
    ],
    entregables: ['Un diagrama E-R por ejercicio, con PK, FK, PF, tablas Ref_ y campos derivados señalados.', 'El esquema relacional de al menos un ejercicio por sección.'],
    rubrica: [['Entidades, atributos y claves', 25], ['Relaciones y entidades asociativas', 25], ['Herencia y recursivas', 25], ['Referencias y derivados', 15], ['Presentación', 10]],
  },
  {
    id: 'biblioteca',
    titulo: 'La biblioteca, de punta a punta',
    unidades: 'III a VII', nivel: 1, horas: '6 a 8 h', consola: 'biblioteca',
    resumen: 'Partís del enunciado de la práctica de SQL de la cátedra y llegás a la base funcionando: modelo E-R, pasaje al relacional, normalización, DDL y las once consultas del práctico.',
    contexto: '<p>Se desea modelar un sistema de biblioteca. Puede haber varios ejemplares por libro, algunos se prestan y otros solo se consultan en sala. Un libro puede tener más de un autor. De cada socio interesa su código, DNI, nombre, domicilio y localidad; de cada préstamo, la fecha en que se hace y la fecha real de devolución.</p>',
    hitos: [
      { t: 'Modelo E-R', d: 'Dibujá el diagrama en notación de Chen con EDITORIAL, LIBRO, AUTOR, EJEMPLAR, SOCIO y PRÉSTAMO. Marcá identificadores, cardinalidades y participación. Decidí si EJEMPLAR es débil (¿su código es único en toda la biblioteca o solo dentro del libro?).' },
      { t: 'Pasaje al modelo relacional', d: 'Aplicá las reglas: la relación N:M libro-autor se vuelve tabla, las 1:N propagan la clave al lado N. Escribí cada tabla con la notación TABLA(clave, atributos, fk→REF).' },
      { t: 'Normalización', d: 'Partí de la tabla única PRESTAMOS del ejemplo de la cátedra y normalizala hasta FNBC, indicando qué dependencia viola cada forma normal. Tenés que llegar al mismo esquema que en el hito anterior.' },
      { t: 'DDL', d: 'Escribí los CREATE TABLE con PRIMARY KEY, FOREIGN KEY, NOT NULL, CHECK (disponible en Si/No, páginas positivas) y la acción referencial que elijas para cada clave foránea. Justificá una CASCADE y una NO ACTION.' },
      { t: 'Carga y DML', d: 'Cargá los datos del práctico (en la consola ya están cargados: compará). Eliminá los autores chilenos, corregí «Allende» por «Alende» para el código 13 y explicá qué pasa con LIBRO_AUTOR al borrar un autor que tiene libros.' },
      { t: 'Las once consultas', d: 'Resolvé las consultas 5.1 a 5.11 de la práctica en la consola y guardá cada una con su resultado. Las lecciones de SQL las tienen resueltas para que te corrijas.' },
      { t: 'Índices y vista', d: 'Creá un índice que acelere la búsqueda de préstamos por fecha y una vista PRESTAMOS_ABIERTOS con los préstamos sin devolución. Explicá por qué la vista no es actualizable si tiene JOIN.' },
    ],
    entregables: ['Diagrama E-R (PNG o foto prolija).', 'Esquema relacional y normalización paso a paso.', 'Script SQL ejecutable: DDL, carga, DML y consultas comentadas.'],
    rubrica: [['Modelo E-R correcto y completo', 20], ['Pasaje y normalización justificados', 25], ['DDL con integridad referencial', 20], ['Consultas correctas', 30], ['Presentación', 5]],
  },
  {
    id: 'constructora',
    titulo: 'Empresa constructora: Compras, Ventas y RRHH',
    unidades: 'III a VII', nivel: 2, horas: '12 a 15 h', consola: 'empresa',
    resumen: 'El caso de negocio del TP 1: una empresa de materiales de construcción con varios puntos de venta, depósitos y áreas. Diseñás los tres módulos integrados y verificás que el esquema responda las consultas del negocio.',
    contexto: '<p>Empresa de compra-venta de insumos para la construcción con varios puntos de venta, depósitos en distintas ubicaciones y áreas de Compras, Ventas, RRHH, Contabilidad y Sistemas. Compras: pedidos de los sectores, cotizaciones a proveedores por rubro y ranking, órdenes de compra, recepción con control de calidad, facturas y pagos. Ventas: clientes por condición de IVA, facturas con ítems, remitos, pagos con varias formas y entregas. RRHH: empleados, títulos, cursos, departamentos con historial, categorías, revisaciones médicas, accidentes, liquidaciones y grupo familiar.</p>',
    hitos: [
      { t: 'Diagrama E-R de Compras', d: 'Con PROVEEDOR, ARTICULO, RUBRO, PEDIDO_COMPRA, COTIZACION, ORDEN_COMPRA, RECEPCION, DEPOSITO, FACTURA_COMPRA, PAGO, EMPLEADO y SECTOR. Identificá la relación ternaria SUMINISTRO (proveedor, artículo, depósito) y justificá por qué no se parte en binarias.' },
      { t: 'Diagrama E-R de Ventas', d: 'Con CLIENTE, PUNTO_VENTA, FACTURA_VENTA, DETALLE_FACTURA (débil), REMITO, PAGO_CLIENTE, ENTREGA y ARTICULO. Las formas de pago pueden ser varias en una misma factura.' },
      { t: 'Diagrama E-R de RRHH', d: 'FAMILIAR es débil respecto de EMPLEADO. El historial de sectores es una relación con fecha desde y hasta. Las categorías (operario, mensual, jerárquico) son un atributo con dominio o una jerarquía: justificá.' },
      { t: 'Pasaje al relacional de los tres módulos', d: 'Una sola base integrada: ARTICULO y EMPLEADO se comparten entre módulos. Armá la matriz de relaciones (1:1, 1:N, M:N) y especificá ON DELETE para cada clave foránea.' },
      { t: 'Verificación de consultas', d: 'Comprobá que el esquema responde C01 a C07 del TP 1 (proveedores de Tucumán del rubro Caños, facturas mayores a $500.000 con detalle, ranking de proveedores…). Para cada una, qué tablas y qué JOIN. Si alguna no se puede, corregí el modelo.' },
      { t: 'Consultas en SQL', d: 'En la consola (base empresa) resolvé las consultas del TP 3: conteos por departamento, LEFT JOIN con departamentos vacíos, autocombinación del gerente, artículos nunca vendidos, división de artículos vendidos en todas las sucursales.' },
      { t: 'Crítica a un modelo generado por IA', d: 'Pedile a una IA el E-R del módulo de Ventas y encontrá al menos tres errores: entidades débiles mal identificadas, cardinalidades mínimas, atributos multivaluados guardados como texto.' },
    ],
    entregables: ['Tres diagramas E-R y el esquema relacional integrado.', 'Matriz de relaciones y acciones referenciales.', 'Script con las consultas y su verificación.', 'Informe de la crítica al modelo de la IA.'],
    rubrica: [['Modelado de los tres módulos', 35], ['Integración y pasaje', 20], ['Verificación de consultas', 25], ['Análisis crítico de la IA', 15], ['Presentación', 5]],
  },
  {
    id: 'indices',
    titulo: 'Tu propio motor de índices',
    unidades: 'I', nivel: 2, horas: '8 a 10 h',
    resumen: 'Programás, en el lenguaje que uses en Desarrollo de Software, un archivo hash con desborde encadenado y un árbol B, y medís cuántos accesos a bloque cuesta cada búsqueda contra un recorrido lineal.',
    contexto: '<p>Los SGBD esconden las estructuras de la Unidad I detrás de un CREATE INDEX. Programarlas una vez es la mejor forma de entender por qué un índice acelera las búsquedas y encarece las inserciones.</p>',
    hitos: [
      { t: 'Archivo de bloques simulado', d: 'Una clase Disco con bloques de tamaño fijo (por ejemplo, 4 registros) y un contador de lecturas y escrituras. Toda estructura accede a los datos solo a través de leerBloque(n) y escribirBloque(n).' },
      { t: 'Cúmulo y búsqueda lineal', d: 'Cargá 100.000 registros (legajo, apellido) en orden aleatorio y medí el promedio de accesos para 1.000 búsquedas. Compará con N ÷ (2 × factor de bloqueo).' },
      { t: 'Hash con desborde encadenado', d: 'B cubetas, función módulo con B primo, bloques de desborde encadenados. Medí accesos con factor de carga 0,5, 0,8 y 1,2. ¿Qué pasa con las cadenas?' },
      { t: 'Árbol B de orden m', d: 'Inserción con partición de nodos y promoción de la mediana. Verificá contra el laboratorio de la guía con la misma secuencia. Medí la altura con m = 3, 50 y 200.' },
      { t: 'Búsqueda por rango', d: 'Agregá búsqueda por rango al árbol (con hojas enlazadas, como un B+) y demostrá que el hash no puede hacerla sin recorrer todo.' },
      { t: 'Informe de costos', d: 'Tabla final: accesos para búsqueda puntual, rango, inserción y borrado en las tres estructuras, comparada con la tabla teórica del TP 0.' },
    ],
    entregables: ['Código fuente con pruebas.', 'Tabla de mediciones y gráfico de accesos según N.', 'Conclusiones: cuándo conviene cada estructura.'],
    rubrica: [['Hash correcto con desborde', 25], ['Árbol B correcto', 30], ['Mediciones bien hechas', 25], ['Conclusiones', 20]],
  },
  {
    id: 'seguro',
    titulo: 'Login seguro, permisos y auditoría',
    unidades: 'VII a IX', nivel: 2, horas: '8 a 10 h',
    resumen: 'Una aplicación chica (Python, C# o Node) sobre PostgreSQL o SQLite con login a prueba de inyección, roles con permisos mínimos, auditoría por trigger y una transferencia que no pierde plata aunque se ejecute en paralelo.',
    contexto: '<p>La empresa del TP 4 necesita que los vendedores registren ventas, que los analistas solo lean y que toda modificación de sueldos quede auditada. Además, el módulo de cuentas corrientes transfiere saldos entre clientes y hubo diferencias cuando dos cajeros operaron a la vez.</p>',
    hitos: [
      { t: 'Login vulnerable y sus ataques', d: 'Primero hacelo mal a propósito: armá la consulta concatenando texto. Demostrá tres ataques (saltear el login, leer otra tabla con UNION, borrar una tabla) como en el laboratorio de la guía.' },
      { t: 'Login con parámetros', d: 'Reescribilo con prepared statements y guardá las claves con bcrypt o scrypt, nunca en texto plano ni con MD5. Volvé a probar los tres ataques.' },
      { t: 'Roles y mínimo privilegio', d: 'Creá los roles admin_bd, gerente, vendedor, analista y auditor con GRANT sobre tablas y columnas, según la matriz del TP 4. La aplicación se conecta con un usuario que no es dueño de las tablas.' },
      { t: 'Auditoría con trigger', d: 'Tabla AUDITORIA_EMPLEADO y un trigger AFTER INSERT OR UPDATE OR DELETE que guarde usuario, fecha y valores viejos y nuevos. Consulta: quién cambió el salario de un DNI en los últimos 30 días.' },
      { t: 'Transferencia atómica', d: 'Transacción que descuenta de A y suma a B, con ROLLBACK si no hay saldo. Probala con dos procesos concurrentes en READ COMMITTED y en SERIALIZABLE, y mostrá la actualización perdida cuando no hay control.' },
      { t: 'Interbloqueo provocado', d: 'Dos transacciones que actualizan A y B en orden inverso. Capturá el error de deadlock del motor y resolvelo ordenando siempre los recursos.' },
    ],
    entregables: ['Código de la aplicación con el antes y el después.', 'Script de roles, permisos y trigger.', 'Informe de las pruebas de concurrencia con capturas.'],
    rubrica: [['Inyección demostrada y corregida', 25], ['Roles y permisos', 20], ['Auditoría', 20], ['Transacciones y concurrencia', 30], ['Presentación', 5]],
  },
  {
    id: 'fitchain',
    titulo: 'FitChain: el integrador políglota',
    unidades: 'I a IX', nivel: 3, horas: '25 a 30 h',
    resumen: 'El TP 5 guiado: una cadena de 15 gimnasios del NOA con PostgreSQL para lo transaccional y MongoDB para rutinas, logs de acceso, mediciones e IoT. Integra todas las unidades.',
    contexto: '<p>FitChain gestiona socios, membresías (Básica, Premium, VIP), clases grupales con cupo y lista de espera, personal que rota entre sucursales, equipamiento con mantenimiento, facturación con descuentos y rutinas personalizadas. Los datos con estructura fija e integridad referencial van a PostgreSQL; los semiestructurados y de alta velocidad, a MongoDB.</p>',
    hitos: [
      { t: 'Archivos e índices (TP 0)', d: 'Diseñá el registro de SOCIO y calculá registros por bloque de 8 KB. Hash de 10 cubetas con los últimos dos dígitos del DNI (probalo en el laboratorio de hash). Accesos para FACTURA con 500.000 registros en heap, hash y B+ de orden 200.' },
      { t: 'Modelo E-R (TP 1)', d: 'Al menos 12 entidades, una débil (DETALLE_FACTURA), una ternaria (PROFESOR dicta CLASE en SUCURSAL), un multivaluado (teléfonos) y un derivado (antigüedad).' },
      { t: 'Relacional, normalización y álgebra (TP 2)', d: 'Pasaje completo. Normalizá FACTURA_COMPLETA hasta 3FN. Escribí las 10 consultas de álgebra: AR4 y AR6 son divisiones.' },
      { t: 'SQL (TP 3)', d: 'DDL con cinco CHECK, índices justificados, carga de datos y las 15 consultas progresivas: funciones de ventana, división simulada, CTE y vistas DashboardSucursal y AlertasMorosos con EXPLAIN ANALYZE.' },
      { t: 'MongoDB', d: 'Seis colecciones con JSON Schema (training_routines, access_logs, equipment_iot…), CRUD y cinco pipelines de agregación. Justificá por qué cada una no va en PostgreSQL.' },
      { t: 'Integración entre motores', d: 'Tres flujos: alta de socio, check-in y reporte gerencial. Para cada uno, qué pasa si un motor falla y cómo se mantiene la consistencia sin una transacción distribuida.' },
      { t: 'Seguridad y transacciones (TP 4)', d: 'RBAC para cinco roles en los dos motores, inyección SQL y NoSQL ($gt) demostradas y corregidas, transacción de facturación mensual, deadlock con grafo de espera y auditoría por trigger.' },
      { t: 'Uso responsable de IA', d: 'Auditá una tarea completa hecha por una IA (la transacción, los pipelines o el RBAC): prompt, respuesta, ejecución, correcciones y porcentaje utilizable.' },
    ],
    entregables: ['PDF con todas las partes.', 'Scripts SQL (PostgreSQL 14+) y de mongosh ejecutables.', 'Capturas de ejecución y planes de EXPLAIN ANALYZE.'],
    rubrica: [['Modelado y diseño', 20], ['Implementación SQL', 25], ['MongoDB y persistencia políglota', 20], ['Seguridad y transacciones', 15], ['Ética y uso de IA', 20]],
    extra: `<h3>Para arrancar: el núcleo en SQL</h3>${sql(`CREATE TABLE sucursal (
  id        SERIAL PRIMARY KEY,
  nombre    VARCHAR(40) NOT NULL UNIQUE,
  ciudad    VARCHAR(40) NOT NULL,
  provincia VARCHAR(30) NOT NULL CHECK (provincia IN ('Tucumán', 'Salta', 'Jujuy', 'Catamarca', 'Santiago del Estero')),
  m2        INTEGER CHECK (m2 > 0)
);
CREATE TABLE socio (
  dni        CHAR(8) PRIMARY KEY CHECK (dni ~ '^[0-9]{8}$'),
  nombre     VARCHAR(60) NOT NULL,
  email      VARCHAR(80) UNIQUE CHECK (email LIKE '%_@_%._%'),
  fecha_nac  DATE NOT NULL,
  sucursal_id INTEGER NOT NULL REFERENCES sucursal(id) ON DELETE RESTRICT
);
CREATE TABLE membresia (
  socio_dni CHAR(8) REFERENCES socio(dni) ON DELETE CASCADE,
  desde     DATE NOT NULL,
  hasta     DATE,
  tipo      VARCHAR(8) NOT NULL CHECK (tipo IN ('Básica', 'Premium', 'VIP')),
  PRIMARY KEY (socio_dni, desde),
  CHECK (hasta IS NULL OR hasta > desde)
);`)}`,
  },
  {
    id: 'delivery',
    titulo: 'App de delivery: modelado moderno y crítica a la IA',
    unidades: 'III, IV y VI', nivel: 2, horas: '6 a 8 h',
    resumen: 'El ejercicio 5 del TP 1 llevado hasta 3FN: restaurantes, clientes con varias direcciones, repartidores por zona, pedidos con estados, reseñas en dos direcciones y cupones. Después comparás tu modelo con el de una IA.',
    contexto: '<p>Una aplicación de delivery con restaurantes por categoría, menús y horarios; clientes con varias direcciones y medios de pago guardados; repartidores con zonas y vehículos; pedidos con muchos ítems y estados; calificaciones del cliente al restaurante y al repartidor; cupones con vigencia, código único y restricción por restaurante.</p>',
    hitos: [
      { t: 'Entidades y relaciones', d: 'Al menos 8 entidades con identificadores. Decidí cómo modelar el estado del pedido (atributo con dominio o historial de estados con fecha y hora: ¿qué consulta necesita cada opción?).' },
      { t: 'Cardinalidades mínimas', d: 'Un pedido tiene al menos un ítem; un cupón puede no estar restringido a ningún restaurante; un repartidor puede no tener vehículo propio. Marcá participación total y parcial.' },
      { t: 'Pasaje y 3FN', d: 'Pasá al relacional y verificá 3FN: ¿el precio del ítem va en el menú o en el detalle del pedido? (pista: el precio cambia con el tiempo).' },
      { t: 'La versión de la IA', d: 'Pedile el mismo diagrama a una IA. Encontrá al menos tres errores y analizá si maneja bien las débiles y las ternarias. Proponé una corrección fundamentada para cada uno.' },
    ],
    entregables: ['Diagrama E-R y esquema relacional en 3FN.', 'Informe comparativo con la IA.'],
    rubrica: [['Modelo completo y correcto', 40], ['Pasaje y normalización', 30], ['Crítica fundamentada', 30]],
  },
];

// Tabla de la rúbrica para la vista
export const rubrica = (p) => table(['Criterio', 'Peso'], p.rubrica.map(([c, w]) => [c, `${w} %`]));
