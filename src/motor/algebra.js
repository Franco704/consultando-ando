/* Álgebra relacional sobre relaciones chicas en memoria: { cols: [...], rows: [[...]] }.
   Cada operador devuelve una relación nueva y sin tuplas repetidas (una relación es un conjunto). */
const clave = (r) => JSON.stringify(r);
const sinRepetidas = (rows) => { const vistos = new Set(); return rows.filter((r) => !vistos.has(clave(r)) && vistos.add(clave(r))); };
const rel = (cols, rows) => ({ cols, rows: sinRepetidas(rows) });
const tupla = (R, r) => Object.fromEntries(R.cols.map((c, i) => [c, r[i]]));
const compatibles = (R, S) => { if (R.cols.length !== S.cols.length) throw new Error('Las relaciones no son compatibles con la unión: tienen distinto grado.'); };

// σ condición (R): pred recibe la tupla como objeto { columna: valor }
export const sel = (R, pred) => rel(R.cols, R.rows.filter((r) => pred(tupla(R, r))));
// π columnas (R)
export const proy = (R, cols) => rel(cols, R.rows.map((r) => cols.map((c) => r[R.cols.indexOf(c)])));
export const union = (R, S) => { compatibles(R, S); return rel(R.cols, [...R.rows, ...S.rows]); };
export const dif = (R, S) => { compatibles(R, S); const s = new Set(S.rows.map(clave)); return rel(R.cols, R.rows.filter((r) => !s.has(clave(r)))); };
export const inter = (R, S) => { compatibles(R, S); const s = new Set(S.rows.map(clave)); return rel(R.cols, R.rows.filter((r) => s.has(clave(r)))); };
// R × S: los nombres repetidos se califican con el nombre de la relación (R.a, S.a)
export const prod = (R, S, nR = 'R', nS = 'S') => {
  const cols = [...R.cols.map((c) => (S.cols.includes(c) ? `${nR}.${c}` : c)), ...S.cols.map((c) => (R.cols.includes(c) ? `${nS}.${c}` : c))];
  return rel(cols, R.rows.flatMap((r) => S.rows.map((s) => [...r, ...s])));
};
// R ⋈θ S = σθ (R × S)
export const theta = (R, S, pred, nR, nS) => { const P = prod(R, S, nR, nS); return sel(P, pred); };
// R ⋈ S natural: iguala las columnas de igual nombre y deja una sola copia
export const natural = (R, S) => {
  const comunes = R.cols.filter((c) => S.cols.includes(c));
  const resto = S.cols.filter((c) => !comunes.includes(c));
  return rel([...R.cols, ...resto], R.rows.flatMap((r) => S.rows
    .filter((s) => comunes.every((c) => r[R.cols.indexOf(c)] === s[S.cols.indexOf(c)]))
    .map((s) => [...r, ...resto.map((c) => s[S.cols.indexOf(c)])])));
};
// R ⟕ S (externo izquierdo natural): las tuplas de R sin pareja se completan con NULL
export const izquierdo = (R, S) => {
  const J = natural(R, S);
  const resto = S.cols.filter((c) => !R.cols.includes(c));
  const conPareja = new Set(J.rows.map((r) => clave(r.slice(0, R.cols.length))));
  return rel(J.cols, [...J.rows, ...R.rows.filter((r) => !conPareja.has(clave(r))).map((r) => [...r, ...resto.map(() => null)])]);
};
// R ÷ S: las tuplas de R (sin las columnas de S) que aparecen combinadas con TODAS las tuplas de S
export const cociente = (R, S) => {
  const A = R.cols.filter((c) => !S.cols.includes(c));
  const candidatos = proy(R, A);
  const enR = new Set(proy(R, [...A, ...S.cols]).rows.map(clave));
  return rel(A, candidatos.rows.filter((a) => S.rows.every((s) => enR.has(clave([...a, ...s])))));
};
