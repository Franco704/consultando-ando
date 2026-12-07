# Consultando Ando

Guía de estudio de **Gestión de Datos (UTN-FRT)**, con un motor SQL de verdad en el navegador: SQLite compilado a WebAssembly (sql.js), cargado desde cdnjs solo cuando hace falta.

- **Primer parcial** (Unidades I a V, TP 0 a TP 2): archivos y organizaciones, hash y colisiones, índices, árboles AVL, B y B+, bases de datos y SGBD, esquemas y modelos de datos, jerarquía de memoria y RAID, modelo Entidad-Relación, modelo relacional y pasaje, y álgebra relacional.
- **Segundo parcial** (Unidades VI a IX, TP 2 a TP 5): normalización (1FN a FNBC, 4FN, 5FN y DK/NF), SQL (DDL, consultas, JOIN, subconsultas, división y DML), seguridad (GRANT y REVOKE, inyección SQL, auditoría), transacciones (ACID, concurrencia, bloqueos, 2PL, interbloqueo, aislamiento, MVCC y recuperación) y NoSQL.
- **42 lecciones** armadas desde las diapositivas de la cátedra, los TP y la bibliografía (Silberschatz, Connolly-Begg, Rovarini-De la Vega, Elmasri-Navathe, Kroenke), con **214 preguntas**, cuestionario por módulo, simulacro por parcial, repaso de las falladas y fichas para memorizar.
- **Consola SQL** (`#/consola`) con tres bases: **biblioteca** (la práctica de SQL de la cátedra), **empresa** (el esquema de los TP 2 y 3) y **películas** (para la práctica progresiva).
- **Laboratorios**: ejercicios SQL corregidos automáticamente contra la solución, archivo hash con desborde encadenado, árboles AVL y B paso a paso, álgebra relacional sobre relaciones reales, dependencias funcionales (clausura, claves candidatas y forma normal), cronogramas de transacciones concurrentes, inyección SQL contra un login real, diagramas E-R en notación de Chen y calculadoras de bloques, accesos y RAID.
- **Parciales y finales modelo** (`#/parciales`): 6 exámenes con el formato de la cátedra, armados a partir de los TP porque no hay parciales reales en el material. Cada consigna está resuelta en su lección.
- **Integral** de dificultad máxima: 39 preguntas que cruzan unidades y 3 casos prácticos, con reloj de 90 minutos.
- **Proyectos** (`#/proyectos`): 7 trabajos guiados por hitos, de la cartilla de 34 ejercicios de modelado y la biblioteca de punta a punta al integrador FitChain (TP 5).

El reparto de unidades entre parciales sigue a los TP (I a V en el primero, VI a IX en el segundo): la presentación de la materia no lo especifica.

No necesita instalación ni compilación: es HTML, CSS y JavaScript con módulos ES. Como los navegadores no cargan módulos desde `file://`, levantá un servidor estático en la carpeta (`python3 -m http.server`) y abrí `http://localhost:8000`. La consola y los laboratorios de SQL necesitan internet la primera vez, para descargar el motor. El progreso se guarda en el navegador de cada persona (claves `bd-*`).

Pruebas: `npm test` (Node 22 o superior). Carga todo el temario y valida lecciones, preguntas, laboratorios, exámenes, fichas y proyectos; ejecuta en SQLite (`node:sqlite`) cada solución de los laboratorios de SQL contra su base; y prueba los algoritmos de los laboratorios (álgebra, hash, AVL, árbol B y dependencias) con los ejemplos de las diapositivas y del TP 0.

## Agradecimientos

A **Juana Vicente**, que compartió sus apuntes de clase y su resumen de la cursada 2026 (página *Apuntes*, `#/apuntes`; los PDF están en `apuntes/`).

A **Daniel Escalante** (3K3), que compartió sus apuntes, sus notas de clase y el material de la materia. Con ese material se sumaron la lección de antipatrones (EAV, tabla única de referencias, tabla dios y desnormalización prematura), la de jerarquías, tablas de referencia y criterios de diseño de la cátedra, la normalización de la planilla de médicos que resolvió su grupo, la cartilla de 34 ejercicios de modelado basada en *Data Modeling by Example* de Barry Williams, la práctica progresiva con la base de películas (de la presentación de SQLBolt de RollingCode School), las consignas SQL del TFI y varios agregados: las reglas de Codd, el renombre ρ, el push-down, OLTP contra OLAP y las bases vectoriales. También al grupo de Francisco Miguel Pérez y Florencia Noelia Pérez (3K2), cuyo TFI se tomó como referencia para las consignas finales.

## Cómo está organizado

La estructura cuenta de qué trata la materia (arquitectura *screaming*):

```
index.html            armazón: barra, índice, dock inferior en móvil
src/main.js           raíz de composición: rutas por hash y vistas
src/temario/          lecciones por parcial (primer-parcial/, segundo-parcial/), catálogo, ayudantes de redacción e índice
src/datos/            las bases de la consola: biblioteca, empresa y películas (scripts SQL)
src/motor/            SQLite en el navegador y los algoritmos: álgebra, hash, árboles, dependencias
src/laboratorios/     laboratorios genéricos, de SQL y de estructuras
src/diagramas/        diagramas Entidad-Relación en notación de Chen (SVG)
src/examenes/         parciales y finales modelo, e integral
src/proyectos/        proyectos guiados por hitos
src/estudio/          progreso, preguntas, fichas y otras guías
src/vistas/           inicio, lección, cuestionarios, recursos, consola y proyectos
src/animaciones/      glifo de cada módulo y pantalla de entrada
src/ui/ src/nucleo/   armazón e íconos; DOM, almacenamiento y rutas
styles/               tokens, base, armazón, contenido, estudio, laboratorios y vistas
```

El diseño es *mobile-first*: en el celular todo se alcanza desde el dock (Inicio, Índice, Consola, Parciales, Repasar) y el cajón; desde 1024 px el índice queda fijo, y desde 1280 px aparece el riel con las secciones de la lección. La identidad toma el papel continuo de los listados de impresora (bandas verdes, perforaciones de arrastre), con IBM Plex porque SQL y el modelo relacional nacieron en IBM.

## Datos de la biblioteca

La práctica de SQL de la cátedra tiene algunos datos inconsistentes; en `src/datos/biblioteca.js` se corrigieron y se anotaron: el ejemplar 22 repetido, la fila (234, 13) repetida en LIBRO_AUTOR, la fila (5, 18) que apunta a un libro inexistente, y las editoriales, que el enunciado no trae.

## También probá

### 1.er año

- [Proyectando Ando](https://franco704.github.io/proyectando-ando/): Álgebra y Geometría Analítica ([repositorio](https://github.com/Franco704/proyectando-ando))
- [Programando Ando](https://franco704.github.io/programando-ando/): Algoritmos y Estructuras de Datos ([repositorio](https://github.com/Franco704/programando-ando))

### 2.º año

- [Integrando Ando](https://franco704.github.io/integrando-ando/): Análisis Matemático II ([repositorio](https://github.com/Franco704/integrando-ando))
- [Operando Ando](https://franco704.github.io/operando-ando/): Sistemas Operativos ([repositorio](https://github.com/Franco704/operando-ando))
- [Induciendo Ando](https://franco704.github.io/induciendo-ando/): Física II ([repositorio](https://github.com/Franco704/induciendo-ando))

### 3.er año

- [Backeando Ando](https://franco704.github.io/backeando-ando/): Desarrollo de Software, backend ([repositorio](https://github.com/Franco704/backeando-ando))
- [Fronteando Ando](https://franco704.github.io/fronteando-ando/): Desarrollo de Software, frontend ([repositorio](https://github.com/Franco704/fronteando-ando))
- [Diseñando Ando](https://franco704.github.io/disenando-ando/): Diseño de Sistemas de Información ([repositorio](https://github.com/Franco704/disenando-ando))
- [Iterando Ando](https://franco704.github.io/iterando-ando/): Matemática Superior ([repositorio](https://github.com/Franco704/iterando-ando))
- [Modulando Ando](https://franco704.github.io/modulando-ando/): Comunicación de Datos ([repositorio](https://github.com/Franco704/modulando-ando))
- [Probando Ando](https://franco704.github.io/probando-ando/): Probabilidad y Estadística ([repositorio](https://github.com/Franco704/probando-ando))
- [Economizando Ando](https://franco704.github.io/economizando-ando/): Economía ([repositorio](https://github.com/Franco704/economizando-ando))
