/* ============================================================
   SISTEMA DE USUARIOS  (Sprint 5)
   Autor: Bruno Casanova
   ------------------------------------------------------------
   Sin servidor: los usuarios se guardan en el navegador (localStorage),
   asi la sesion sigue abierta al recargar la pagina.
   Guarda: nombre, clave (con hash simple), partidas completadas y
   cuantas veces llego a cada final (A, B, C) y a Game Over.
   ============================================================ */
const CLAVE_USUARIOS = 'idc_usuarios_v1';
const CLAVE_SESION = 'idc_sesion_v1';

function leerUsuarios() {
  try { return JSON.parse(localStorage.getItem(CLAVE_USUARIOS)) || {}; }
  catch (e) { return {}; }
}

function guardarUsuarios(lista) {
  localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
}

/* Hash simple para no guardar la clave tal cual. No es seguridad real:
   es un TP escolar, pero esta bien explicar que no se guarda en texto plano. */
function huella(texto) {
  let h = 5381;
  for (let i = 0; i < texto.length; i++) h = ((h << 5) + h + texto.charCodeAt(i)) >>> 0;
  return 'h' + h.toString(36);
}

function usuarioValido(nombre) {
  return typeof nombre === 'string' && nombre.trim().length >= 2 && nombre.trim().length <= 14;
}

function registrarUsuario(nombre, clave) {
  nombre = nombre.trim();
  if (!usuarioValido(nombre)) return { ok: false, error: 'El nombre necesita entre 2 y 14 caracteres.' };
  if (!clave || clave.length < 4) return { ok: false, error: 'La clave necesita 4 caracteres o mas.' };
  const lista = leerUsuarios();
  if (lista[nombre]) return { ok: false, error: 'Ese usuario ya existe. Inicia sesion.' };
  lista[nombre] = { clave: huella(clave), partidas: 0, finales: { A: 0, B: 0, C: 0 }, gameover: 0, creado: new Date().toISOString() };
  guardarUsuarios(lista);
  localStorage.setItem(CLAVE_SESION, nombre);
  return { ok: true, nombre: nombre };
}

function iniciarSesion(nombre, clave) {
  nombre = (nombre || '').trim();
  const lista = leerUsuarios();
  const u = lista[nombre];
  if (!u) return { ok: false, error: 'No existe ese usuario. Crea una cuenta.' };
  if (u.clave !== huella(clave || '')) return { ok: false, error: 'La clave no coincide.' };
  localStorage.setItem(CLAVE_SESION, nombre);
  return { ok: true, nombre: nombre };
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
}

/* Devuelve el usuario de la sesion, o null. Al recargar sigue estando. */
function usuarioActual() {
  const nombre = localStorage.getItem(CLAVE_SESION);
  if (!nombre) return null;
  const lista = leerUsuarios();
  if (!lista[nombre]) { localStorage.removeItem(CLAVE_SESION); return null; }
  return { nombre: nombre, datos: lista[nombre] };
}

/* Se llama al llegar a un final ('A','B','C') o a Game Over ('GO'). */
function registrarPartida(clave) {
  const sesion = usuarioActual();
  if (!sesion) return;
  const lista = leerUsuarios();
  const u = lista[sesion.nombre];
  if (!u) return;
  u.partidas = (u.partidas || 0) + 1;
  if (clave === 'GO') u.gameover = (u.gameover || 0) + 1;
  else if (clave === 'A' || clave === 'B' || clave === 'C') {
    u.finales = u.finales || { A: 0, B: 0, C: 0 };
    u.finales[clave] = (u.finales[clave] || 0) + 1;
  }
  u.ultima = new Date().toISOString();
  guardarUsuarios(lista);
}
