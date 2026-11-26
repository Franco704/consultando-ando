/* Laboratorios de estructuras y teoría: álgebra relacional, archivo hash, árboles AVL y B, dependencias funcionales
   y cronogramas de transacciones concurrentes. La lógica vive en src/motor/ (probada en tests/motor.test.js). */
import { esc } from '../nucleo/dom.js';
import { crearHash, FUNCIONES } from '../motor/hash.js';
import { insertarAVL, insertarB } from '../motor/arboles.js';
import { clausura, diagnosticar } from '../motor/dependencias.js';
export const LD = {};

const nulo = '<span class="nulo">NULL</span>';
const relacion = (nombre, R, anim) => `<figure class="rel${anim ? ' anim' : ''}"><figcaption>${nombre}</figcaption><div class="table-wrap"><table class="listado">
  <thead><tr>${R.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${R.rows.map((r, i) => `<tr style="--i:${i}">${r.map((v) => `<td>${v === null ? nulo : esc(v)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${R.cols.length}" class="vacia">Relación vacía</td></tr>`}</tbody></table></div></figure>`;

/* Álgebra relacional: operandos a la vista y un botón por operación.
   cfg: { relaciones: { NOMBRE: { cols, rows } }, ops: [{ label, expr, f: (R) => relación, sql?, nota? }] } */
LD.algebra = (el, cfg) => {
  el.innerHTML = `<div class="alg-operandos">${Object.entries(cfg.relaciones).map(([n, R]) => relacion(n, R)).join('')}</div>
    <p class="alg-elegi">Elegí una operación:</p>
    <div class="alg-ops">${cfg.ops.map((o, i) => `<button class="btn sm" type="button" data-op="${i}">${o.label}</button>`).join('')}</div>
    <div class="alg-res" aria-live="polite"></div>`;
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-op]');
    if (!b) return;
    el.querySelectorAll('[data-op]').forEach((x) => x.toggleAttribute('aria-pressed', x === b));
    const o = cfg.ops[+b.dataset.op];
    let R;
    try { R = o.f(cfg.relaciones); } catch (err) { el.querySelector('.alg-res').innerHTML = `<p class="res-error">${esc(err.message)}</p>`; return; }
    el.querySelector('.alg-res').innerHTML = `<p class="alg-expr">${o.expr}</p>${relacion('Resultado', R, true)}
      <p class="res-pie">Grado ${R.cols.length}, cardinalidad ${R.rows.length}.</p>
      ${o.nota ? `<p class="alg-nota">${o.nota}</p>` : ''}${o.sql ? `<pre class="code" data-lang="sql">${esc(o.sql)}</pre>` : ''}`;
  });
};

/* Archivo hash con desborde encadenado.
   cfg: { claves, B, capacidad, funcion, despues?: [['eliminar', x] | ['insertar', x] | ['modificar', x, y]] } */
LD.hash = (el, cfg) => {
  let h, i, log;
  const F = FUNCIONES[cfg.funcion];
  const reiniciar = () => { h = crearHash(cfg.B, cfg.capacidad, cfg.funcion); i = 0; log = 'Archivo vacío. Insertá las claves en orden.'; };
  const dibujar = (ultima) => {
    const sig = cfg.claves[i];
    el.querySelector('.hash-cubetas').innerHTML = h.cubetas.map((cad, k) => `<li><span class="hash-n">${k}</span><span class="hash-cadena">${cad.map((bl, j) => `${j ? '<span class="hash-flecha" aria-label="desborde">→</span>' : ''}<span class="hash-bloque${j ? ' desborde' : ''}">${Array.from({ length: cfg.capacidad }, (_, s) => `<span class="hash-slot${bl[s] === ultima ? ' nuevo' : ''}">${bl[s] ? esc(bl[s]) : ''}</span>`).join('')}</span>`).join('')}</span></li>`).join('');
    el.querySelector('.hash-log').innerHTML = log;
    el.querySelector('.hash-est').textContent = `Colisiones: ${h.colisiones}. Bloques de desborde: ${h.desbordes}.`;
    const bs = el.querySelector('[data-act="sig"]');
    bs.disabled = i >= cfg.claves.length;
    bs.textContent = sig ? `Insertar ${sig}` : 'Ya están todas';
    el.querySelector('.hash-despues').hidden = i < cfg.claves.length || !cfg.despues;
  };
  const insertar = (x) => {
    const r = h.insertar(x);
    log = r.repetida ? `${esc(x)} ya está en la cubeta ${r.h}.` : `h(${esc(x)}): ${F.detalle(x, cfg.B)}. ${r.desborda ? `La cubeta ${r.h} está llena: se encadena un bloque de desborde.` : r.colision ? `Colisión: la cubeta ${r.h} ya tenía registros sinónimos, pero queda lugar.` : `La cubeta ${r.h} estaba vacía.`}`;
    return x;
  };
  el.innerHTML = `<p class="hash-fn">h(x) = ${F.nombre}, con B = ${cfg.B} cubetas de ${cfg.capacidad} ${cfg.capacidad === 1 ? 'ranura' : 'ranuras'}.</p>
    <div class="lab-row"><button class="btn sm primary" type="button" data-act="sig"></button><button class="btn sm" type="button" data-act="todas">Insertar todas</button><button class="btn sm" type="button" data-act="reset">Reiniciar</button></div>
    <div class="lab-row hash-despues" hidden>${(cfg.despues || []).map(([op, x, y], k) => `<button class="btn sm" type="button" data-d="${k}">${op === 'eliminar' ? `Eliminar ${x}` : op === 'insertar' ? `Agregar ${x}` : `Cambiar ${x} por ${y}`}</button>`).join('')}</div>
    <form class="lab-row hash-libre"><label>Otra clave <input type="text" required autocomplete="off"></label><button class="btn sm" type="submit">Insertar</button><button class="btn sm" type="button" data-act="buscar">Buscar</button></form>
    <p class="hash-log" aria-live="polite"></p>
    <ol class="hash-cubetas" start="0"></ol>
    <p class="hash-est"></p>`;
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]')?.dataset.act, d = e.target.closest('[data-d]');
    let ultima;
    if (a === 'sig' && i < cfg.claves.length) ultima = insertar(cfg.claves[i++]);
    if (a === 'todas') { while (i < cfg.claves.length) insertar(cfg.claves[i++]); log = `Se insertaron las ${cfg.claves.length} claves. Mirá cómo quedó la distribución: una buena función hash reparte parejo.`; }
    if (a === 'reset') reiniciar();
    if (a === 'buscar') {
      const x = el.querySelector('.hash-libre input').value.trim().toUpperCase();
      if (!x) return;
      const r = h.buscar(x);
      log = `Buscar ${esc(x)}: h = ${r.h}. ${r.esta ? `Está; se encontró en ${r.accesos} ${r.accesos === 1 ? 'acceso' : 'accesos'} a bloque.` : `No está; se leyeron ${r.accesos} ${r.accesos === 1 ? 'bloque' : 'bloques'} de la cadena para confirmarlo.`}`;
    }
    if (d) {
      const [op, x, y] = cfg.despues[+d.dataset.d];
      if (op === 'eliminar') { const r = h.eliminar(x); log = r.falta ? `${x} no está.` : `Baja de ${x} en la cubeta ${r.h}: su ranura queda libre para el próximo sinónimo.`; }
      if (op === 'insertar') ultima = insertar(x);
      if (op === 'modificar') { const r = h.eliminar(x); ultima = insertar(y); log = `Modificar la clave es una baja más un alta: ${x} sale de la cubeta ${r.h} y ${log}`; }
      d.disabled = true;
    }
    if (a || d) dibujar(ultima);
  });
  el.querySelector('.hash-libre').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = e.target.querySelector('input'), x = inp.value.trim().toUpperCase();
    const numerica = ['modulo', 'ultimos2'].includes(cfg.funcion);
    if (numerica ? !/^\d+$/.test(x) : !/\p{L}/u.test(x)) { log = numerica ? 'Esta función necesita una clave numérica.' : 'Esta función necesita una clave con letras.'; dibujar(); return; }
    dibujar(insertar(x)); inp.value = '';
  });
  reiniciar(); dibujar();
};

/* Árbol AVL o B, inserción paso a paso. cfg: { tipo: 'avl' | 'b', orden?, claves } */
function svgArbol(raiz, tipo) {
  if (!raiz || (tipo === 'b' && !raiz.claves.length)) return '<p class="vacia">Índice vacío.</p>';
  const W = [], nodos = [], aristas = [];
  const ancho = (n) => (tipo === 'b' ? n.claves.length * 30 + 10 : 40);
  let x = 10;
  const ubicar = (n, d) => {
    const hijos = tipo === 'b' ? n.hijos : [n.izq, n.der].filter(Boolean);
    let cx;
    if (!hijos.length) { cx = x + ancho(n) / 2; x += ancho(n) + 14; }
    else {
      if (tipo === 'avl' && n.izq === null) { x += 26; }
      const cs = hijos.map((c) => ubicar(c, d + 1));
      if (tipo === 'avl' && n.der === null) { x += 26; }
      cx = (cs[0].cx + cs.at(-1).cx) / 2;
      cs.forEach((c) => aristas.push([cx, d, c.cx, d + 1]));
    }
    const nd = { n, d, cx };
    nodos.push(nd);
    W.push(cx + ancho(n) / 2);
    return nd;
  };
  ubicar(raiz, 0);
  const prof = Math.max(...nodos.map((n) => n.d)) + 1;
  const w = Math.max(...W) + 10, hh = prof * 70 + 10, Y = (d) => 14 + d * 70;
  return `<svg class="arbol" viewBox="0 0 ${w} ${hh}" style="max-width:${w}px" role="img" aria-label="Árbol ${tipo === 'b' ? 'B' : 'AVL'} con ${nodos.length} nodos y ${prof} niveles">
    ${aristas.map(([x1, d1, x2, d2]) => `<line x1="${x1}" y1="${Y(d1) + 28}" x2="${x2}" y2="${Y(d2)}" class="ar-l"/>`).join('')}
    ${nodos.map(({ n, d, cx }) => (tipo === 'b'
      ? `<g><rect x="${cx - ancho(n) / 2}" y="${Y(d)}" width="${ancho(n)}" height="28" rx="3" class="ar-n"/>${n.claves.map((k, j) => `<text x="${cx - ancho(n) / 2 + 20 + j * 30}" y="${Y(d) + 19}" class="ar-t">${k}</text>${j ? `<line x1="${cx - ancho(n) / 2 + 5 + j * 30}" y1="${Y(d) + 4}" x2="${cx - ancho(n) / 2 + 5 + j * 30}" y2="${Y(d) + 24}" class="ar-sep"/>` : ''}`).join('')}</g>`
      : `<g><circle cx="${cx}" cy="${Y(d) + 14}" r="17" class="ar-n"/><text x="${cx}" y="${Y(d) + 19}" class="ar-t">${n.k}</text><text x="${cx + 21}" y="${Y(d) + 4}" class="ar-fb">${(n.izq ? n.izq.h : 0) - (n.der ? n.der.h : 0)}</text></g>`)).join('')}
  </svg>`;
}
LD.arbol = (el, cfg) => {
  let raiz = null, i = 0, texto = '', orden = cfg.orden || 3;
  const insertar = (k) => { const r = cfg.tipo === 'b' ? insertarB(raiz, k, orden) : insertarAVL(raiz, k); raiz = r.raiz; texto = `Insertar ${k}: ${r.texto}`; };
  el.innerHTML = `
    ${cfg.tipo === 'b' ? `<label class="arbol-orden">Orden m del árbol <select>${[3, 4, 5].map((m) => `<option ${m === orden ? 'selected' : ''}>${m}</option>`).join('')}</select> <small>(hasta m − 1 claves y m hijos por nodo)</small></label>` : '<p class="arbol-ayuda">El número chico junto a cada nodo es su factor de balance: altura izquierda menos altura derecha. Si llega a +2 o −2, hay rotación.</p>'}
    <p class="arbol-cola">Secuencia: ${cfg.claves.map((k, j) => `<span class="chip" data-j="${j}">${k}</span>`).join(' ')}</p>
    <div class="lab-row"><button class="btn sm primary" type="button" data-act="sig"></button><button class="btn sm" type="button" data-act="todas">Insertar todas</button><button class="btn sm" type="button" data-act="reset">Reiniciar</button></div>
    <form class="lab-row arbol-libre"><label>Otra clave <input type="number" required></label><button class="btn sm" type="submit">Insertar</button></form>
    <p class="arbol-log" aria-live="polite"></p>
    <div class="arbol-fig"></div>`;
  const dibujar = () => {
    el.querySelector('.arbol-fig').innerHTML = svgArbol(raiz, cfg.tipo);
    el.querySelector('.arbol-log').textContent = texto || 'Árbol vacío.';
    el.querySelectorAll('.arbol-cola .chip').forEach((c) => c.classList.toggle('ok', +c.dataset.j < i));
    const b = el.querySelector('[data-act="sig"]');
    b.disabled = i >= cfg.claves.length;
    b.textContent = i < cfg.claves.length ? `Insertar ${cfg.claves[i]}` : 'Secuencia completa';
  };
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]')?.dataset.act;
    if (a === 'sig' && i < cfg.claves.length) insertar(cfg.claves[i++]);
    if (a === 'todas') { while (i < cfg.claves.length) insertar(cfg.claves[i++]); texto = 'Se insertó toda la secuencia.'; }
    if (a === 'reset') { raiz = null; i = 0; texto = ''; }
    if (a) dibujar();
  });
  el.querySelector('select')?.addEventListener('change', (e) => { orden = +e.target.value; raiz = null; i = 0; texto = `Orden cambiado a ${orden}: el árbol empieza de nuevo.`; dibujar(); });
  el.querySelector('.arbol-libre').addEventListener('submit', (e) => { e.preventDefault(); const inp = e.target.querySelector('input'); insertar(+inp.value); inp.value = ''; dibujar(); });
  dibujar();
};

/* Dependencias funcionales: clausura X⁺, claves candidatas y diagnóstico de forma normal.
   cfg: { nombre, atributos, dfs: ['A, B -> C, D', ...] } */
LD.dependencias = (el, cfg) => {
  const dfs = cfg.dfs.map((s) => s.split('->').map((p) => p.split(',').map((x) => x.trim()).filter(Boolean)));
  el.innerHTML = `<p class="dep-rel"><code>${cfg.nombre}(${cfg.atributos.join(', ')})</code></p>
    <ul class="dep-dfs">${dfs.map(([i, d]) => `<li><code>${i.join(', ')} → ${d.join(', ')}</code></li>`).join('')}</ul>
    <fieldset class="dep-x"><legend>Elegí un conjunto X para calcular su clausura X⁺</legend>${cfg.atributos.map((a) => `<label><input type="checkbox" value="${esc(a)}"> ${esc(a)}</label>`).join('')}</fieldset>
    <p class="dep-cl" aria-live="polite">Marcá atributos: X⁺ es todo lo que X determina aplicando las dependencias una y otra vez.</p>
    <div class="lab-row"><button class="btn sm primary" type="button" data-act="diag">Ver claves candidatas y forma normal</button></div>
    <div class="dep-diag" hidden></div>`;
  el.querySelector('.dep-x').addEventListener('change', () => {
    const X = [...el.querySelectorAll('.dep-x input:checked')].map((c) => c.value);
    if (!X.length) { el.querySelector('.dep-cl').textContent = 'Marcá al menos un atributo.'; return; }
    const c = clausura(X, dfs);
    const sk = c.size === cfg.atributos.length;
    el.querySelector('.dep-cl').innerHTML = `{${X.join(', ')}}⁺ = {${cfg.atributos.filter((a) => c.has(a)).join(', ')}}. ${sk ? '<strong>Determina toda la relación: es superclave.</strong>' : `Faltan: ${cfg.atributos.filter((a) => !c.has(a)).join(', ')}.`}`;
  });
  el.querySelector('[data-act="diag"]').addEventListener('click', (e) => {
    const d = diagnosticar(cfg.atributos, dfs), box = el.querySelector('.dep-diag');
    box.hidden = false;
    e.currentTarget.hidden = true;
    box.innerHTML = `<p>Claves candidatas: ${d.claves.map((k) => `<code>{${k.join(', ')}}</code>`).join(' y ')}. Atributos primos: ${d.primos.join(', ')}.</p>
      ${d.violaciones.length ? `<ul class="dep-viol">${d.violaciones.map((v) => `<li><span class="chip warn">Viola ${v.fn}</span> <code>${v.df}</code>: ${v.por}</li>`).join('')}</ul>` : ''}
      <p><strong>La relación está en ${d.nivel}${d.nivel === 'FNBC' ? ' (todo determinante es clave candidata)' : ''}.</strong></p>`;
  });
};

/* Cronograma de transacciones concurrentes, paso a paso.
   cfg: { escenarios: [{ nombre, t: ['T1', 'T2'], inicio, filas: [[columna, operación, estado?, nota?]], final }] } */
LD.cronograma = (el, cfg) => {
  let e = 0, paso = 0;
  el.innerHTML = `<nav class="filtro crono-tabs" aria-label="Escenarios">${cfg.escenarios.map((s, k) => `<button class="btn sm" type="button" data-e="${k}">${s.nombre}</button>`).join('')}</nav>
    <div class="crono"></div>`;
  const dibujar = () => {
    const s = cfg.escenarios[e];
    const n = s.filas.length;
    const est = s.filas.slice(0, paso).reduce((a, f) => f[2] ?? a, s.inicio);
    const nota = paso ? s.filas[paso - 1][3] : 'Avanzá paso a paso: cada fila es un instante de tiempo.';
    el.querySelectorAll('[data-e]').forEach((b, k) => b.toggleAttribute('aria-pressed', k === e));
    el.querySelector('.crono').innerHTML = `
      <div class="table-wrap"><table class="crono-t"><thead><tr><th>t</th>${s.t.map((t) => `<th>${t}</th>`).join('')}</tr></thead>
      <tbody>${s.filas.map(([c, op], k) => `<tr class="${k < paso ? 'hecha' : 'futura'}${k === paso - 1 ? ' actual' : ''}"><td>${k + 1}</td>${s.t.map((_, j) => `<td>${j === c ? `<code>${op}</code>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="crono-estado"><p class="crono-bd">${est}</p><p class="crono-nota" aria-live="polite">${nota}</p>${paso === n ? `<div class="note ${s.mal ? 'warn' : 'tip'}"><p>${s.final}</p></div>` : ''}</div>
      <div class="lab-row"><button class="btn sm" type="button" data-act="prev" ${paso ? '' : 'disabled'}>Anterior</button><button class="btn sm primary" type="button" data-act="next" ${paso < n ? '' : 'disabled'}>Siguiente</button><button class="btn sm" type="button" data-act="all">Ver todo</button></div>`;
  };
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-e], [data-act]');
    if (!b) return;
    const n = cfg.escenarios[e].filas.length;
    if (b.dataset.e) { e = +b.dataset.e; paso = 0; }
    else if (b.dataset.act === 'next') paso = Math.min(n, paso + 1);
    else if (b.dataset.act === 'prev') paso = Math.max(0, paso - 1);
    else paso = n;
    dibujar();
  });
  dibujar();
};
