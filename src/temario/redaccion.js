/* Ayudantes para escribir lecciones. Cada lección:
   { id, module, title, keywords, tldr, goals?, body, labs?, exercises?, quiz?, sources? }
   - body puede incluir lab(i) para ubicar el laboratorio i dentro de la teoría.
   - labs: [{ type, title, ...config }] (los tipos se registran en src/laboratorios/)
   - exercises: { title, official? ('0.3' = TP 0, ejercicio 3), exam? (['p1-a#2'] = examen y consigna), level (1-3), prompt, hints?, solution: { explain, files? } }
   - quiz: [{ q, o: [opciones], a: índice correcto, e: explicación }]
   - sources: [{ title, ref?, url?, points: [] }] */
export { esc } from '../nucleo/dom.js';
export const table = (head, rows, cls = '') => `<div class="table-wrap"><table class="${cls}"><thead><tr>${head.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// Una relación con sus tuplas, como listado: nombre, encabezado (PK marcadas con *), filas
export const rel = (nombre, head, rows) => `<figure class="rel"><figcaption>${nombre}</figcaption>${table(head.map((h) => (h.startsWith('*') ? `<span class="pk">${h.slice(1)}</span>` : h)), rows, 'listado')}</figure>`;
// Esquema en notación de la cátedra: TABLA(clave, atributo, fk→REF)
export const esquema = (...ts) => `<ul class="esquema">${ts.map((t) => `<li><code>${t.replace(/(^|[(,\s])_([\p{L}\d_]+)/gu, '$1<span class="pk">$2</span>').replace(/([\p{L}\d_]+)→([\p{Lu}_]+)/gu, '<span class="fk">$1</span>→$2')}</code></li>`).join('')}</ul>`;
// kind: '' (nota), 'tip', 'warn', 'exam' (lo que suele tomarse)
export const note = (html, kind = '') => `<div class="note ${kind}">${html.trim().startsWith('<') ? html : `<p>${html}</p>`}</div>`;
export const lab = (i) => `<div class="lab-mount" data-lab="${i}"></div>`;
export const flow = (...steps) => `<ol class="flow">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
export const def = (term, text, source) => `<figure class="def"><figcaption>${term}</figcaption><blockquote><p>${text}</p></blockquote>${source ? `<p class="def-src">${source}</p>` : ''}</figure>`;
export const fig = (inner, caption) => `<figure class="fig">${inner}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
// Bloque de SQL (o álgebra) con su lenguaje
export const sql = (code, lang = 'sql') => `<pre class="code" data-lang="${lang}">${code.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`;
