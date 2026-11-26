/* Árboles para índices: AVL (binario balanceado con rotaciones) y B de orden m (hasta m-1 claves y m hijos por nodo).
   Cada inserción devuelve el árbol nuevo y una explicación de lo que pasó, para el laboratorio paso a paso. */

// ---------- AVL ----------
const alt = (n) => (n ? n.h : 0);
const nodo = (k, izq = null, der = null) => ({ k, izq, der, h: 1 + Math.max(alt(izq), alt(der)) });
const factor = (n) => alt(n.izq) - alt(n.der);
const rotDer = (y) => nodo(y.izq.k, y.izq.izq, nodo(y.k, y.izq.der, y.der));
const rotIzq = (x) => nodo(x.der.k, nodo(x.k, x.izq, x.der.izq), x.der.der);

export function insertarAVL(raiz, k) {
  const pasos = [];
  const ins = (n) => {
    if (!n) return nodo(k);
    if (k === n.k) { pasos.push(`${k} ya está en el índice: no se repite.`); return n; }
    let m = k < n.k ? nodo(n.k, ins(n.izq), n.der) : nodo(n.k, n.izq, ins(n.der));
    const fb = factor(m);
    if (fb > 1 && k < m.izq.k) { pasos.push(`Desbalance en ${m.k} (factor +2, caso izquierda-izquierda): rotación simple a la derecha.`); m = rotDer(m); }
    else if (fb < -1 && k > m.der.k) { pasos.push(`Desbalance en ${m.k} (factor −2, caso derecha-derecha): rotación simple a la izquierda.`); m = rotIzq(m); }
    else if (fb > 1) { pasos.push(`Desbalance en ${m.k} (factor +2, caso izquierda-derecha): rotación doble, primero a la izquierda en ${m.izq.k} y después a la derecha.`); m = rotDer(nodo(m.k, rotIzq(m.izq), m.der)); }
    else if (fb < -1) { pasos.push(`Desbalance en ${m.k} (factor −2, caso derecha-izquierda): rotación doble, primero a la derecha en ${m.der.k} y después a la izquierda.`); m = rotIzq(nodo(m.k, m.izq, rotDer(m.der))); }
    return m;
  };
  const nueva = ins(raiz);
  return { raiz: nueva, texto: pasos.length ? pasos.join(' ') : `${k} se ubica como hoja: menor a la izquierda, mayor a la derecha. El árbol sigue balanceado.` };
}

// ---------- Árbol B de orden m ----------
// Nodo: { claves: [], hijos: [] } (hoja si no tiene hijos). Un nodo se parte al llegar a m claves: la mediana sube.
export function insertarB(raiz, k, m) {
  const pasos = [];
  const ins = (n) => {
    if (n.claves.includes(k)) { pasos.push(`${k} ya está en el índice.`); return null; }
    let i = n.claves.findIndex((c) => k < c); if (i === -1) i = n.claves.length;
    if (!n.hijos.length) n.claves.splice(i, 0, k);
    else {
      const sube = ins(n.hijos[i]);
      if (sube) { n.claves.splice(i, 0, sube.k); n.hijos.splice(i, 1, sube.izq, sube.der); }
    }
    if (n.claves.length < m) return null;
    // Desborde: m claves en un nodo que admite m-1. Se parte en dos y la mediana sube al padre.
    const med = Math.floor((n.claves.length - 1) / 2);
    const izq = { claves: n.claves.slice(0, med), hijos: n.hijos.slice(0, med + 1) };
    const der = { claves: n.claves.slice(med + 1), hijos: n.hijos.slice(med + 1) };
    pasos.push(`El nodo [${n.claves.join(', ')}] tiene ${m} claves y el máximo es ${m - 1}: se parte en [${izq.claves.join(', ')}] y [${der.claves.join(', ')}], y la mediana ${n.claves[med]} sube.`);
    return { k: n.claves[med], izq, der };
  };
  const copia = structuredClone(raiz || { claves: [], hijos: [] });
  const sube = ins(copia);
  const nueva = sube ? { claves: [sube.k], hijos: [sube.izq, sube.der] } : copia;
  if (sube) pasos.push(`Como se partió la raíz, ${sube.k} forma una raíz nueva: el árbol crece un nivel hacia arriba (por eso siempre está balanceado).`);
  return { raiz: nueva, texto: pasos.length ? pasos.join(' ') : `${k} entra ordenada en una hoja que todavía tiene lugar.` };
}

export const alturaB = (n) => (n.hijos.length ? 1 + alturaB(n.hijos[0]) : 1);
export const enOrdenB = (n) => (n.hijos.length ? n.hijos.flatMap((h, i) => [...enOrdenB(h), ...(i < n.claves.length ? [n.claves[i]] : [])]) : [...n.claves]);
export const enOrdenAVL = (n) => (n ? [...enOrdenAVL(n.izq), n.k, ...enOrdenAVL(n.der)] : []);
