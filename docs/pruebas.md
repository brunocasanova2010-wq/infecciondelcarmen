# Pruebas y evidencias
**Sprint 5 · doce lugares × cuatro opciones**

---

## 1. Cómo se corren

Abrir una terminal en la carpeta del proyecto y escribir:

```
node tools/prueba_rutas.js
node tools/prueba_reglas.js
node tools/balance.js
```

No hace falta instalar nada: Node ya viene con lo necesario.

---

## 2. Resultado de las pruebas de estructura (15/15)

| # | Prueba | Resultado |
|---|---|---|
| 1 | Todo destino existe | OK |
| 2 | Todos los fondos existen en disco | OK |
| 3 | Todos los personajes existen | OK |
| 4 | Sin lugares huérfanos (todos se pueden visitar) | OK |
| 5 | Ningún camino retrocede de etapa | OK |
| 6 | El mapa no tiene vueltas en círculo | OK |
| 7 | Desde el aula se abren 4 lugares distintos | OK — Pasillo, Buffet, Patio, Preceptoría |
| 8 | 12 lugares con 12 fondos distintos | OK — 12 / 12 |
| 9 | Cada lugar tiene exactamente 4 opciones | OK — ninguno con 2, 3 o 5 |
| 10 | 12 lugares × 4 opciones = 48 decisiones | OK — 48 |
| 11 | Todos los caminos llegan a un desenlace | OK — 2.369 partidas |
| 12 | Se alcanzan los 3 finales | OK — A=170, B=684, C=1.515 |
| 13 | Sin llaves, la camioneta está bloqueada | OK |
| 14 | Rocco arranca con el grupo y amortigua el daño | OK — con Rocco −15 / sin Rocco −20 |
| 15 | La animación del equipo está en el juego | OK |

## 3. Resultado de las pruebas de reglas (9/9)

| # | Prueba | Resultado |
|---|---|---|
| 1 | El estado inicial está dentro de los rangos | OK |
| 2 | Los valores se recortan al máximo | OK |
| 3 | Los valores se recortan al mínimo | OK |
| 4 | La moral en 0 descuenta salud **una sola vez** | OK — 100 → 80, y en la siguiente decisión sigue en 80 |
| 5 | El final A es más exigente que el B | OK |
| 6 | Con todo en orden, la camioneta da A | OK |
| 7 | Con salud baja, la camioneta **no** da A | OK |
| 8 | El refugio da B | OK |
| 9 | Salir a pie da C aunque esté todo bien | OK |

## 4. Prueba en el navegador

Se jugó el juego de punta a punta en Chromium, abriendo `webapp/index.html` (no solo se abrió la pantalla): **cuatro recorridos completos, con los tres finales**.

| Recorrido | Camino | Termina en |
|---|---|---|
| 1 | Aula → Pasillo → Laboratorio → Galería → Preceptoría → Estacionamiento → Camioneta | **FINAL A** |
| 2 | Aula → Patio → Galería → Estacionamiento → Estación de servicio | **FINAL B** |
| 3 | Aula → Pasillo → Gimnasio → Calle | **FINAL C** |
| 4 | Aula → Buffet | (se usa para la captura del buffet) |

- **0 errores de JavaScript** en consola en los cuatro recorridos.
- Los **12 lugares** muestran **4 botones** (se contaron en el navegador, no a ojo).
- Las **12 imágenes de fondo** cargaron (se midió el ancho natural de cada archivo: 2133 px las del equipo, 1280 px las nuevas).
- La sesión se mantiene al recargar la página.
- En celular (390 × 844) los 4 botones entran sin scroll: el último termina en 814 px de 844.

Capturas: `docs/capturas/` (18 imágenes: inicio de sesión, los 12 lugares, los 3 finales y 2 del celular).

## 5. Qué NO está probado

- **No** se probó en Safari ni en Firefox: solo Chromium.
- **No** hay servidor: los usuarios viven en el `localStorage` del navegador. Si se borra la caché, se pierden las cuentas.
- **No** se probó con muchos usuarios a la vez (no aplica: no hay backend).
- **No** hay música ni sonido: el juego es mudo a propósito (el equipo no llegó con los audios).
