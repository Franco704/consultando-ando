/* Motor SQL real en el navegador: SQLite compilado a WebAssembly (sql.js), cargado desde cdnjs solo cuando
   un laboratorio o la consola lo necesitan. Cada base se crea en memoria a partir de su script: recargar la deja como nueva. */
import { BIBLIOTECA } from '../datos/biblioteca.js';
import { EMPRESA } from '../datos/empresa.js';
import { PELICULAS } from '../datos/peliculas.js';

const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0';
export const BASES = { biblioteca: BIBLIOTECA, empresa: EMPRESA, peliculas: PELICULAS };

let motor = null;
export function cargarMotor() {
  motor ||= new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = `${CDN}/sql-wasm.js`;
    s.onload = () => window.initSqlJs({ locateFile: (f) => `${CDN}/${f}` }).then(ok, mal);
    s.onerror = () => { motor = null; mal(new Error('No se pudo descargar el motor SQL. Revisá la conexión y volvé a intentar.')); };
    document.head.append(s);
  });
  return motor;
}

// Base nueva en memoria con los datos de ejemplo (id = 'biblioteca' | 'empresa' | script SQL propio)
export async function crearBase(id) {
  const SQL = await cargarMotor();
  const db = new SQL.Database();
  db.exec(BASES[id]?.sql ?? id);
  return db;
}

// Ejecuta una o varias sentencias. Devuelve { resultados: [{ columns, values }], cambios } o { error }
export function ejecutar(db, texto) {
  try {
    const resultados = db.exec(texto);
    return { resultados, cambios: db.getRowsModified() };
  } catch (e) {
    return { error: traducir(e.message) };
  }
}

// Los errores de SQLite en inglés, con una pista en castellano para los más comunes
const PISTAS = [
  [/no such table: (\S+)/, (m) => `No existe la tabla «${m[1]}». Mirá el esquema: los nombres van en minúscula y con guion bajo.`],
  [/no such column: (\S+)/, (m) => `No existe la columna «${m[1]}». Revisá el nombre o el alias de la tabla.`],
  [/ambiguous column name: (\S+)/, (m) => `La columna «${m[1]}» está en más de una tabla: anteponé el alias (por ejemplo, l.${m[1].split('.').pop()}).`],
  [/syntax error/, () => 'Error de sintaxis: revisá comas, paréntesis y comillas simples para los textos.'],
  [/FOREIGN KEY constraint failed/, () => 'Se violó la integridad referencial: la clave foránea apunta a una fila que no existe, o hay filas hijas que dependen de esta.'],
  [/UNIQUE constraint failed: (\S+)/, (m) => `Valor repetido en «${m[1]}», que es clave o UNIQUE.`],
  [/NOT NULL constraint failed: (\S+)/, (m) => `«${m[1]}» no admite NULL.`],
  [/CHECK constraint failed/, () => 'El valor no cumple una restricción CHECK de la tabla.'],
  [/misuse of aggregate/, () => 'Función de agregado mal usada: no puede ir en WHERE; para filtrar grupos usá HAVING.'],
  [/incomplete input/, () => 'La sentencia quedó incompleta: falta cerrar un paréntesis o una comilla.'],
];
export function traducir(msg) {
  for (const [re, f] of PISTAS) { const m = msg.match(re); if (m) return `${f(m)} (${msg})`; }
  return msg;
}

// Compara dos resultados como relaciones: mismas columnas en cantidad y mismas filas.
// El orden de las filas importa solo si la consulta esperada ordena (ORDER BY).
export function mismoResultado(obtenido, esperado, conOrden) {
  if (!obtenido || !esperado) return { ok: false, motivo: 'La consulta no devolvió filas.' };
  if (obtenido.columns.length !== esperado.columns.length) return { ok: false, motivo: `Devolvés ${obtenido.columns.length} columnas y se esperan ${esperado.columns.length} (${esperado.columns.join(', ')}).` };
  const fila = (r) => JSON.stringify(r.map((v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)));
  const a = obtenido.values.map(fila), b = esperado.values.map(fila);
  if (a.length !== b.length) return { ok: false, motivo: `Devolvés ${a.length} filas y se esperan ${b.length}.` };
  const mismas = [...a].sort().join('\n') === [...b].sort().join('\n');
  if (!mismas) return { ok: false, motivo: 'Hay filas distintas de las esperadas.' };
  if (conOrden && a.some((x, i) => x !== b[i])) return { ok: false, motivo: 'Las filas son las correctas, pero el orden no.' };
  return { ok: true };
}
export const ordena = (q) => /\border\s+by\b/i.test(q);
