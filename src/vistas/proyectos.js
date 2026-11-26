// #/proyectos y #/proyectos/<id>: trabajos que integran unidades, con hitos tildables (progreso en el navegador).
import { $ } from '../nucleo/dom.js';
import { almacen } from '../nucleo/almacen.js';
import { PROYECTOS } from '../temario/indice.js';
import { rubrica } from '../proyectos/proyectos.js';

const NIVEL = { 1: 'Inicial', 2: 'Intermedio', 3: 'Integrador' };
const hechos = almacen.leer('bd-proy', {});
const avance = (p) => (hechos[p.id] || []).length;

export function vistaProyectos(main, id) {
  const p = PROYECTOS.find((x) => x.id === id);
  if (!p) {
    document.title = 'Proyectos, Consultando Ando';
    main.innerHTML = `
      <article class="lesson proyectos-page">
        <h1>Proyectos</h1>
        <p class="tldr">Trabajos largos que integran varias unidades, como los TP de la cátedra pero guiados por hitos. Son la mejor preparación para el final: ahí se pide justamente diseñar una base de punta a punta.</p>
        <ol class="proy-lista">${PROYECTOS.map((x) => `<li><a href="#/proyectos/${x.id}">
          <span class="proy-tit">${x.titulo}</span>
          <span class="proy-meta">Unidades ${x.unidades}. ${NIVEL[x.nivel]}, ${x.horas}.</span>
          <span class="proy-res">${x.resumen}</span>
          <span class="proy-av"><span class="mod-medidor" aria-hidden="true"><span style="width:${(avance(x) / x.hitos.length) * 100}%"></span></span><small>${avance(x)} de ${x.hitos.length} hitos</small></span></a></li>`).join('')}</ol>
      </article>`;
    return;
  }
  document.title = `${p.titulo}, Consultando Ando`;
  const marcados = new Set(hechos[p.id] || []);
  main.innerHTML = `
    <article class="lesson proyecto-page">
      <p class="crumb"><a href="#/proyectos">Proyectos</a></p>
      <h1>${p.titulo}</h1>
      <p class="lesson-pos">Unidades ${p.unidades}. ${NIVEL[p.nivel]}, ${p.horas}.</p>
      <p class="tldr">${p.resumen}</p>
      <section><h2>El caso</h2>${p.contexto}${p.consola ? `<p><a class="btn sm" href="#/consola/${p.consola}">Abrir la base ${p.consola} en la consola</a></p>` : ''}</section>
      <section><h2>Hitos</h2><p class="sec-lede">Tildá cada uno cuando lo termines. Tu avance queda guardado en este navegador.</p>
        <ol class="hitos">${p.hitos.map((h, i) => `<li><label><input type="checkbox" data-h="${i}" ${marcados.has(i) ? 'checked' : ''}><span><strong>${h.t}</strong>${h.d}</span></label></li>`).join('')}</ol>
        <p class="hitos-av" aria-live="polite"></p></section>
      ${p.extra ? `<section>${p.extra}</section>` : ''}
      <section><h2>Entregables</h2><ul>${p.entregables.map((e) => `<li>${e}</li>`).join('')}</ul></section>
      <section><h2>Cómo se evalúa</h2>${rubrica(p)}</section>
    </article>`;
  const contar = () => { $('.hitos-av', main).textContent = `${marcados.size} de ${p.hitos.length} hitos completos.`; };
  main.querySelector('.hitos').addEventListener('change', (e) => {
    const i = +e.target.dataset.h;
    e.target.checked ? marcados.add(i) : marcados.delete(i);
    hechos[p.id] = [...marcados];
    almacen.guardar('bd-proy', hechos);
    contar();
  });
  contar();
}
