/* Temario: los dos parciales y sus 15 módulos, siguiendo las 9 unidades del programa 2025 de Gestión de Datos (UTN-FRT).
   El reparto entre parciales sigue a los trabajos prácticos: TP0 y TP1 (unidades I a IV) y la primera mitad del TP2 (álgebra) van al primero;
   normalización, SQL, seguridad y transacciones (TP2 a TP4) van al segundo. NoSQL aparece en el integrador (TP5).
   tema = unidad del programa; tp = trabajo práctico que lo ejercita; stop = nombre corto para la portada. */
export const PARCIALES = [
  { id: 'p1', title: 'Primer parcial', name: 'Archivos, modelado y álgebra' },
  { id: 'p2', title: 'Segundo parcial', name: 'Normalización, SQL, seguridad y transacciones' },
];

export const MODULOS = [
  { id: 'm1', unit: 'p1', tema: 'I', tp: '0', title: 'Archivos y organizaciones', stop: 'Archivos', blurb: 'archivo, registro, campo y clave, registros lógicos y físicos, cúmulo, secuencial y hash' },
  { id: 'm2', unit: 'p1', tema: 'I', tp: '0', title: 'Índices y árboles', stop: 'Índices', blurb: 'índice primario y secundario, denso y disperso, multinivel, AVL, árboles B y B+ y costo en accesos' },
  { id: 'm3', unit: 'p1', tema: 'II', tp: '0', title: 'Bases de datos y SGBD', stop: 'SGBD', blurb: 'dato e información, definiciones, historia, funciones del SGBD, DBA, esquemas y modelos de datos' },
  { id: 'm4', unit: 'p1', tema: 'II', tp: '0', title: 'Almacenamiento físico', stop: 'RAID', blurb: 'jerarquía de memoria, RAID 0, 1, 5 y 10, SAN, NAS y almacenamiento en la nube' },
  { id: 'm5', unit: 'p1', tema: 'III', tp: '1', title: 'Modelo Entidad-Relación', stop: 'E-R', blurb: 'entidades, atributos, identificadores, relaciones, cardinalidad, débiles, roles y la técnica de modelado' },
  { id: 'm6', unit: 'p1', tema: 'IV', tp: '1', title: 'Modelo relacional y pasaje E-R', stop: 'E-R → R', blurb: 'relación, tupla, dominio, claves, integridad, reglas de Codd, pasaje de cada caso, jerarquías y tablas de referencia' },
  { id: 'm7', unit: 'p1', tema: 'V', tp: '2', title: 'Álgebra relacional', stop: 'Álgebra', blurb: 'selección, proyección, unión, diferencia, intersección, producto, join y cociente' },
  { id: 'm8', unit: 'p2', tema: 'VI', tp: '2', title: 'Normalización: 1FN, 2FN y 3FN', stop: 'FN', blurb: 'dependencias funcionales, anomalías, clausura, claves candidatas y las tres formas de Codd' },
  { id: 'm9', unit: 'p2', tema: 'VI', tp: '2', title: 'FNBC y formas superiores', stop: 'FNBC', blurb: 'Boyce-Codd, dependencias multivaluadas, 4FN, 5FN, DK/NF, descomposición sin pérdida y antipatrones' },
  { id: 'm10', unit: 'p2', tema: 'VII', tp: '3', title: 'SQL: definición de datos', stop: 'DDL', blurb: 'componentes de SQL, tipos, CREATE TABLE, restricciones, integridad referencial, ALTER, DROP, índices y vistas' },
  { id: 'm11', unit: 'p2', tema: 'VII', tp: '3', title: 'SQL: consultas', stop: 'SELECT', blurb: 'SELECT, WHERE, BETWEEN, IN, LIKE, NULL, agregados, GROUP BY, HAVING, ORDER BY y práctica progresiva' },
  { id: 'm12', unit: 'p2', tema: 'VII', tp: '3', title: 'SQL: combinaciones y subconsultas', stop: 'JOIN', blurb: 'JOIN interno y externo, autocombinación, subconsultas, EXISTS, división, INSERT, UPDATE, DELETE y optimización' },
  { id: 'm13', unit: 'p2', tema: 'VIII', tp: '4', title: 'Seguridad en bases de datos', stop: 'Seguridad', blurb: 'amenazas, contramedidas, DAC, MAC y roles, GRANT y REVOKE, cifrado, inyección SQL y auditoría' },
  { id: 'm14', unit: 'p2', tema: 'IX', tp: '4', title: 'Transacciones y concurrencia', stop: 'ACID', blurb: 'ACID, estados, problemas de concurrencia, bloqueos, 2PL, interbloqueo, aislamiento, MVCC y recuperación' },
  { id: 'm15', unit: 'p2', tema: 'IX', tp: '5', title: 'Bases de datos NoSQL', stop: 'NoSQL', blurb: 'documentos, clave-valor, columnas, grafos, CAP, BASE y persistencia políglota' },
];
