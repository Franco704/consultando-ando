/* Laboratorios con SQLite real: ejercicio de consulta con corrección automática e inyección SQL. */
import { esc } from '../nucleo/dom.js';
import { BASES, crearBase, ejecutar, mismoResultado, ordena } from '../motor/sqlite.js';
export const LS = {};

const nulo = '<span class="nulo">NULL</span>';
// Resultado como listado de papel continuo (filas alternadas), con tope para no colgar la página
export function tablaResultado({ columns, values }, tope = 200) {
  const filas = values.slice(0, tope).map((r) => `<tr>${r.map((v) => `<td${typeof v === 'number' ? ' class="num"' : ''}>${v === null ? nulo : esc(v)}</td>`).join('')}</tr>`).join('');
  return `<div class="table-wrap"><table class="listado"><thead><tr>${columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table></div>
    <p class="res-pie">${values.length} ${values.length === 1 ? 'fila' : 'filas'}${values.length > tope ? `, se muestran las primeras ${tope}` : ''}</p>`;
}

// Salida de una ejecución: el último conjunto de resultados, o cuántas filas cambiaron, o el error
export function pintarSalida(salida, r) {
  if (r.error) { salida.innerHTML = `<p class="res-error" role="alert">${esc(r.error)}</p>`; return; }
  const ult = r.resultados.at(-1);
  salida.innerHTML = ult ? tablaResultado(ult) : `<p class="res-ok">Sentencia ejecutada. ${r.cambios} ${r.cambios === 1 ? 'fila afectada' : 'filas afectadas'}.</p>`;
}

// Esquema de la base leído del propio motor: columnas, clave primaria y claves foráneas
export function esquemaHTML(db, tablas) {
  return `<ul class="esquema">${tablas.map((t) => {
    const cols = db.exec(`PRAGMA table_info(${t})`)[0]?.values || [];
    const fks = Object.fromEntries((db.exec(`PRAGMA foreign_key_list(${t})`)[0]?.values || []).map((f) => [f[3], f[2]]));
    return `<li><code>${t}(${cols.map((c) => `${c[5] ? `<span class="pk">${c[1]}</span>` : fks[c[1]] ? `<span class="fk">${c[1]}</span>` : c[1]}${fks[c[1]] ? `→${fks[c[1]]}` : ''}`).join(', ')})</code></li>`;
  }).join('')}</ul>`;
}

// Editor: textarea con Ctrl+Enter para ejecutar y Tab que inserta espacios
export function editor(area, alEjecutar) {
  area.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); alEjecutar(); }
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); area.setRangeText('  ', area.selectionStart, area.selectionEnd, 'end'); }
  });
}

/* Ejercicio de SQL corregido contra la solución.
   cfg: { base, consigna, inicial?, solucion, verificar? (SELECT que compara el estado tras un INSERT/UPDATE/DELETE), preparar? } */
LS.sql = (el, cfg) => {
  const base = BASES[cfg.base];
  el.innerHTML = `
    ${cfg.consigna ? `<div class="sqlx-consigna">${cfg.consigna}</div>` : ''}
    <details class="sqlx-esquema"><summary>Esquema de la base ${base ? base.nombre.toLowerCase() : ''}</summary><div class="sqlx-esq">Se carga al abrir.</div></details>
    <textarea class="sqlx-editor" aria-label="Tu consulta SQL" spellcheck="false" autocapitalize="off" rows="${Math.max(4, (cfg.inicial || '').split('\n').length + 1)}">${esc(cfg.inicial || '')}</textarea>
    <div class="lab-row">
      <button class="btn sm primary" type="button" data-act="run">Ejecutar</button>
      ${cfg.solucion ? '<button class="btn sm" type="button" data-act="sol">Ver la solución</button>' : ''}
      <button class="btn sm" type="button" data-act="reset">Restaurar la base</button>
      <span class="lab-score" aria-live="polite"></span>
    </div>
    <p class="atajo">Ctrl + Enter también ejecuta.</p>
    <div class="sqlx-salida" aria-live="polite"></div>
    <div class="sqlx-sol" hidden></div>`;
  const area = el.querySelector('textarea'), salida = el.querySelector('.sqlx-salida'), score = el.querySelector('.lab-score');
  let db = null;
  const nueva = async () => { const d = await crearBase(cfg.base); if (cfg.preparar) d.exec(cfg.preparar); return d; };
  const asegurar = async () => {
    if (db) return db;
    salida.innerHTML = '<p class="res-cargando">Cargando el motor SQL (SQLite) por única vez…</p>';
    try { db = await nueva(); salida.innerHTML = ''; return db; } catch (e) { salida.innerHTML = `<p class="res-error" role="alert">${esc(e.message)}</p>`; return null; }
  };
  const correr = async () => {
    if (!(await asegurar())) return;
    const r = ejecutar(db, area.value);
    pintarSalida(salida, r);
    if (!cfg.solucion || r.error) { score.innerHTML = ''; return; }
    const ref = await nueva();
    const esperado = ejecutar(ref, cfg.solucion);
    let veredicto;
    if (cfg.verificar) veredicto = mismoResultado(ejecutar(db, cfg.verificar).resultados?.[0] ?? { columns: [], values: [] }, ejecutar(ref, cfg.verificar).resultados?.[0] ?? { columns: [], values: [] }, false);
    else veredicto = mismoResultado(r.resultados.at(-1), esperado.resultados.at(-1), ordena(cfg.solucion));
    ref.close();
    score.innerHTML = veredicto.ok ? '<span class="chip ok">Correcta: devuelve lo mismo que la solución</span>' : `<span class="chip warn">Todavía no. ${esc(veredicto.motivo)}</span>`;
  };
  editor(area, correr);
  el.querySelector('.sqlx-esquema').addEventListener('toggle', async (e) => {
    if (!e.target.open || !(await asegurar())) return;
    el.querySelector('.sqlx-esq').innerHTML = esquemaHTML(db, base ? base.tablas : db.exec("SELECT name FROM sqlite_master WHERE type = 'table'")[0].values.map((v) => v[0]));
  });
  el.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-act]')?.dataset.act;
    if (a === 'run') correr();
    if (a === 'reset') { db?.close(); db = null; if (await asegurar()) salida.innerHTML = '<p class="res-ok">La base volvió a sus datos originales.</p>'; score.innerHTML = ''; }
    if (a === 'sol') {
      const s = el.querySelector('.sqlx-sol');
      s.hidden = !s.hidden;
      s.innerHTML = `<pre class="code" data-lang="sql">${esc(cfg.solucion)}</pre>${cfg.explicacion ? `<p>${cfg.explicacion}</p>` : ''}<button class="btn sm" type="button" data-act="usar">Copiar al editor</button>`;
      e.target.textContent = s.hidden ? 'Ver la solución' : 'Ocultar la solución';
    }
    if (a === 'usar') { area.value = cfg.solucion; area.focus(); }
  });
};

/* Inyección SQL: el mismo login armado concatenando texto o con parámetros. */
const BASE_LOGIN = `
CREATE TABLE usuarios (usuario TEXT PRIMARY KEY, clave TEXT NOT NULL, rol TEXT NOT NULL);
INSERT INTO usuarios VALUES ('admin', 'Xk9#pL2q', 'administrador'), ('mgarcia', 'invierno25', 'vendedor'), ('jlopez', 'tucuman81', 'cajero');
CREATE TABLE tarjetas (titular TEXT, numero TEXT, vence TEXT);
INSERT INTO tarjetas VALUES ('María García', '4509 9535 6623 3704', '08/27'), ('Juan López', '5031 7557 3453 0604', '11/26');`;
const ATAQUES = [
  ['Saltear el login', "admin' --", 'cualquiera', 'El comentario -- anula el resto de la condición: la clave nunca se compara.'],
  ['Entrar sin usuario', "' OR '1'='1", "' OR '1'='1", "La condición queda «... OR '1'='1'», que es verdadera para todas las filas."],
  ['Robar otra tabla', "' UNION SELECT titular, numero FROM tarjetas --", 'x', 'UNION agrega las filas de otra tabla con el mismo grado: el atacante lee las tarjetas.'],
  ['Borrar la tabla', "x'; DROP TABLE usuarios; --", 'x', 'El punto y coma cierra la consulta y agrega una sentencia nueva que destruye la tabla.'],
];
LS.inyeccion = (el) => {
  el.innerHTML = `
    <div class="iny-form">
      <label>Usuario<input type="text" data-k="u" value="mgarcia" autocomplete="off" spellcheck="false"></label>
      <label>Clave<input type="text" data-k="p" value="invierno25" autocomplete="off" spellcheck="false"></label>
    </div>
    <fieldset class="iny-modo"><legend>Cómo arma la consulta la aplicación</legend>
      <label><input type="radio" name="modo-${Math.random().toString(36).slice(2, 7)}" value="concat" checked> Concatenando el texto (vulnerable)</label>
      <label><input type="radio" name="modo-x" value="param"> Con parámetros (prepared statement)</label>
    </fieldset>
    <p class="iny-ataques">Probá un ataque: ${ATAQUES.map(([t], i) => `<button class="btn sm" type="button" data-atq="${i}">${t}</button>`).join('')}</p>
    <div class="lab-row"><button class="btn sm primary" type="button" data-act="login">Iniciar sesión</button><button class="btn sm" type="button" data-act="reset">Restaurar la base</button></div>
    <pre class="code iny-sql" data-lang="sql"></pre>
    <div class="iny-res" aria-live="polite"></div>`;
  // Los dos radios forman un solo grupo
  const radios = el.querySelectorAll('.iny-modo input');
  radios[1].name = radios[0].name;
  const u = el.querySelector('[data-k="u"]'), p = el.querySelector('[data-k="p"]'), res = el.querySelector('.iny-res'), ver = el.querySelector('.iny-sql');
  let db = null, porque = '';
  const modo = () => el.querySelector('.iny-modo input:checked').value;
  const consulta = () => (modo() === 'concat'
    ? `SELECT usuario, rol FROM usuarios WHERE usuario = '${u.value}' AND clave = '${p.value}'`
    : 'SELECT usuario, rol FROM usuarios WHERE usuario = ? AND clave = ?');
  const mostrar = () => { ver.textContent = modo() === 'concat' ? consulta() : `${consulta()}\n-- parámetros: ['${u.value}', '${p.value}'] (viajan como datos, nunca como código)`; };
  el.addEventListener('input', () => { porque = ''; mostrar(); });
  el.addEventListener('change', mostrar);
  el.addEventListener('click', async (e) => {
    const atq = e.target.closest('[data-atq]');
    if (atq) { const [, uu, pp, why] = ATAQUES[+atq.dataset.atq]; u.value = uu; p.value = pp; porque = why; mostrar(); return; }
    const a = e.target.closest('[data-act]')?.dataset.act;
    if (!a) return;
    try { if (!db || a === 'reset') { db?.close(); db = await crearBase(BASE_LOGIN); } }
    catch (err) { res.innerHTML = `<p class="res-error" role="alert">${esc(err.message)}</p>`; return; }
    if (a === 'reset') { res.innerHTML = '<p class="res-ok">La base volvió a tener sus tablas y datos.</p>'; return; }
    let r;
    try { r = modo() === 'concat' ? db.exec(consulta()) : db.exec(consulta(), [u.value, p.value]); }
    catch (err) { res.innerHTML = `<p class="res-error">Error de SQL: ${esc(err.message)}. Un error así ya le da pistas al atacante sobre la consulta.</p>`; return; }
    const filas = r[0]?.values || [];
    const existe = db.exec("SELECT name FROM sqlite_master WHERE name = 'usuarios'").length > 0;
    res.innerHTML = `${filas.length ? `<p class="res-error"><strong>Acceso concedido</strong> como ${esc(filas[0][0])} (${esc(filas[0][1])}).</p>${tablaResultado(r[0])}` : '<p class="res-ok"><strong>Acceso denegado.</strong> Usuario o clave incorrectos.</p>'}
      ${existe ? '' : '<p class="res-error"><strong>La tabla usuarios ya no existe.</strong> El atacante la borró. Tocá «Restaurar la base».</p>'}
      ${porque && modo() === 'concat' ? `<p class="iny-porque">${porque}</p>` : ''}
      ${porque && modo() === 'param' ? '<p class="iny-porque">Con parámetros, el texto del ataque se compara como un nombre de usuario literal: no existe nadie que se llame así, y no se ejecuta nada.</p>' : ''}`;
  });
  mostrar();
};
