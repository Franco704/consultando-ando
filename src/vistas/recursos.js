// Recursos para el parcial: exámenes modelo resueltos (parciales, recuperatorios y finales) y fichas de memoria.
import { $, irA } from '../nucleo/dom.js';
import { PARCIALES, MODULOS, EXAMENES, EJERCICIOS, FICHAS, examenPorId, modulo, leccionesDe, etiqueta } from '../temario/indice.js';
import { ejercicios } from './leccion.js';
import { icono } from '../ui/iconos.js';

const titulo = (u) => `<h2><span class="h2-par">${u.title}</span>${u.name}</h2>`;
const saltos = (prefijo, lista) => `<nav class="filtro" aria-label="Ir a una sección">${lista.map((u) => `<a class="btn sm" href="#${prefijo}-${u.id}" data-salto data-u="${u.id}">${u.title}</a>`).join('')}</nav>`;
// Los saltos dentro de la página no cambian la ruta
const activarSaltos = (main) => main.querySelectorAll('[data-salto]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); irA($(a.getAttribute('href'), main)); }));

export function vistaParciales(main) {
  document.title = 'Parciales y finales, Consultando Ando';
  const conExamen = EJERCICIOS.filter(({ ex }) => ex.exam);
  const n = conExamen.reduce((a, { ex }) => a + ex.exam.length, 0);
  // Ranking: preguntas que aparecen en más de un parcial (un caso práctico resuelve varias consignas del mismo examen)
  const veces = (ex) => new Set(ex.exam.map((k) => k.split('#')[0])).size;
  const top = conExamen.filter(({ ex }) => veces(ex) > 1).sort((a, b) => veces(b.ex) - veces(a.ex));
  const porMod = MODULOS.map((m) => ({ m, k: conExamen.filter(({ l }) => l.module === m.id).reduce((a, { ex }) => a + ex.exam.length, 0) })).filter((x) => x.k).sort((a, b) => b.k - a.k);
  const max = porMod[0]?.k || 1;
  const item = (e, [num, texto]) => {
    const hit = conExamen.find(({ ex }) => ex.exam.includes(`${e.id}#${num}`));
    const m = hit && modulo(hit.l.module);
    return `<details class="exam-q"><summary><span class="exam-q-n">${num.replace(/^P/, 'Práctica ')}</span> ${texto}${m ? ` <small>${etiqueta(m)}</small>` : ''}</summary>
      ${hit ? `${ejercicios({ exercises: [hit.ex] })}<p class="q-link"><a href="#/${hit.l.id}">Ver la teoría: “${hit.l.title}”</a></p>` : '<p class="muted-s">Sin resolución cargada.</p>'}</details>`;
  };
  const cuerpo = (e) => {
    const teo = e.items.filter(([k]) => !k.startsWith('P')), pra = e.items.filter(([k]) => k.startsWith('P'));
    return `${e.note ? `<p class="muted-s">${e.note}</p>` : ''}${teo.length ? `<h4>Parte teórica</h4>${teo.map((it) => item(e, it)).join('')}` : ''}${pra.length ? `<h4>Parte práctica${e.caso ? `: ${e.caso}` : ''}</h4>${pra.map((it) => item(e, it)).join('')}` : ''}`;
  };
  const grupos = [...PARCIALES, { id: 'fin', title: 'Final', name: 'Exámenes finales' }].filter((u) => EXAMENES.some((e) => e.unit === u.id));
  main.innerHTML = `
    <article class="lesson exams-page">
      <h1>Parciales y finales modelo</h1>
      <p class="tldr">${EXAMENES.length} exámenes armados con el estilo de la cátedra (parciales, recuperatorios y finales), consigna por consigna, cada una resuelta como se espera en el examen y enlazada a su lección. Están hechos a partir de los TP y las diapositivas: los temas que <mark>más se repiten</mark> son los que más vas a ver en el examen real.</p>
      <div class="note"><p>Escribí cada respuesta en papel, con reloj, antes de abrir la solución. Si conseguís parciales reales de la cátedra, la estructura es la misma: buscá su tema en el índice.</p></div>
      ${saltos('px', grupos)}
      <h2>Lo que más se repite</h2>
      <ol class="freq">${top.map(({ ex, l }) => `<li><span class="n">×${veces(ex)}</span><span><a href="#/${l.id}">${ex.title}</a><small>${etiqueta(modulo(l.module))}. Tomada en ${[...new Set(ex.exam.map((k) => examenPorId[k.split('#')[0]]?.short))].join(', ')}</small></span></li>`).join('')}</ol>
      <h2>Qué temas pesan más</h2>
      <ol class="peso">${porMod.map(({ m, k }) => `<li data-u="${m.unit}"><a href="#/${leccionesDe(m.id)[0].id}">Unidad ${m.tema}: ${m.title}</a><span class="peso-barra" style="--p:${k / max}" aria-hidden="true"></span><small>${k} ${k === 1 ? 'pregunta' : 'preguntas'} de ${n}</small></li>`).join('')}</ol>
      ${grupos.map((u) => `<section data-u="${u.id}" id="px-${u.id}">${titulo(u)}
        ${EXAMENES.filter((e) => e.unit === u.id).map((e) => `<details class="exam-block"><summary><b>${e.title}</b><span>${e.sub}, ${e.items.length} consignas</span></summary>
          <div class="exam-body">${cuerpo(e)}</div></details>`).join('')}</section>`).join('')}
    </article>`;
  activarSaltos(main);
}

export function vistaFichas(main) {
  document.title = 'Fichas, Consultando Ando';
  const conFichas = (u) => MODULOS.filter((m) => m.unit === u.id && FICHAS.some((f) => f.m === m.id));
  const lista = PARCIALES.filter((u) => conFichas(u).length);
  main.innerHTML = `
    <article class="lesson formulas-page">
      <h1>Fichas</h1>
      <p class="tldr">Las definiciones, listas y tablas que el parcial pide de memoria (las propiedades ACID, las acciones referenciales, la matriz de compatibilidad de bloqueos…), tema por tema. Tocá el nombre del tema para ir a su lección.</p>
      ${saltos('f', lista)}
      ${lista.map((u) => `<section data-u="${u.id}" id="f-${u.id}">${titulo(u)}
        ${conFichas(u).map((m) => `<h3><a href="#/${leccionesDe(m.id)[0].id}">Unidad ${m.tema}: ${m.title}</a></h3>
          <dl class="fichas">${FICHAS.filter((f) => f.m === m.id).map((f) => `<div class="ficha"><dt>${f.n}</dt><dd><div class="f">${f.f}</div>${f.d ? `<small>${f.d}</small>` : ''}</dd></div>`).join('')}</dl>`).join('')}
      </section>`).join('')}
    </article>`;
  activarSaltos(main);
}

// Apuntes en PDF que compartieron otros estudiantes (se sirven tal cual desde apuntes/)
const APUNTES = [
  { autor: 'Juana Vicente', pdfs: [
    ['apuntes/juana-vicente-apuntes.pdf', 'Apuntes de clase', '29 páginas. La teoría de la cursada desde la Unidad 1: medios de almacenamiento, archivos y organizaciones.', '1,4 MB'],
    ['apuntes/juana-vicente-resumen-primer-parcial.pdf', 'Resumen: primer parcial', '24 páginas. Unidades 1 a 6: medios de almacenamiento, introducción a las bases de datos, pasaje del modelo Entidad-Relación al relacional, álgebra relacional y normalización.', '3,1 MB'],
  ] },
  { autor: 'Malena Musumeci', pdfs: [
    ['apuntes/malena-musumeci-resumen-segundo-parcial.pdf', 'Resumen: segundo parcial', '20 páginas. Normalización y sus anomalías, SQL (DDL, DML y consultas), seguridad (amenazas, contramedidas, control de acceso DAC y MAC) y recuperación con backups y log de transacciones.', '1,1 MB'],
  ] },
];

export function vistaApuntes(main) {
  document.title = 'Apuntes, Consultando Ando';
  main.innerHTML = `
    <article class="lesson apuntes">
      <h1>Apuntes de compañeros</h1>
      <p class="tldr">Apuntes y resúmenes en PDF que armaron otros estudiantes cursando Gestión de Datos y que compartieron para esta guía. Ante cualquier diferencia, valen la cátedra y las lecciones de la guía. ¡Gracias, ${APUNTES.map((a) => a.autor.split(' ')[0]).join(' y ')}!</p>
      ${APUNTES.map(({ autor, pdfs }) => `<section><h2>${autor}</h2>
      <ul class="herr">${pdfs.map(([h, t, d, peso]) => `<li><a href="${h}" target="_blank" rel="noopener">${icono('apuntes', 26)}<strong>${t}</strong><span>${d} PDF, ${peso}.</span></a></li>`).join('')}</ul></section>`).join('')}
    </article>`;
}
