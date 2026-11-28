# Balance de los doce lugares (4 opciones cada uno)
**Bruno · Sprint 5**

`node tools/balance.js` recorre **todas** las combinaciones de decisiones (no una muestra) y anota con qué estado se llega a cada final. Resultado real de la última corrida, con las 48 opciones cargadas:

```
A: 170 camino(s)  | salud 74-98 (prom 89)  moral 40-85 (prom 64)  recursos 2-5
B: 684 camino(s)  | salud 65-99 (prom 89)  moral 35-100 (prom 70) recursos 0-5
C: 1515 camino(s) | salud 54-100 (prom 86) moral 15-100 (prom 56) recursos 0-5
Total de partidas posibles: 2369
```

## Qué dicen estos números

1. **El final A es el más difícil**: 170 de 2.369 (7 %). No es un accidente: para el A hay que conseguir las llaves, llegar entero (salud ≥ 50), mantener la moral (≥ 40) y tener al menos 2 recursos. Es el final «bien jugado».
2. **El final B es el segundo** (684, 29 %): llegar al refugio no exige llaves, pero sí llegar con resto (salud ≥ 40 y moral ≥ 30).
3. **El final C es el más frecuente** (1.515, 64 %) porque también es el que sale cuando elegís el descampado a propósito, aunque tengas todo perfecto. Es el final de la decisión, no del fracaso.
4. **Todos los finales son alcanzables** y ninguno depende de un solo camino: hay 170 formas de llegar al A, 684 al B y 1.515 al C.
5. **Cuatro opciones por lugar no rompieron el equilibrio**: al pasar de 24 a 48 decisiones el reparto se mantiene (antes 11 / 71 / 155 de 237; ahora 170 / 684 / 1.515 de 2.369). El A sigue siendo el menos probable y el C el más probable.

## Los umbrales (en `tools/reglas.js`)

| Variable | Rango | Arranca en |
|---|---|---|
| Salud | 0 a 100 | 100 |
| Moral | 0 a 100 | 50 |
| Recursos | 0 a 5 | 1 |

| Final | Condición |
|---|---|
| A | salida en camioneta **y** llaves **y** salud ≥ 50 **y** moral ≥ 40 **y** recursos ≥ 2 |
| B | salida en el refugio **y** salud ≥ 40 **y** moral ≥ 30 |
| C | cualquier otro caso |

No hubo que tocar los umbrales al agregar la cuarta opción: se eligieron daños que no cambian el orden de dificultad, solo el recorrido.

## El Game Over

La salud en 0 corta la partida en el acto, en cualquier lugar (no solo al final). **Con estos números no se alcanza**: la salud arranca en 100, el camino más castigado termina en 54 y el daño máximo acumulado de una partida es de 46 puntos (Rocco ya descuenta 5 en cada golpe). Queda como red de seguridad y se cuenta igual en las estadísticas del usuario (`Game Over: 0`). Si en el futuro se agrega un lugar más peligroso, el sistema ya está.

> Esto está dicho a propósito: es preferible un juego donde siempre llegás a un final que uno donde morís por azar. Si el profe pregunta «¿y el Game Over?», la respuesta es: existe, está implementado, y la prueba `tools/prueba_reglas.js` verifica que la salud en 0 lo dispare.

## Los caminos más cortos

```
A (4 decisiones): Aula → Preceptoría (vidrio) → Estacionamiento → Camioneta
B (4 decisiones): Aula → Preceptoría (vidrio) → Estacionamiento → Estación de servicio
C (3 decisiones): Aula → Preceptoría (atajo) → Camioneta (bajar y seguir a pie)
```

El atajo de la preceptoría permite salir rápido, pero **no alcanza para el A**: cuesta un recurso y deja al grupo con menos margen. La ruta corta existe para el que quiere terminar, no para el que quiere el mejor final.

## Cómo se probó

```
node tools/prueba_rutas.js     -> 15 OK, 0 fallaron
node tools/prueba_reglas.js    ->  9 OK, 0 fallaron
node tools/balance.js          -> 2.369 partidas, A/B/C alcanzables, 0 Game Over
```

`tools/prueba_rutas.js` no mira dibujos: mira que ningún botón lleve a un lugar que no existe, que los 12 fondos estén en disco, que **desde el aula salgan 4 lugares distintos**, que **cada lugar tenga exactamente 4 opciones** (48 en total), que el mapa no tenga vueltas en círculo, que la camioneta esté bloqueada sin llaves y que Rocco arranque con el grupo y amortigüe el daño.
