# Arte y defensa
**Santino (arte) · Sprint 5**

---

## 1. Inventario de arte del juego

### Fondos (12, uno por lugar)

| Lugar | Archivo | Origen |
|---|---|---|
| Aula 3° B | `Fondo_01_Aula.svg` | equipo (Sprint 2) |
| Pasillo norte | `Fondo_02_Pasillo.svg` | equipo |
| Buffet | `Fondo_03_Buffet.svg` | equipo |
| Laboratorio | `Fondo_04_Laboratorio.svg` | equipo |
| Gimnasio | `Fondo_05_Gimnasio.svg` | equipo |
| Estacionamiento | `Fondo_06_Estacionamiento.svg` | equipo |
| Patio · Rocco se planta | `Patio.svg` | nuevo (prototipo, rediseñado) |
| Galería | `Galeria.svg` | nuevo (prototipo) |
| Preceptoría | `Oficina.svg` | nuevo (prototipo) |
| Camioneta | `Camioneta.svg` | nuevo (prototipo) |
| Calle | `Calle.svg` | nuevo (prototipo) |
| Estación de servicio | `Refugio.svg` | nuevo (prototipo) |

**Los seis nuevos son dibujos de prototipo hechos con formas planas para que cada lugar tenga su propia imagen.** No son obra de Santino: están para que el juego no repita escenario, y él los reemplaza uno por uno **con el mismo nombre de archivo**, sin tocar código.

### Personajes y objetos

| Archivo | Qué es | Capas |
|---|---|---|
| `Personaje_Rocco.svg` / `rocco.ai` | Rocco, el perro del colegio | 10: sombra, cola, patas traseras, cuerpo, patas delanteras, collar, cabeza, oreja, detalles, chapa |
| `Objeto_Llave.svg` / `llave.ai` | Llave de la camioneta | 4: aro, llave grande, llave chica, brillo |
| `Objeto_Collar.svg` / `collar.ai` | Collar con chapa «3° B» | 4: correa, argolla, chapa, grabado |
| `boceto_rocco.svg` | boceto previo, antes de pasar a curvas | — |

Fuentes editables: `docs/arte/` (`.ai`, `.svg`, `.png` de cada uno).

### Animación

`webapp/assets/animacion/Animacion_Mateo.gif` — adaptación del `.fla` del equipo (6 capas, 45 fotogramas a 15 fps, 3 segundos). El `.fla` original queda en la misma carpeta como respaldo. Aparece en tres momentos: aula, camioneta y calle.

---

## 2. Mapa de bits vs. vector (la pregunta de la defensa)

| | Mapa de bits (PNG, JPG, GIF) | Vector (SVG, AI) |
|---|---|---|
| Qué guarda | una grilla de píxeles con color | puntos, curvas y rellenos (fórmulas) |
| Al agrandar | se pixela | se mantiene nítido |
| Peso | crece con la resolución | suele ser liviano |
| Para qué sirve | fotos, texturas, animación ya exportada | logos, personajes, fondos planos |
| En el TP | `rocco.png`, `Animacion_Mateo.gif` | `Personaje_Rocco.svg`, los 12 fondos |

**Frase para decir:** «El PNG es una foto del dibujo; el SVG es el dibujo. Por eso el mismo Rocco se ve nítido en el celular y en el proyector.»

**Por qué la animación sí es mapa de bits:** un GIF guarda fotogramas ya dibujados, píxel por píxel. Es la forma en que el navegador puede reproducir el `.fla` sin el programa de Adobe.

---

## 3. Edición simple en vivo

1. Abrir `docs/arte/llave.ai` en Illustrator (el archivo es un PDF vectorial compatible: Illustrator lo abre y conserva los vectores agrupados).
2. Panel **Capas** → desbloquear **«brillo»**.
3. Flecha blanca (**selección directa**) → tocar un punto de ancla del brillo.
4. Arrastrar el manejador para cambiar la curva.
5. **Ventana → Color** → cambiar el amarillo por un dorado más oscuro.
6. **Archivo → Exportar → Exportar como → SVG**, con el mismo nombre.
7. Recargar el juego: el ícono del HUD cambia solo, porque el HTML apunta a ese archivo.

> Ese último paso es el argumento más fuerte de la entrega: **el arte y el código están desacoplados por el nombre del archivo**.

---

## 4. Lo que queda pendiente del lado del arte

- Los 6 fondos nuevos son de prototipo: Santino los reemplaza con su versión final, mismo nombre.
- La animación es una adaptación del `.fla`; una exportación nativa desde Adobe Animate (MP4 o secuencia PNG) se vería mejor.
- Rocco tiene una sola pose: falta una pose de «herido» para el momento de la reja.
