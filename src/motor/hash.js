/* Archivo hash con desborde encadenado: B cubetas de capacidad fija; cuando una cubeta se llena,
   el registro va a una cubeta de desborde enlazada (otra del mismo tamaño), como en el TP 0. */
const letras = (x) => String(x).normalize('NFD').replace(/[^a-zA-Z]/g, '').toUpperCase();

export const FUNCIONES = {
  // "cantidad de letras MOD B" (TP 0, ciudades)
  letras: { nombre: 'cantidad de letras MOD B', f: (x, B) => letras(x).length % B, detalle: (x, B) => `${letras(x).length} letras; ${letras(x).length} MOD ${B} = ${letras(x).length % B}` },
  // "(Σ valor de cada carácter) MOD B" con A=1 … Z=26 (TP 0, ferretería)
  suma: { nombre: '(Σ letras, A=1 … Z=26) MOD B', f: (x, B) => suma(x) % B, detalle: (x, B) => `${[...letras(x)].map((c) => c.charCodeAt(0) - 64).join(' + ')} = ${suma(x)}; ${suma(x)} MOD ${B} = ${suma(x) % B}` },
  // División: clave numérica MOD B
  modulo: { nombre: 'clave MOD B', f: (x, B) => Number(x) % B, detalle: (x, B) => `${x} MOD ${B} = ${Number(x) % B}` },
  // Últimos dos dígitos MOD B (TP 5, DNI de socios)
  ultimos2: { nombre: '(últimos 2 dígitos) MOD B', f: (x, B) => (Number(x) % 100) % B, detalle: (x, B) => `últimos 2 dígitos = ${Number(x) % 100}; ${Number(x) % 100} MOD ${B} = ${(Number(x) % 100) % B}` },
};
function suma(x) { return [...letras(x)].reduce((a, c) => a + c.charCodeAt(0) - 64, 0); }

// Capacidad de la cubeta: cuántos registros entran en el buffer dejando lugar para el puntero de desborde
export const ranuras = (buffer, registro, puntero) => Math.floor((buffer - puntero) / registro);

export function crearHash(B, capacidad, fn) {
  const cubetas = Array.from({ length: B }, () => [[]]);   // cada cubeta: cadena de bloques
  const F = FUNCIONES[fn];
  let colisiones = 0, desbordes = 0;
  return {
    cubetas, F,
    get colisiones() { return colisiones; },
    get desbordes() { return desbordes; },
    insertar(x) {
      const h = F.f(x, B);
      const cadena = cubetas[h];
      if (cadena.some((b) => b.includes(x))) return { h, repetida: true };
      const ocupados = cadena.reduce((a, b) => a + b.length, 0);
      if (ocupados) colisiones++;                // registro sinónimo de otro ya guardado
      let bloque = cadena.find((b) => b.length < capacidad);
      const desborda = !bloque;
      if (desborda) { bloque = []; cadena.push(bloque); desbordes++; }
      bloque.push(x);
      return { h, colision: ocupados > 0, desborda, nivel: cadena.indexOf(bloque) };
    },
    // Baja: se quita y, si un bloque de desborde queda vacío, se libera
    eliminar(x) {
      const h = F.f(x, B), cadena = cubetas[h];
      const b = cadena.find((bl) => bl.includes(x));
      if (!b) return { h, falta: true };
      b.splice(b.indexOf(x), 1);
      cubetas[h] = cadena.filter((bl, i) => i === 0 || bl.length);
      return { h };
    },
    buscar(x) {
      const h = F.f(x, B);
      const i = cubetas[h].findIndex((bl) => bl.includes(x));
      return { h, accesos: i === -1 ? cubetas[h].length : i + 1, esta: i !== -1 };
    },
  };
}
