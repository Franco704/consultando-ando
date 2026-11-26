// #/consola/<base>: SQLite real en el navegador con las dos bases de la guía, para practicar cualquier consulta.
import { $, esc } from '../nucleo/dom.js';
import { almacen } from '../nucleo/almacen.js';
import { BASES, crearBase, ejecutar } from '../motor/sqlite.js';
import { pintarSalida, esquemaHTML, editor } from '../laboratorios/sql.js';

const EJEMPLOS = {
  biblioteca: [
    ['Libros con su editorial', 'SELECT l.titulo, e.nombre AS editorial, e.pais\nFROM libros l\nJOIN editoriales e ON e.cod_editorial = l.cod_editorial\nORDER BY l.titulo;'],
    ['Préstamos de marzo de 2002', "SELECT p.cod_ejemplar, l.titulo, s.apellido, s.nombres\nFROM prestamos p\nJOIN ejemplares x ON x.cod_ejemplar = p.cod_ejemplar\nJOIN libros l ON l.cod_libro = x.cod_libro\nJOIN socios s ON s.cod_socio = p.cod_socio\nWHERE p.fecha_prestamo BETWEEN '2002-03-01' AND '2002-03-31'\nORDER BY p.cod_ejemplar DESC;"],
    ['Autores por nacionalidad', 'SELECT nacionalidad, COUNT(*) AS cantidad\nFROM autores\nGROUP BY nacionalidad\nORDER BY nacionalidad;'],
    ['Libros con más de dos autores', 'SELECT l.titulo, COUNT(*) AS autores\nFROM libros l\nJOIN libro_autor la ON la.cod_libro = l.cod_libro\nGROUP BY l.cod_libro, l.titulo\nHAVING COUNT(*) > 2;'],
  ],
  peliculas: [
    ['Todas las películas', 'SELECT * FROM peliculas;'],
    ['Las de John Lasseter', "SELECT titulo, anio FROM peliculas WHERE director = 'John Lasseter' ORDER BY anio;"],
    ['Recaudación total', 'SELECT p.titulo, t.ventas_eeuu + t.ventas_resto AS total\nFROM peliculas p JOIN taquilla t ON t.pelicula_id = p.id\nORDER BY total DESC;'],
    ['Sin taquilla cargada', 'SELECT p.titulo FROM peliculas p\nLEFT JOIN taquilla t ON t.pelicula_id = p.id\nWHERE t.pelicula_id IS NULL;'],
  ],
  empresa: [
    ['Empleados con su departamento', 'SELECT e.apellido, e.nombre, d.nombre AS departamento\nFROM empleado e\nLEFT JOIN departamento d ON d.id = e.depto_id\nORDER BY e.apellido;'],
    ['Salarios por departamento', 'SELECT d.nombre, COUNT(e.dni) AS empleados,\n       AVG(e.salario) AS promedio, MIN(e.salario) AS minimo, MAX(e.salario) AS maximo\nFROM departamento d\nLEFT JOIN empleado e ON e.depto_id = d.id\nGROUP BY d.id, d.nombre;'],
    ['Ganan más que su gerente', 'SELECT e.apellido, e.salario, g.apellido AS gerente, g.salario AS salario_gerente\nFROM empleado e\nJOIN departamento d ON d.id = e.depto_id\nJOIN empleado g ON g.dni = d.gerente_dni\nWHERE e.salario > g.salario;'],
    ['Ventas por sucursal y mes', "SELECT sucursal, strftime('%Y-%m', fecha) AS mes, SUM(total_bruto) AS total\nFROM factura_venta\nGROUP BY sucursal, mes\nORDER BY mes, sucursal;"],
  ],
};

export function vistaConsola(main, arg) {
  const id = BASES[arg] ? arg : almacen.leer('bd-consola-base', 'biblioteca');
  const base = BASES[id];
  document.title = 'Consola SQL, Consultando Ando';
  main.innerHTML = `
    <article class="lesson consola-page">
      <h1>Consola SQL</h1>
      <p class="tldr">SQLite de verdad, corriendo en tu navegador. Las dos bases de la guía se cargan en memoria: podés consultar, insertar, borrar y hasta eliminar tablas sin miedo, porque «Restaurar» las deja como nuevas.</p>
      <nav class="filtro" aria-label="Elegir la base">${Object.values(BASES).map((b) => `<a class="btn sm" href="#/consola/${b.id}"${b.id === id ? ' aria-current="page"' : ''}>${b.nombre}</a>`).join('')}</nav>
      <p class="consola-desc">${base.descripcion}</p>
      <div class="consola">
        <div class="consola-ed">
          <textarea class="sqlx-editor grande" aria-label="Sentencias SQL" spellcheck="false" autocapitalize="off" rows="9">${esc(almacen.leer(`bd-consola-${id}`, EJEMPLOS[id][0][1]))}</textarea>
          <div class="lab-row">
            <button class="btn primary" type="button" data-act="run">Ejecutar</button>
            <button class="btn" type="button" data-act="reset">Restaurar la base</button>
            <span class="atajo">Ctrl + Enter ejecuta. Podés escribir varias sentencias separadas por punto y coma: se muestra el resultado de la última.</span>
          </div>
          <p class="consola-ej">Ejemplos: ${EJEMPLOS[id].map(([t], i) => `<button class="chip-btn" type="button" data-ej="${i}">${t}</button>`).join('')}</p>
          <div class="sqlx-salida" aria-live="polite"></div>
        </div>
        <aside class="consola-esq" aria-label="Esquema de la base"><h2>Esquema</h2><p class="muted-s">Clave primaria subrayada; clave foránea con la tabla a la que apunta.</p><div class="esq-cuerpo">Cargando el motor…</div></aside>
      </div>
    </article>`;
  almacen.guardar('bd-consola-base', id);
  const area = $('textarea', main), salida = $('.sqlx-salida', main);
  let db = null;
  const preparar = async () => {
    try { db?.close(); db = await crearBase(id); $('.esq-cuerpo', main).innerHTML = esquemaHTML(db, base.tablas); return true; }
    catch (e) { $('.esq-cuerpo', main).innerHTML = `<p class="res-error">${esc(e.message)}</p>`; return false; }
  };
  const listo = preparar();
  const correr = async () => {
    if (!(await listo) && !(await preparar())) return;
    almacen.guardar(`bd-consola-${id}`, area.value);
    pintarSalida(salida, ejecutar(db, area.value));
    // Si la sentencia cambió la estructura (CREATE, DROP, ALTER), el esquema se vuelve a leer
    if (/\b(create|drop|alter)\b/i.test(area.value)) $('.esq-cuerpo', main).innerHTML = esquemaHTML(db, db.exec("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY rowid")[0]?.values.map((v) => v[0]) || []);
  };
  editor(area, correr);
  main.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-act]')?.dataset.act, ej = e.target.closest('[data-ej]');
    if (a === 'run') correr();
    if (a === 'reset' && (await preparar())) salida.innerHTML = '<p class="res-ok">La base volvió a sus datos originales.</p>';
    if (ej) { area.value = EJEMPLOS[id][+ej.dataset.ej][1]; correr(); }
  });
}
