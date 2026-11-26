// Autocomprobación de los algoritmos de los laboratorios y de los datos de la consola. Uso: node tests/motor.test.js
import assert from 'node:assert';
import { DatabaseSync } from 'node:sqlite';
import * as A from '../src/motor/algebra.js';
import { crearHash, ranuras } from '../src/motor/hash.js';
import { insertarAVL, insertarB, enOrdenAVL, enOrdenB, alturaB } from '../src/motor/arboles.js';
import { clausura, clavesCandidatas, diagnosticar } from '../src/motor/dependencias.js';
import { BIBLIOTECA } from '../src/datos/biblioteca.js';
import { EMPRESA } from '../src/datos/empresa.js';
import { PELICULAS } from '../src/datos/peliculas.js';

// Álgebra: el cociente de las diapositivas (empleados que trabajan en todos los proyectos de Pérez)
const EP = { cols: ['dni', 'proy'], rows: [[1, 1], [1, 2], [3, 1], [3, 2], [3, 3], [2, 1], [4, 2]] };
const P = { cols: ['proy'], rows: [[1], [2]] };
assert.deepStrictEqual(A.cociente(EP, P).rows, [[1], [3]]);
assert.strictEqual(A.prod(EP, P, 'EP', 'P').rows.length, 14);
assert.deepStrictEqual(A.inter(A.proy(EP, ['proy']), P).rows, A.dif(P, A.dif(P, A.proy(EP, ['proy']))).rows); // R ∩ S = R − (R − S)
assert.strictEqual(A.izquierdo({ cols: ['a'], rows: [[1], [9]] }, { cols: ['a', 'b'], rows: [[1, 'x']] }).rows.length, 2);
assert.throws(() => A.union(EP, P));

// Hash: ciudades del TP 0 con "cantidad de letras MOD 5"; buffer 1024, registro 280, puntero 15 → 3 registros por cubeta
assert.strictEqual(ranuras(1024, 280, 15), 3);
const h = crearHash(5, 3, 'letras');
'CÓRDOBA MENDOZA ROSARIO TUCUMÁN SALTA NEUQUÉN POSADAS USHUAIA BARILOCHE RESISTENCIA PARANÁ JUJUY FORMOSA'.split(' ').forEach((c) => h.insertar(c));
assert.deepStrictEqual(h.cubetas[2].flat(), ['CÓRDOBA', 'MENDOZA', 'ROSARIO', 'TUCUMÁN', 'NEUQUÉN', 'POSADAS', 'USHUAIA', 'FORMOSA']);
assert.strictEqual(h.cubetas[2].length, 3); // dos bloques de desborde encadenados
assert.strictEqual(h.colisiones, 13 - 5 + [0, 1, 2, 3, 4].filter((i) => !h.cubetas[i].flat().length).length);

// Árboles: AVL de las diapositivas (32, 20, 70, 10, 50, 79) y un B de orden 3
let avl = null; [32, 20, 70, 10, 50, 79].forEach((k) => (avl = insertarAVL(avl, k).raiz));
assert.strictEqual(avl.k, 32); assert.strictEqual(avl.h, 3);
let rot = null; [10, 20, 30].forEach((k) => (rot = insertarAVL(rot, k).raiz));
assert.strictEqual(rot.k, 20); // rotación simple a la izquierda
let b = null; const ks = [10, 20, 5, 6, 12, 30, 7, 17]; ks.forEach((k) => (b = insertarB(b, k, 3).raiz));
assert.deepStrictEqual(enOrdenB(b), [...ks].sort((x, y) => x - y));
assert.deepStrictEqual(enOrdenAVL(avl), [10, 20, 32, 50, 70, 79]);
assert.strictEqual(alturaB(b), 3);

// Dependencias: ejemplo de la cátedra (curso, alumno) y ENTREVISTA_CLIENTE (FNBC)
const dfs = [[['courseNo'], ['facId', 'schedule', 'room']], [['stuId'], ['lastName']], [['courseNo', 'stuId'], ['grade']]];
const at = ['courseNo', 'stuId', 'lastName', 'facId', 'schedule', 'room', 'grade'];
assert.deepStrictEqual(clavesCandidatas(at, dfs), [['courseNo', 'stuId']]);
assert.strictEqual(diagnosticar(at, dfs).nivel, '1FN');
assert.strictEqual(clausura(['stuId'], dfs).size, 2);
const ent = ['cliente', 'fecha', 'hora', 'empleado', 'sala'];
const dfe = [[['cliente', 'fecha'], ['hora', 'empleado', 'sala']], [['empleado', 'fecha', 'hora'], ['cliente', 'sala']], [['sala', 'fecha', 'hora'], ['cliente', 'empleado']], [['empleado', 'fecha'], ['sala']]];
const d = diagnosticar(ent, dfe);
assert.strictEqual(d.nivel, '3FN'); assert.strictEqual(d.claves.length, 3);
const est = diagnosticar(['stuId', 'lastName', 'major', 'credits', 'status'], [[['stuId'], ['lastName', 'major', 'credits']], [['credits'], ['status']]]);
assert.strictEqual(est.nivel, '2FN');

// Datos: los dos scripts cargan en SQLite y respetan sus claves foráneas
for (const base of [BIBLIOTECA, EMPRESA, PELICULAS]) {
  const db = new DatabaseSync(':memory:');
  db.exec(base.sql);
  assert.deepStrictEqual(db.prepare('PRAGMA foreign_key_check').all(), [], `claves foráneas rotas en ${base.id}`);
  base.tablas.forEach((t) => assert(db.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n > 0, `tabla vacía ${t}`));
}
console.log('motor OK: álgebra, hash, AVL, árbol B, dependencias y bases de datos');
