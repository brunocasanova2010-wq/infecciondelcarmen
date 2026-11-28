# Guion · Doce lugares, cuatro opciones cada uno
**Infección: Escape del Carmen — Sprint 5**
Guion: Benja · Lógica: Bruno

---

## 1. La historia en dos líneas

Es un simulacro de evacuación en el colegio. A los dos minutos deja de ser simulacro: hay gente corriendo en círculos en el patio y la dirección no contesta. Mateo junta al grupo en el aula de 3° B, con una herramienta en la mano y doce lugares por delante. **No hay un camino correcto: hay tres formas de salir** (la camioneta, la estación de servicio o el descampado) y cada una se gana o se pierde en el recorrido.

Desde la primera pantalla Mateo no está solo: **Rocco, el perro del colegio, se le pega a la pierna y va con él hasta el final**. No es un perro que aparece de golpe en un patio: es el que camina al lado del grupo en cada lugar y el que se planta cuando algo se acerca.

---

## 2. El mapa

Cada lugar ofrece **cuatro botones**. Desde el aula salen cuatro lugares distintos y de ahí en adelante cada uno abre caminos que los otros no tienen. Ningún botón vuelve para atrás: el mapa es un árbol, no un laberinto.

| Lugar (etapa) | Las cuatro salidas |
|---|---|
| Aula 3° B (1) | Pasillo · Buffet · Patio · Preceptoría |
| Pasillo (2) | Laboratorio · Gimnasio · Galería · Preceptoría |
| Buffet (2) | Galería (cargando) · Galería (máquina) · Patio · Preceptoría |
| Patio (3) | Galería (soltar a Rocco) · Preceptoría (la reja) · Galería (rodear) · Gimnasio |
| Laboratorio (3) | Galería (la herramienta) · Galería (la radio) · Preceptoría · Gimnasio |
| Gimnasio (3) | Estacionamiento · Galería · Preceptoría · Calle |
| Galería (3) | Preceptoría · Estacionamiento (portón) · Estacionamiento (ventanales) · Calle |
| Preceptoría (4) | Estacionamiento (vidrio) · Estacionamiento (Rocco) · Camioneta (atajo) · Estacionamiento (sin llaves) |
| Estacionamiento (5) | Camioneta · Calle · Estación de servicio · Calle (forzando el candado) |
| Camioneta (6) | FINAL A · Calle · Estación de servicio · FINAL A (esperando que enfríe) |
| Calle (6) | Estación de servicio · FINAL C · FINAL C (el auto abandonado) · Estación de servicio (puerta de atrás) |
| Estación de servicio (6) | FINAL B · FINAL C · FINAL A · FINAL B (con la radio) |

**Doce lugares, doce fondos, un fondo por lugar.** Antes eran seis etapas en fila: se eligiera lo que se eligiera, se caía en la misma pantalla siguiente y con el mismo dibujo. Ahora desde el aula salen **cuatro lugares distintos** y cada uno tiene **cuatro decisiones**: cuarenta y ocho botones en total, todos con destino real.

---

## 3. Los doce lugares

| # | Lugar | Fondo | Quién aparece | Las cuatro decisiones |
|---|-------|-------|---------------|------------------------|
| 1 | Aula 3° B | `Fondo_01_Aula.svg` | Mateo + Rocco | Pasillo · Buffet · Patio · Preceptoría |
| 2 | Pasillo | `Fondo_02_Pasillo.svg` | Lucas | Laboratorio · Gimnasio · Galería · Preceptoría |
| 3 | Buffet | `Fondo_03_Buffet.svg` | Sofía | Galería · Galería · Patio · Preceptoría |
| 4 | Patio | `Patio.svg` | Rocco + una silueta | Galería · Preceptoría · Galería · Gimnasio |
| 5 | Laboratorio | `Fondo_04_Laboratorio.svg` | Mateo + Tomás | Galería · Galería · Preceptoría · Gimnasio |
| 6 | Gimnasio | `Fondo_05_Gimnasio.svg` | Lucas | Estacionamiento · Galería · Preceptoría · Calle |
| 7 | Galería | `Galeria.svg` | Sofía | Preceptoría · Estacionamiento · Estacionamiento · Calle |
| 8 | Preceptoría | `Oficina.svg` | Mateo | Estacionamiento · Estacionamiento · Camioneta · Estacionamiento |
| 9 | Estacionamiento | `Fondo_06_Estacionamiento.svg` | Sofía | Camioneta · Calle · Estación de servicio · Calle |
| 10 | Camioneta | `Camioneta.svg` | Mateo | FINAL A · Calle · Estación de servicio · FINAL A |
| 11 | Calle | `Calle.svg` | Sobreviviente | Estación de servicio · FINAL C · FINAL C · Estación de servicio |
| 12 | Estación de servicio | `Refugio.svg` | Sobreviviente | FINAL B · FINAL C · FINAL A · FINAL B |

---

## 4. Los textos, lugar por lugar


### 1 · Aula 3° B — «La alarma no era un simulacro»
Suena la chicharra y esta vez nadie se ríe: en el patio hay gente corriendo en círculos y una maestra golpeando la puerta de Dirección. Mateo cuenta cabezas. Falta Tomás, que estaba en el laboratorio. Rocco, el perro del colegio, no se le despega de la pierna: le eriza el lomo y gruñe hacia la puerta. Hay un minuto, una herramienta y cuatro salidas.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Atrancar la puerta con una silla y salir por el pasillo norte | — | moral +5 | Pasillo |
| Bajar al buffet: hay agua y comida para varios días | — | salud −5 | Buffet |
| Saltar por la ventana al patio, con Rocco adelante | — | salud −5, moral +5 | Patio |
| Subir a la preceptoría: ahí guardan las llaves de la camioneta | — | salud −5, moral +5 | Preceptoría |

### 2 · Pasillo — «Cuatro puertas y un ruido»
El pasillo está a oscuras, salvo las luces de emergencia que parpadean. Del laboratorio sale un golpe rítmico, como una mano abierta contra el vidrio. La puerta del gimnasio está abierta de par en par, el corredor de vidrio sigue hasta la galería y al fondo, arriba, queda la escalera de la preceptoría. El ruido no va a esperar a que decidan.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Abrir el laboratorio: alguien golpea desde adentro | — | moral +5 | Laboratorio |
| Seguir de largo hasta el gimnasio | — | salud −10 | Gimnasio |
| Bajar por el corredor de vidrio hasta la galería | — | salud −5 | Galería |
| Subir la escalera de servicio hasta la preceptoría | — | salud −10, moral +5 | Preceptoría |

### 3 · Buffet — «Provisiones y ruido»
Las heladeras siguen frías y la máquina de café gotea sobre el piso. Hay agua, barras de cereal y una lata de duraznos. También hay vidrio roto: cada paso suena como un disparo. Por la ventana se ve el patio, la reja caída y un bulto que se mueve entre los yuyos. Al fondo, la puerta de servicio que usan los auxiliares da a la escalera de la preceptoría.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Cargar las mochilas con todo lo que entre y salir a la galería | — | salud −5, moral +5, recursos +2 | Galería |
| Romper la máquina expendedora y sacar lo que quede | 1 recurso | salud −10, recursos +3 | Galería |
| Pasar por la ventana al patio, sin cargar nada | — | salud −5, moral −5 | Patio |
| Subir por la puerta de servicio a la preceptoría | — | salud −5 | Preceptoría |

### 4 · Patio — «Rocco se planta»
La reja del patio está vencida y el portón de chapa, arrancado de un gozne. Del otro lado del hueco hay una silueta quieta, meciéndose. Rocco se le planta adelante al grupo, con las patas abiertas y el pelo del lomo parado: no ladra, gruñe. Si lo sueltan, gana tiempo. Si lo llaman, los guía por el hueco del fondo.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Soltar a Rocco para que lo distraiga y cruzar | — | salud −10, moral −5 | Galería |
| Levantar la reja caída entre los dos y pasar juntos | 1 recurso | salud −5, moral +15, recursos −1 | Preceptoría |
| Rodear el patio pegado a la pared del buffet | — | salud −5, moral −10 | Galería |
| Cruzar el patio hasta el portón del gimnasio | — | salud −10, moral +5 | Gimnasio |

### 5 · Laboratorio — «Tomás está adentro»
Tomás está del otro lado del vidrio, con un corte en la mano y la radio del colegio apretada contra el pecho. El pestillo está trabado desde adentro y la puerta tiene un vidrio que ya está rajado. «No la fuerces», dice, «se viene todo abajo». Detrás de él hay dos salidas: el pasillo de servicio que sube a la preceptoría y la escalera que baja al gimnasio.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Forzar el pestillo con la herramienta y sacarlo | 1 recurso | salud −5, moral +20, recursos −1, **Tomás se suma** | Galería |
| Que te pase la radio por la ventana y seguir | — | moral +5, **radio lista** | Galería |
| Salir por el pasillo de servicio hasta la preceptoría | — | salud −10, moral +5 | Preceptoría |
| Golpear el vidrio y bajar por la escalera al gimnasio | — | salud −15, moral +10, **Tomás se suma** | Gimnasio |

### 6 · Gimnasio — «La puerta de servicio»
Las colchonetas están tiradas y una pelota rueda sola por el piso de parquet. Al fondo, la puerta que usan los profes para el estacionamiento está cerrada con cadena, pero la cadena tiene un eslabón cortado. Del otro lado, el portón trasero da al descampado, y la escalera del profesorado sube a la preceptoría.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Cruzar el gimnasio y abrir la puerta de servicio | — | salud −20, moral +5 | Estacionamiento |
| Volver por la galería: más lejos, pero más seguro | — | moral −5 | Galería |
| Subir al profesorado a buscar las llaves | — | salud −10 | Preceptoría |
| Salir por el portón trasero al descampado | — | salud −15, moral −5 | Calle |

### 7 · Galería — «El corredor de vidrio»
La galería corre paralela al patio: vidrio de un lado, aulas cerradas del otro. En el piso hay marcas de zapatillas que van y vienen, como si alguien hubiera dudado. Al final del corredor, la puerta de la preceptoría tiene luz, el portón del estacionamiento se mueve con el viento y la puerta de calle está abierta de par en par.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Entrar a la preceptoría: ahí están las llaves | — | moral +5 | Preceptoría |
| Cruzar la galería hasta la puerta del estacionamiento | — | salud −10 | Estacionamiento |
| Pegarse a los ventanales y salir al portón por afuera | — | salud −5, moral +5 | Estacionamiento |
| Salir por la puerta de calle, sin pasar por el estacionamiento | — | salud −15, moral −5 | Calle |

### 8 · Preceptoría — «Las llaves detrás del vidrio»
El tablero de llaves está detrás de un vidrio, con una etiqueta escrita a mano: «CAMIONETA». Adentro no hay nadie, pero la puerta del fondo, la que da al estacionamiento, está entreabierta. Sobre el escritorio hay una linterna con pilas nuevas y un manojo que no es el que buscan. Por la ventana se ve la camioneta, sola, en el medio del playón.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Romper el vidrio, llevarse la llave y la linterna | — | salud −5, recursos +1, **llaves** | Estacionamiento |
| Mandar a Rocco por el hueco de la pared, sin hacer ruido | Rocco | moral +10, **llaves** | Estacionamiento |
| Romper el vidrio, agarrar la llave y bajar corriendo a la camioneta | 1 recurso | salud −10, recursos −1, **llaves** | Camioneta |
| Salir por la puerta del fondo sin las llaves | — | moral −10 | Estacionamiento |

### 9 · Estacionamiento — «La camioneta y el portón»
La camioneta del colegio está donde siempre, con la puerta del acompañante abierta y la radio encendida. El portón está trabado con un candado nuevo. Del otro lado de la calle, la estación de servicio tiene todas las luces prendidas: alguien está adentro.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Subir a la camioneta y arrancar | llaves | moral +5 | Camioneta |
| Salir por el portón peatonal hacia la calle | — | salud −5 | Calle |
| Cruzar la calle hasta la estación de servicio | — | salud −15, moral +5 | Estación de servicio |
| Forzar el candado del portón con la herramienta | 1 recurso | moral +5, recursos −1 | Calle |

### 10 · Camioneta — «El motor no arranca a la primera»
Adentro huele a nafta y a asiento viejo. La batería está floja: el tablero prende, se apaga, vuelve. Mateo gira la llave y el motor tose dos veces. Por el espejo retrovisor se ven dos siluetas cruzando el portón. Una más y arranca.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Insistir con el arranque y salir por el portón | — | salud −5, **salida en camioneta** | FINAL A |
| Bajar y seguir a pie: la camioneta los va a delatar | — | moral −10 | Calle |
| Prender la radio del tablero y avisar a la estación | radio lista | salud −10, moral +5 | Estación de servicio |
| Apagar todo, esperar que enfríe y probar una vez más | — | salud −15, moral +10, **salida en camioneta** | FINAL A |

### 11 · Calle — «El semáforo en amarillo»
La calle está vacía y el semáforo parpadea en amarillo. A dos cuadras, la estación de servicio tiene la persiana a medio bajar y alguien mira por la ventanilla. En la otra dirección, el descampado baja hasta el río: sin paredes, sin refugio, solo distancia y pasto alto. Atrás queda el portón del colegio, todavía abierto.

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Cruzar a la estación de servicio | — | salud −10, moral +5 | Estación de servicio |
| Rodear por el descampado y seguir a pie | — | salud −25, moral −10, **salida a pie** | FINAL C |
| Meterse en el auto abandonado de la esquina y esperar que aclare | — | moral +5, **salida a pie** | FINAL C |
| Entrar a la estación por la puerta de atrás, sin que los vean | — | salud −5, moral −5 | Estación de servicio |

### 12 · Estación de servicio — «La persiana a medio bajar»
Adentro hay dos empleados, una radio de banda y un perro que no es Rocco. La persiana baja hasta la mitad y el playón está limpio. «Si entran, se cierra», dice el encargado. «Después no sale nadie hasta mañana, y mañana no sé qué va a quedar afuera».

| Opción | Requisito | Consecuencia | Va a |
|---|---|---|---|
| Entrar y bajar la persiana | — | moral +10, **salida en el refugio** | FINAL B |
| No entrar: seguir a pie antes de que cierren | — | moral −10, **salida a pie** | FINAL C |
| Pedirles nafta y salir con la camioneta del taller | llaves | moral +5, **salida en camioneta** | FINAL A |
| Ofrecer la radio a cambio de quedarse con ellos | radio lista | moral +15, **salida en el refugio** | FINAL B |


---

## 5. Rocco, el perro guardián

**Está desde la primera pantalla.** En el aula se le pega a la pierna de Mateo y gruñe hacia la puerta; en el pasillo camina adelante; en el patio se planta; en la preceptoría es el único que entra por el hueco de la pared. Nunca hay un momento en el que Rocco «aparece»: el jugador lo ve en el primer texto y en el HUD de arriba a la derecha.

**Qué hace en el juego (una sola regla, fácil de explicar):**

| Situación | Con Rocco | Sin Rocco |
|---|---|---|
| Cualquier golpe o susto | el daño baja 5 puntos | el daño es completo |
| Preceptoría | se puede mandar a Rocco por el hueco y sacar las llaves sin ruido | esa opción no aparece |
| Final | el texto del final lo nombra | el final dice que se quedó atrás |

En el código es una línea: si `estado.perro` es verdadero, el daño se calcula como `daño + 5` (o sea, 5 puntos menos de golpe). Está en `variables.js`, en la función que aplica los efectos, y lo prueba `tools/prueba_reglas.js` («con Rocco −15 / sin Rocco −20»).

**Por qué se cambió.** En la versión anterior Rocco estaba atrapado bajo una reja en un patio con pasto, y el nodo entero era rescatarlo. Quedaba raro: el perro aparecía una sola vez, en un lugar que parecía el patio de una casa, y después desaparecía de la historia. Ahora Rocco es **el guardián que acompaña**: no hay que rescatarlo, hay que decidir si se lo suelta para ganar tiempo o si se cruza con él al lado. Es un personaje, no un objeto que se levanta del piso.

## 6. Los tres finales

| Final | Cómo se llega | Qué hace falta |
|---|---|---|
| **A — Supervivientes organizados** | salir en la camioneta | llaves + salud ≥ 50 + moral ≥ 40 + recursos ≥ 2 |
| **B — Refugiados en la estación** | entrar al refugio | salud ≥ 40 + moral ≥ 30 |
| **C — Huida a pie** | cruzar el descampado o no entrar al refugio | cualquiera (incluso con todo bien, si eligen el descampado) |

El final no depende de un botón «elegir final»: **depende del lugar al que llegaste y del estado con el que llegaste**. Si salís en la camioneta pero lastimado y sin provisiones, el juego no te da el A: te da el C. Eso es lo que hace que las decisiones pesen.

## 7. Por qué esto ya no es lineal (para contestarle al profe)

1. **Cuatro primeras salidas distintas**, no una: pasillo, buffet, patio y preceptoría. Cada una tiene lugares que las otras no tienen.
2. **Cuatro botones por lugar, cuarenta y ocho en total**: el jugador siempre tiene para elegir, nunca hay una sola puerta.
3. **Caminos que no se tocan**: el que baja al buffet nunca ve el laboratorio; el que va al patio se cruza con la silueta y con Rocco plantado; el que va al pasillo decide sobre Tomás; el que sube a la preceptoría se lleva las llaves (o se va sin ellas).
4. **Doce lugares con doce fondos**: no se repite ninguna imagen.
5. **Decisiones que abren y cierran puertas**: sin llaves no hay camioneta (el botón queda bloqueado con el motivo); sin Rocco no se puede mandarlo por el hueco; sin herramienta no se levanta la reja del patio ni se fuerza el candado del portón.
6. **El estado decide el final**, no el último clic: hay **2.369 partidas posibles** y **170 formas distintas** de llegar al final A.
