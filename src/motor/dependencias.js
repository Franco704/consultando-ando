/* Dependencias funcionales: clausura de atributos, claves candidatas y diagnóstico de 2FN, 3FN y FNBC.
   Una DF es [ [determinante], [dependientes] ]. Los atributos son strings. */
export function clausura(X, dfs) {
  const c = new Set(X);
  let cambio = true;
  while (cambio) {
    cambio = false;
    for (const [izq, der] of dfs) if (izq.every((a) => c.has(a)) && der.some((a) => !c.has(a))) { der.forEach((a) => c.add(a)); cambio = true; }
  }
  return c;
}

const esSuperclave = (X, attrs, dfs) => clausura(X, dfs).size === attrs.length;

// Claves candidatas: superclaves minimales (búsqueda por tamaño creciente; alcanza para las relaciones de un parcial)
export function clavesCandidatas(attrs, dfs) {
  // Lo que nunca aparece a la derecha está en toda clave
  const derecha = new Set(dfs.flatMap(([, d]) => d));
  const fijos = attrs.filter((a) => !derecha.has(a));
  const resto = attrs.filter((a) => !fijos.includes(a));
  const claves = [];
  for (let t = 0; t <= resto.length; t++) {
    for (const comb of combinaciones(resto, t)) {
      const X = [...fijos, ...comb];
      if (claves.some((k) => k.every((a) => X.includes(a)))) continue;
      if (esSuperclave(X, attrs, dfs)) claves.push(X);
    }
  }
  return claves;
}
function* combinaciones(xs, t, desde = 0, actual = []) {
  if (actual.length === t) { yield [...actual]; return; }
  for (let i = desde; i < xs.length; i++) { actual.push(xs[i]); yield* combinaciones(xs, t, i + 1, actual); actual.pop(); }
}

// Diagnóstico: para cada DF no trivial (partida en un atributo a la derecha), qué forma normal viola y por qué
export function diagnosticar(attrs, dfs) {
  const claves = clavesCandidatas(attrs, dfs);
  const primos = new Set(claves.flat());
  const violaciones = [];
  for (const [izq, der] of dfs) for (const a of der) {
    if (izq.includes(a)) continue;
    const superclave = esSuperclave(izq, attrs, dfs);
    if (superclave) continue;
    const primo = primos.has(a);
    const parcial = !primo && claves.some((k) => izq.every((x) => k.includes(x)) && izq.length < k.length);
    const df = `${izq.join(', ')} → ${a}`;
    if (parcial) violaciones.push({ fn: '2FN', df, por: `${a} no es primo y depende de una parte (${izq.join(', ')}) de la clave ${claves.find((k) => izq.every((x) => k.includes(x))).join(', ')}: dependencia parcial.` });
    else if (!primo) violaciones.push({ fn: '3FN', df, por: `${izq.join(', ')} no es superclave y ${a} no es primo: dependencia transitiva.` });
    else violaciones.push({ fn: 'FNBC', df, por: `${izq.join(', ')} es un determinante que no es clave candidata (3FN lo tolera porque ${a} es primo, FNBC no).` });
  }
  const nivel = violaciones.some((v) => v.fn === '2FN') ? '1FN' : violaciones.some((v) => v.fn === '3FN') ? '2FN' : violaciones.some((v) => v.fn === 'FNBC') ? '3FN' : 'FNBC';
  return { claves, primos: [...primos], violaciones, nivel };
}
