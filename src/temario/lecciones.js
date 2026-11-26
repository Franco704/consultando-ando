// Las lecciones de cada tema, en orden de cursada. Los exámenes modelo (src/examenes/) suman ejercicios a estas mismas lecciones.
import archivos from './primer-parcial/archivos-y-organizaciones.js';
import indices from './primer-parcial/indices-y-arboles.js';
import sgbd from './primer-parcial/bases-de-datos-y-sgbd.js';
import almacenamiento from './primer-parcial/almacenamiento-fisico.js';
import er from './primer-parcial/modelo-entidad-relacion.js';
import relacional from './primer-parcial/modelo-relacional.js';
import algebra from './primer-parcial/algebra-relacional.js';
import normalizacion from './segundo-parcial/normalizacion.js';
import fnbc from './segundo-parcial/fnbc-y-superiores.js';
import ddl from './segundo-parcial/sql-ddl.js';
import consultas from './segundo-parcial/sql-consultas.js';
import joins from './segundo-parcial/sql-joins-y-subconsultas.js';
import seguridad from './segundo-parcial/seguridad.js';
import transacciones from './segundo-parcial/transacciones.js';
import nosql from './segundo-parcial/nosql.js';

export const LESSONS = [archivos, indices, sgbd, almacenamiento, er, relacional, algebra, normalizacion, fnbc, ddl, consultas, joins, seguridad, transacciones, nosql].flat();
