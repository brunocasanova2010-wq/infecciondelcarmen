/* ============================================================
   MOTOR DEL JUEGO  (Sprint 4)
   Integracion: Tomas Grzona
   ------------------------------------------------------------
   Conecta datos.js + variables.js + finales.js con la interfaz.
   Maneja: pantalla de inicio, render de escenas, decisiones,
   actualizacion de variables, Game Over independiente y finales.

   CAMBIO DEL SPRINT 4 (devolucion):
   una opcion cuyos recursos no alcanzan ahora queda con el boton
   DESHABILITADO de verdad (disabled). No se puede clickear, no avanza
   y NO aplica ninguna consecuencia alternativa escondida.
   ============================================================ */

let escenaActual = null;

/* --- Referencias al DOM --- */
const $ = (sel) => document.querySelector(sel);

function mostrarPantalla(id) {
  document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
  $(id).classList.add('activa');
}

/* Actualiza la barra de estado (HUD) con animacion de cambio. */
function actualizarHUD() {
  const barras = {
    salud: $('#barra-salud'),
    moral: $('#barra-moral')
  };
  barras.salud.style.width = estado.salud + '%';
  barras.moral.style.width = estado.moral + '%';
  $('#valor-salud').textContent = estado.salud + '%';
  $('#valor-moral').textContent = estado.moral;
  $('#valor-recursos').textContent = estado.recursos + ' / 5';
  $('#valor-llaves').textContent = estado.llaves ? 'Si' : 'No';
  $('#icono-llave').hidden = !estado.llaves;
  $('#icono-perro').hidden = !estado.perro;
  $('#valor-perro').textContent = estado.perroMuerto ? 'Murió' : (estado.perroPerdido ? 'Perdido' : (estado.perroDejado ? 'En la escuela' : (estado.perroAliado ? 'Sí' : 'No')));
  $('#icono-llave').hidden = !estado.llaves;

  // Cambio visual del indicador segun nivel de salud (consecuencia visible).
  barras.salud.classList.toggle('critico', estado.salud <= 25);

  // Efecto de "flash" al cambiar: dispara animacion CSS.
  const hud = $('#hud');
  hud.classList.remove('cambio');
  void hud.offsetWidth; // reinicia la animacion
  hud.classList.add('cambio');
}

/* Dibuja una escena por su id. */
function renderEscena(id) {
  if (id === 'FINAL') { renderFinal(); return; }

  escenaActual = id;
  const esc = ESCENAS[id];
  const escena = $('#pantalla-juego');

  escena.style.backgroundImage = "url('" + RUTAS.fondos + esc.fondo + "')";
  $('#etiqueta-etapa').textContent = id === 'PATIO' && !estado.perro ? 'Patio · La reja caída' : esc.titulo;
  $('#retrato').src = RUTAS.personajes + esc.personaje;
  $('#retrato').alt = esc.personaje;
  $('#capa-fondo-nota').textContent = esc.titulo;
  const titulos = historial.map(p => ESCENAS[p.escena].titulo).concat(esc.titulo);
  const cortos = [];
  titulos.forEach(t => {
    let c = t.split(' · ')[0].trim();
    if (cortos.length && cortos[cortos.length - 1] === c) {
      const resto = (t.split(' · ')[1] || '').replace(/^(El|La|Los|Las) /, '');
      if (resto) c = c + ' (' + resto + ')';
    }
    cortos.push(c);
  });
  $('#ruta-recorrida').textContent = 'Recorrido: ' + cortos.join(' → ');
  const ico = $('#icono-escena');
  ico.hidden = !esc.icono;
  if (esc.icono) ico.src = '../assets/iconos/' + esc.icono; else ico.removeAttribute('src');
  const anim = $('#animacion-escena');
  anim.hidden = !esc.animacion;
  $('#retrato').hidden = !!esc.animacion || (id === 'PATIO' && !estado.perro);
  if (esc.animacion) anim.src = RUTAS.animacion + esc.animacion;
  else anim.removeAttribute('src');

  // Panel narrativo con animacion de aparicion.
  const panel = $('#panel-narrativo');
  panel.classList.remove('aparece');
  void panel.offsetWidth;
  panel.classList.add('aparece');
  let texto = esc.texto;
  if (estado.perroDejado && id === 'N1') {
    texto = 'Suena el timbre y nadie se ríe. Rocco, el perro de la escuela, quedó en un aula cerrada con agua y comida porque eligieron no llevarlo. Mateo cuenta a los chicos: falta Tomás, que estaba en el laboratorio. Afuera se escuchan gritos. Hay un minuto, una herramienta y cuatro salidas.';
  }
  if (id === 'PATIO' && !estado.perro) {
    texto = 'La reja del patio está caída y el portón de chapa tiene una bisagra arrancada. Del otro lado hay una silueta que se mueve despacio. El grupo tiene que cruzar sin Rocco: levantar la reja, rodear por la pared del buffet o ir al gimnasio. Nadie va a distraer a la silueta por ellos.';
  }
  if (estado.perroPerdido && id === 'REFUGIO') {
    texto = 'Mateo mira hacia el portón: Rocco quedó del otro lado y ya no pueden volver. No saben si está bien. ' + texto;
  }
  if (estado.perroMuerto && id === 'GALERIA') {
    texto = 'Mateo todavía sostiene la correa vacía. Rocco murió en el patio y nadie se anima a nombrarlo. El grupo llega a la galería: ahora tienen que cuidarse sin él. ' + texto;
  }
  if (estado.perroMuerto && id === 'REFUGIO') {
    texto = texto.replace('un perro que no es Rocco', 'un perro que les recuerda a Rocco');
  }
  $('#texto-escena').textContent = texto;

  // Botones de decision.
  const cont = $('#opciones');
  cont.innerHTML = '';
  esc.opciones.forEach((op) => {
    const btn = document.createElement('button');
    btn.className = 'btn-opcion';
    const disponible = opcionDisponible(op);
    if (!disponible) {
      btn.classList.add('bloqueada');
      btn.disabled = true;               // realmente no se puede clickear
      btn.setAttribute('aria-disabled', 'true');
      btn.textContent = op.texto + (op.requiere.llaves ? '  (faltan las llaves)' : (op.requiere.perro ? '  (necesitás a Rocco)' : '  (te faltan recursos)'));
      btn.title = op.requiere.llaves ? 'Buscá las llaves en la preceptoría.' : (op.requiere.perro ? 'Rocco tiene que venir con el grupo.' : 'Necesitás ' + op.requiere.recursos + ' recurso(s).');
      btn.addEventListener('click', (ev) => ev.preventDefault());
    } else {
      btn.textContent = op.texto;
      btn.addEventListener('click', () => elegir(op, id));
    }
    if (!estado.perro && id === 'N1') btn.textContent = btn.textContent.replace(', con Rocco adelante', '');
    cont.appendChild(btn);
  });

  actualizarHUD();
  mostrarPantalla('#pantalla-juego');
}

/* Procesa la eleccion de una opcion. */
function elegir(op, idEscena) {
  // Doble seguro: si de algun modo llega una opcion sin recursos, no pasa nada.
  if (!opcionDisponible(op)) {
    $('#aviso').textContent = 'Te faltan recursos para esta opcion.';
    mostrarAviso();
    return;
  }

  aplicarEfectos(op.efectos || {}, op.set || null);
  registrarPaso(idEscena, op.texto);
  actualizarHUD();

  // Game Over independiente: se evalua ANTES de seguir navegando.
  if (esGameOver()) { renderGameOver(); return; }

  renderEscena(op.destino);
  if (op.aviso) { $('#aviso').textContent = op.aviso; mostrarAviso(); }
}

function mostrarAviso() {
  const a = $('#aviso');
  a.classList.remove('oculto');
  a.classList.add('visible');
  setTimeout(() => { a.classList.remove('visible'); a.classList.add('oculto'); }, 8000);
}

function renderFinal() {
  const clave = calcularFinal(estado);
  registrarPartida(clave);
  pintarProgreso();
  const f = textoFinal(clave, estado);
  $('#titulo-final').textContent = f.titulo;
  $('#cuerpo-final').textContent = f.cuerpo;
  $('#ruta-recorrida').textContent = '';
  $('#resumen-final').innerHTML =
    'Salud: <b>' + estado.salud + '%</b> &middot; Moral: <b>' + estado.moral +
    '</b> &middot; Recursos: <b>' + estado.recursos + '</b> &middot; Llaves: <b>' +
    (estado.llaves ? 'Si' : 'No') + '</b>';
  $('#pantalla-final').className = 'pantalla final-' + clave + ' activa';
  mostrarPantalla('#pantalla-final');
}

function renderGameOver() {
  registrarPartida('GO');
  pintarProgreso();
  $('#titulo-gameover').textContent = TEXTO_GAME_OVER.titulo;
  $('#cuerpo-gameover').textContent = TEXTO_GAME_OVER.cuerpo;
  mostrarPantalla('#pantalla-gameover');
}

function terminarIntro() {
  const video = $('#video-intro');
  video.pause();
  mostrarPantalla('#pantalla-rocco');
}
function empezar() {
  reiniciarEstado();
  mostrarPantalla('#pantalla-intro');
  const video = $('#video-intro');
  video.currentTime = 0;
  $('#mensaje-intro').textContent = 'Después del video elegís si Rocco viene con el grupo.';
  video.play().catch(() => {
    $('#mensaje-intro').textContent = 'Tocá reproducir para ver la intro o elegí Saltar intro.';
  });
}


/* --- Enlaces de la interfaz --- */
window.addEventListener('DOMContentLoaded', () => {
  $('#btn-empezar').addEventListener('click', empezar);
  $('#video-intro').addEventListener('ended', terminarIntro);
  $('#video-intro').addEventListener('error', () => {
    $('#mensaje-intro').textContent = 'No se pudo cargar el video. Podés seguir con Saltar intro.';
  });
  $('#btn-saltar-intro').addEventListener('click', terminarIntro);
  $('#btn-con-rocco').addEventListener('click', () => { elegirCompania(true); renderEscena('N1'); });
  $('#btn-sin-rocco').addEventListener('click', () => { elegirCompania(false); renderEscena('N1'); });
  $('#btn-reiniciar-final').addEventListener('click', () => mostrarPantalla('#pantalla-inicio'));
  $('#btn-reiniciar-go').addEventListener('click', () => mostrarPantalla('#pantalla-inicio'));
});


/* ---------------- Sistema de usuarios (Sprint 5) ----------------
   Saludo, botón habilitado y progreso. La sesión vive en localStorage:
   al recargar la página sigue abierta. */
function pintarProgreso() {
  const sesion = usuarioActual();
  const saludo = $('#saludo');
  const prog = $('#progreso');
  const btnJugar = $('#btn-empezar');
  const btnSalir = $('#btn-salir');
  const pista = $('#pista-login');
  if (!sesion) {
    saludo.textContent = '¡Hola, invitado!';
    $('#form-sesion').classList.remove('oculto');
    btnSalir.classList.add('oculto');
    prog.textContent = '';
    btnJugar.disabled = true;
    pista.classList.remove('oculto');
    pista.textContent = 'Creá una cuenta o iniciá sesión para jugar y guardar tu progreso.';
    return;
  }
  const d = sesion.datos;
  const f = d.finales || { A: 0, B: 0, C: 0 };
  saludo.textContent = '¡Hola, ' + sesion.nombre + '!';
  $('#form-sesion').classList.add('oculto');
  btnSalir.classList.remove('oculto');
  btnJugar.disabled = false;
  pista.classList.add('oculto');
  prog.textContent = 'Partidas completadas: ' + (d.partidas || 0) +
    ' · Final A: ' + (f.A || 0) + ' · Final B: ' + (f.B || 0) +
    ' · Final C: ' + (f.C || 0) + ' · Game Over: ' + (d.gameover || 0);
}

function avisoUsuario(texto) {
  $('#mensaje-usuario').textContent = texto || '';
}

window.addEventListener('DOMContentLoaded', () => {
  pintarProgreso();
  $('#btn-registrar').addEventListener('click', () => {
    const r = registrarUsuario($('#usuario-nombre').value, $('#usuario-clave').value);
    avisoUsuario(r.ok ? '' : r.error);
    if (r.ok) { $('#usuario-clave').value = ''; pintarProgreso(); }
  });
  $('#btn-entrar').addEventListener('click', () => {
    const r = iniciarSesion($('#usuario-nombre').value, $('#usuario-clave').value);
    avisoUsuario(r.ok ? '' : r.error);
    if (r.ok) { $('#usuario-clave').value = ''; pintarProgreso(); }
  });
  $('#btn-salir').addEventListener('click', () => { cerrarSesion(); pintarProgreso(); });
});
