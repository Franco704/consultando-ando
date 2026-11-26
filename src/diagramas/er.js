/* Diagramas Entidad-Relación en notación de Chen, como los de las diapositivas: entidad = rectángulo (doble si es débil),
   relación = rombo (doble si identifica a una débil), atributo = óvalo (subrayado si es identificador, doble si es multivaluado,
   punteado si es derivado). Cualquier elemento acepta s: paso en el que aparece (laboratorio paso a paso). */
const g = (s, inner) => `<g${s ? ` data-s="${s}"` : ''}>${inner}</g>`;
const txt = (x, y, t, cls = '') => `<text x="${x}" y="${y}" class="er-t ${cls}">${t}</text>`;

export const er = {
  svg: (w, h, inner, titulo) => `<svg class="er" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${titulo}"><title>${titulo}</title>${inner}</svg>`,
  // Entidad: centro (x, y)
  ent: (x, y, nombre, { debil, s, w = 110 } = {}) => g(s, `<rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" class="er-e"/>${debil ? `<rect x="${x - w / 2 + 4}" y="${y - 16}" width="${w - 8}" height="32" class="er-e"/>` : ''}${txt(x, y + 5, nombre, 'er-b')}`),
  // Relación (rombo): centro (x, y)
  rel: (x, y, nombre, { debil, s, w = 120 } = {}) => {
    const p = (d) => `${x},${y - 30 + d} ${x + w / 2 - d * 1.6},${y} ${x},${y + 30 - d} ${x - w / 2 + d * 1.6},${y}`;
    return g(s, `<polygon points="${p(0)}" class="er-r"/>${debil ? `<polygon points="${p(5)}" class="er-r"/>` : ''}${txt(x, y + 4, nombre, 'er-sm')}`);
  },
  // Atributo (óvalo): centro (x, y). clave subraya, multi dobla, derivado punteado
  atr: (x, y, nombre, { clave, multi, derivado, s, w } = {}) => {
    const rx = (w || Math.max(34, nombre.length * 3.9 + 12)), ry = 14;
    return g(s, `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="er-a${derivado ? ' er-der' : ''}"/>${multi ? `<ellipse cx="${x}" cy="${y}" rx="${rx - 4}" ry="${ry - 4}" class="er-a"/>` : ''}${txt(x, y + 4, nombre, `er-sm${clave ? ' er-clave' : ''}`)}`);
  },
  // Línea entre puntos; total = participación total (doble trazo)
  ln: (pts, { total, s } = {}) => g(s, `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" class="er-l${total ? ' er-total' : ''}"/>`),
  // Rótulo de cardinalidad o rol
  card: (x, y, t, { s } = {}) => g(s, txt(x, y, t, 'er-card')),
};
