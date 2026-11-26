/* Glifo de cada módulo (un dibujo de trazo que resume el tema) y pantalla de entrada al cambiar de módulo:
   el glifo se dibuja como si lo trazara un plotter, con el nombre de la unidad. Se saltea con un clic o una tecla,
   y no aparece con movimiento reducido. */
import { sinMovimiento } from '../nucleo/dom.js';
import { MODULOS, PARCIALES } from '../temario/catalogo.js';

// Trazos en una grilla de 64 × 64
const G = {
  m1: 'M10 12h44v40H10zM10 22h44M10 32h44M10 42h44M22 12v40',                                    // archivo de registros
  m2: 'M32 8v0M24 8h16v10H24zM10 34h14v10H10zM40 34h14v10H40zM32 18L17 34M32 18L47 34M6 56h10M22 56h10M38 56h10M17 44l-6 12M17 44l10 12M47 44l-4 12', // árbol
  m3: 'M12 14c0-4 9-7 20-7s20 3 20 7v36c0 4-9 7-20 7s-20-3-20-7zM12 14c0 4 9 7 20 7s20-3 20-7M12 26c0 4 9 7 20 7s20-3 20-7M12 38c0 4 9 7 20 7s20-3 20-7', // cilindro
  m4: 'M6 18c0-3 4-5 9-5s9 2 9 5v28c0 3-4 5-9 5s-9-2-9-5zM6 18c0 3 4 5 9 5s9-2 9-5M23 18c0-3 4-5 9-5s9 2 9 5v28c0 3-4 5-9 5s-9-2-9-5zM23 18c0 3 4 5 9 5s9-2 9-5M40 18c0-3 4-5 9-5s9 2 9 5v28c0 3-4 5-9 5s-9-2-9-5zM40 18c0 3 4 5 9 5s9-2 9-5', // RAID
  m5: 'M4 26h18v12H4zM32 20l12 12-12 12-12-12zM42 26h18v12H42zM22 32h-2M44 32h-2M13 26V14M13 14c-6 0-8-5 0-5s6 5 0 5', // E-R
  m6: 'M8 12h48v40H8zM8 22h48M24 12v40M14 18h4M30 32h18M30 42h18M14 30l3-3 3 3-3 3z', // tabla con clave
  m7: 'M44 12H18l14 20-14 20h26', // sigma
  m8: 'M8 52h14V38h14V24h14V10h6M8 52V58', // escalera de formas normales
  m9: 'M32 32m-24 0a24 24 0 1 0 48 0a24 24 0 1 0-48 0M32 32m-15 0a15 15 0 1 0 30 0a15 15 0 1 0-30 0M32 32m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0', // círculos concéntricos
  m10: 'M8 14h36v34H8zM8 24h36M20 14v34M50 20v16M42 28h16', // CREATE
  m11: 'M8 10h48L38 32v18l-12 6V32z', // embudo (SELECT … WHERE)
  m12: 'M24 32m-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0M40 32m-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0', // JOIN
  m13: 'M18 28h28v26H18zM24 28v-8a8 8 0 0 1 16 0v8M32 38v8', // candado
  m14: 'M8 18h20l8 14h20M8 46h20l8-14M50 26l6 6-6 6M28 18v0M14 12l-6 6 6 6', // transacciones que se cruzan
  m15: 'M14 16m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M50 14m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M32 48m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M20 16h24M17 21l12 22M47 19L35 43', // grafo
};

export const glifo = (id, tam = 64) => `<svg class="glifo" viewBox="0 0 64 64" width="${tam}" height="${tam}" aria-hidden="true" focusable="false"><path d="${G[id] || G.m3}" pathLength="1"/></svg>`;

let ultimo = null;
export function entrada(modId, primeraCarga) {
  const cambio = modId !== ultimo;
  ultimo = modId;
  if (!cambio || sinMovimiento()) return Promise.resolve();
  const m = MODULOS.find((x) => x.id === modId);
  const u = PARCIALES.find((x) => x.id === m.unit);
  const capa = document.createElement('div');
  capa.className = 'entrada';
  capa.setAttribute('role', 'presentation');
  capa.innerHTML = `<div class="entrada-caja">${glifo(modId, 120)}<p class="entrada-u">${u.title}, unidad ${m.tema}</p><p class="entrada-t">${m.title}</p></div>`;
  document.body.append(capa);
  return new Promise((ok) => {
    let listo = false;
    const fin = () => {
      if (listo) return;
      listo = true;
      capa.classList.add('sale');
      removeEventListener('keydown', fin);
      setTimeout(() => capa.remove(), 260);
      ok();
    };
    capa.addEventListener('click', fin);
    addEventListener('keydown', fin, { once: true });
    setTimeout(fin, primeraCarga ? 1100 : 900);
  });
}
