// Portada: una consulta que se escribe sola y devuelve el temario como resultado, impreso en papel continuo;
// cada fila lleva a su módulo. Después, por dónde seguir, los parciales, las herramientas y las otras guías.
import { sinMovimiento } from '../nucleo/dom.js';
import { PARCIALES, MODULOS, LECCIONES, PREGUNTAS, PREGUNTAS_INTEGRAL, EXAMENES, PROYECTOS, leccionesDe, modulosDe, etiqueta } from '../temario/indice.js';
import { hechas, hechasDe, aciertos, paraRepasar, siguienteLeccion } from '../estudio/progreso.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';
import { icono } from '../ui/iconos.js';

const REPO = 'https://github.com/Franco704/consultando-ando';
const CONSULTA = 'SELECT unidad, tema, parcial\n  FROM temario\n ORDER BY unidad;';

function filaModulo(m) {
  const total = leccionesDe(m.id).length, h = hechasDe(m.id), a = aciertos(m.id);
  return `<li><a class="mod" href="#/${leccionesDe(m.id)[0].id}">
    <span class="mod-tag">${etiqueta(m)}</span>
    <span class="mod-tit">${m.title}</span>
    <span class="mod-blurb">${m.blurb[0].toUpperCase()}${m.blurb.slice(1)}.</span>
    <span class="mod-estado"><span class="mod-medidor" aria-hidden="true"><span style="width:${(h / total) * 100}%"></span></span><small>${h === total ? 'Completo' : h ? `${h} de ${total} lecciones` : `${total} lecciones`}${a != null ? `, ${a} % de aciertos` : ''}</small></span>
  </a></li>`;
}

export function vistaInicio(main) {
  document.title = 'Consultando Ando: guía de Gestión de Datos';
  const sig = siguienteLeccion();
  const empezado = LECCIONES.some((l) => hechas.has(l.id));
  const pendientes = paraRepasar().length;
  const n = (x) => x.toLocaleString('es-AR');
  main.innerHTML = `
    <div class="inicio">
      <section class="hero" aria-labelledby="hero-t">
        <div class="hero-txt">
          <h1 id="hero-t">Consultando Ando</h1>
          <p class="hero-lede">Guía de estudio de <strong>Gestión de Datos</strong> (UTN-FRT): de los archivos y los árboles B al modelo Entidad-Relación, el álgebra, la normalización, SQL, la seguridad y las transacciones. Con un motor SQL de verdad en el navegador.</p>
          <p class="acciones"><a class="btn primary" href="#/${sig.id}">${empezado ? `Seguir: ${sig.title}` : 'Empezar por la Unidad I'}</a><a class="btn" href="#/consola">Abrir la consola SQL</a></p>
        </div>
        <figure class="papel" aria-label="Consulta de ejemplo: el temario de la materia como resultado de un SELECT">
          <pre class="hero-sql"><span class="prompt" aria-hidden="true">gd=&gt;</span> <code></code><span class="cursor" aria-hidden="true"></span></pre>
          <div class="table-wrap"><table class="listado hero-res">
            <thead><tr><th>unidad</th><th>tema</th><th>parcial</th></tr></thead>
            <tbody>${MODULOS.map((m, i) => `<tr style="--i:${i}"><td>${m.tema}</td><td><a href="#/${leccionesDe(m.id)[0].id}">${m.title}</a></td><td>${m.unit === 'p1' ? '1.º' : '2.º'}</td></tr>`).join('')}</tbody>
          </table></div>
          <figcaption class="res-pie">(${MODULOS.length} filas)</figcaption>
        </figure>
      </section>

      <section class="seguir" aria-label="Tu avance">
        <p><strong>${n(LECCIONES.filter((l) => hechas.has(l.id)).length)} de ${n(LECCIONES.length)}</strong> lecciones completas. ${pendientes ? `Tenés <a href="#/repaso">${pendientes} ${pendientes === 1 ? 'pregunta' : 'preguntas'} para repasar</a>.` : 'Las preguntas que falles van a aparecer en Repasar.'}</p>
      </section>

      ${PARCIALES.map((u) => `<section class="parcial-sec" data-u="${u.id}" aria-labelledby="t-${u.id}">
        <h2 id="t-${u.id}"><span class="h2-par">${u.title}</span>${u.name}</h2>
        <ol class="mods">${modulosDe(u.id).map(filaModulo).join('')}</ol>
        <p class="acciones"><a class="btn sm" href="#/simulacro/${u.id}">Simulacro del ${u.title.toLowerCase()}</a></p>
      </section>`).join('')}

      <section class="herr-sec" aria-labelledby="t-herr">
        <h2 id="t-herr">Para el examen</h2>
        <ul class="herr">
          <li><a href="#/consola">${icono('consola', 26)}<strong>Consola SQL</strong><span>SQLite real con las bases de la biblioteca, la empresa de los TP y las películas.</span></a></li>
          <li><a href="#/parciales">${icono('parciales', 26)}<strong>Parciales y finales</strong><span>${EXAMENES.length} exámenes modelo resueltos consigna por consigna.</span></a></li>
          <li><a href="#/proyectos">${icono('proyectos', 26)}<strong>Proyectos</strong><span>${PROYECTOS.length} trabajos guiados por hitos, de la biblioteca al integrador FitChain.</span></a></li>
          <li><a href="#/integral">${icono('integral', 26)}<strong>Integral</strong><span>${PREGUNTAS_INTEGRAL.length} preguntas difíciles que cruzan unidades, con reloj de 90 minutos.</span></a></li>
          <li><a href="#/fichas">${icono('fichas', 26)}<strong>Fichas</strong><span>Lo que se pide de memoria: ACID, formas normales, acciones referenciales.</span></a></li>
          <li><a href="#/apuntes">${icono('apuntes', 26)}<strong>Apuntes de compañeros</strong><span>Apuntes y resúmenes en PDF de Juana Vicente y Malena Musumeci.</span></a></li>
          <li><a href="#/repaso">${icono('repasar', 26)}<strong>Repasar</strong><span>${n(PREGUNTAS.length)} preguntas en las lecciones; las que fallás vuelven acá.</span></a></li>
        </ul>
      </section>

      <section class="gracias" aria-labelledby="t-gracias">
        <h2 id="t-gracias">Agradecimientos</h2>
        <p>Gracias a <strong>Daniel Escalante</strong> (3K3), que compartió sus apuntes, notas de clase y material de la materia. De ahí salieron la lección de antipatrones, la de jerarquías y criterios de diseño, la planilla de médicos que normalizó su grupo, la cartilla de 34 ejercicios de modelado, la práctica progresiva con películas, las consignas del TFI y varios agregados (las reglas de Codd, el renombre, OLTP y OLAP). También al grupo de Francisco Miguel Pérez y Florencia Noelia Pérez (3K2), cuyo TFI se tomó como referencia para las consignas finales.</p>
      </section>

      <section class="otras" aria-labelledby="t-otras">
        <h2 id="t-otras">Otras guías de la UTN</h2>
        ${OTRAS_GUIAS.map((g) => `<h3>${g.anio}</h3><ul class="otras-l">${g.guias.map(([t, d, r]) => `<li><a href="https://franco704.github.io/${r}/">${t}</a><span>${d}</span></li>`).join('')}</ul>`).join('')}
        <p class="muted-s">Código en <a href="${REPO}">GitHub</a>. El progreso se guarda solo en este navegador.</p>
      </section>
    </div>`;

  // La consulta se escribe letra por letra y después se imprime el resultado
  const code = main.querySelector('.hero-sql code'), papel = main.querySelector('.papel');
  if (sinMovimiento()) { code.textContent = CONSULTA; papel.classList.add('listo'); return null; }
  let i = 0;
  const t = setInterval(() => {
    code.textContent = CONSULTA.slice(0, ++i);
    if (i >= CONSULTA.length) { clearInterval(t); papel.classList.add('listo'); }
  }, 38);
  return () => clearInterval(t);
}
