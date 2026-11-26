// Autocomprobación del contenido: lecciones, preguntas, laboratorios, exámenes, fichas y proyectos.
// Además ejecuta en SQLite cada solución de los laboratorios de SQL contra su base. Uso: node tests/contenido.test.js
import assert from 'node:assert';
import { DatabaseSync } from 'node:sqlite';
import { LECCIONES, MODULOS, PREGUNTAS, PREGUNTAS_INTEGRAL, INTEGRAL, EXAMENES, FICHAS, PROYECTOS, leccion } from '../src/temario/indice.js';
import { MODULOS as TODOS } from '../src/temario/catalogo.js';
import { LABORATORIOS } from '../src/laboratorios/indice.js';
import { BASES } from '../src/motor/sqlite.js';

const ids = new Set();
let consultas = 0;
const correr = (base, ...scripts) => {
  const db = new DatabaseSync(':memory:');
  db.exec(BASES[base].sql);
  let filas = null;
  for (const s of scripts.filter(Boolean)) {
    const sentencias = s.split(/;\s*(?:\n|$)/).map((x) => x.trim()).filter((x) => x && !/^--[^\n]*$/.test(x));
    for (const q of sentencias) { const st = db.prepare(q); filas = st.columns().length ? st.all() : (st.run(), null); }
  }
  return filas;
};
for (const l of LECCIONES) {
  assert(!ids.has(l.id), `id repetido ${l.id}`); ids.add(l.id);
  assert(TODOS.some((m) => m.id === l.module), `módulo inexistente en ${l.id}`);
  assert(l.title && l.tldr && l.body, `lección incompleta ${l.id}`);
  for (const c of l.labs || []) {
    assert(LABORATORIOS[c.type], `laboratorio ${c.type} sin registrar en ${l.id}`);
    if (c.type === 'sql' && c.solucion) {
      const r = correr(c.base, c.preparar, c.solucion);
      const v = c.verificar ? correr(c.base, c.preparar, c.solucion, c.verificar) : r;
      assert(v && v.length, `la solución no devuelve filas en ${l.id}: ${c.title}`);
      consultas++;
    }
  }
  [...l.body.matchAll(/data-lab="(\d+)"/g)].forEach((m) => assert(l.labs?.[+m[1]], `lab(${m[1]}) sin definir en ${l.id}`));
  for (const q of l.quiz || []) assert(q.a >= 0 && q.a < q.o.length && q.e, `respuesta fuera de rango o sin explicación en ${l.id}: ${q.q}`);
  assert(!/NaN|undefined|\[object Object\]/.test(l.body + JSON.stringify(l.exercises || [])), `NaN/undefined en ${l.id}`);
}
assert.strictEqual(MODULOS.length, TODOS.length, 'hay módulos sin lecciones');
INTEGRAL.questions.forEach((q) => { assert(leccion(q.l), `el integral apunta a una lección inexistente: ${q.l}`); assert(q.a >= 0 && q.a < q.o.length && q.e, `respuesta fuera de rango en el integral: ${q.q}`); });
const items = new Set(EXAMENES.flatMap((e) => e.items.map(([k]) => `${e.id}#${k}`)));
const resueltas = LECCIONES.flatMap((l) => (l.exercises || []).flatMap((x) => x.exam || []));
resueltas.forEach((k) => assert(items.has(k), `etiqueta de examen inexistente: ${k}`));
items.forEach((k) => assert(resueltas.includes(k), `consigna de examen sin resolver: ${k}`));
FICHAS.forEach((f) => assert(TODOS.some((m) => m.id === f.m), `ficha con módulo inexistente: ${f.n}`));
PROYECTOS.forEach((p) => assert(p.id && p.hitos.length && p.rubrica.reduce((a, [, w]) => a + w, 0) === 100, `proyecto incompleto o rúbrica que no suma 100: ${p.id}`));
console.log(`contenido OK: ${LECCIONES.length} lecciones, ${PREGUNTAS.length} preguntas, ${consultas} soluciones SQL ejecutadas, ${PREGUNTAS_INTEGRAL.length} del integral, ${EXAMENES.length} exámenes (${items.size} consignas), ${FICHAS.length} fichas, ${PROYECTOS.length} proyectos`);
