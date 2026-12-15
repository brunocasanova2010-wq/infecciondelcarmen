/* ============================================================
   Infeccion: Escape del Carmen  -  DATOS DEL JUEGO (Sprint 5)
   Guion: Benja  |  Logica y balance: Bruno  |  Motor: Tomas
   ------------------------------------------------------------
   VERSION 12 LUGARES x 4 OPCIONES.
   Cada lugar ofrece CUATRO decisiones y ninguna vuelve sobre sus
   pasos: el mapa es una red de caminos sin ciclos. Desde el aula salen
   cuatro lugares distintos y cada uno abre caminos que los otros no
   tienen. Un fondo por lugar, ninguno repetido.

   Mapa (cada flecha sube de etapa):
     Aula      -> Pasillo / Buffet / Patio / Preceptoria
     Pasillo   -> Laboratorio / Gimnasio / Galeria / Preceptoria
     Buffet    -> Galeria (x2) / Patio / Preceptoria
     Patio     -> Galeria (x2) / Preceptoria / Gimnasio
     Laboratorio -> Galeria (x2) / Preceptoria / Gimnasio
     Gimnasio  -> Estacionamiento / Galeria / Preceptoria / Calle
     Galeria   -> Preceptoria / Estacionamiento (x2) / Calle
     Preceptoria -> Estacionamiento (x3) / Camioneta
     Estacionamiento -> Camioneta / Calle (x2) / Estacion de servicio
     Camioneta / Calle / Estacion de servicio -> FINALES A / B / C
   ============================================================ */

const RUTAS = {
  fondos: '../assets/fondos/',
  personajes: '../assets/personajes/',
  animacion: '../assets/animacion/'
};

/* Estado inicial: vive en tools/reglas.js (una sola fuente). */

const ESCENAS = {

  /* ---------------- 1. AULA (etapa 1) ---------------- */
  "N1": {
    etapa: 1,
    titulo: "Aula 3° B · La alarma no era un simulacro",
    fondo: "Fondo_01_Aula.svg",
    personaje: "Personaje_Mateo.svg",

    texto: "Suena el timbre y esta vez nadie se ríe: en el patio hay gente corriendo en círculos y una maestra golpeando la puerta de Dirección. Mateo cuenta cabezas. Falta Tomás, que estaba en el laboratorio. Rocco es el perro de la escuela: los auxiliares lo encontraron cerca del portón hace dos años y desde entonces vive en una cucha junto a la entrada. Los chicos le dan agua y comida en los recreos. Al escuchar el timbre y los gritos, salió de su cucha y siguió a Mateo hasta el aula. Ahora se le pega a la pierna y gruñe hacia la puerta. Hay un minuto, una herramienta y cuatro salidas.",
    opciones: [
      {
        texto: "Atrancar la puerta con una silla y salir por el pasillo norte",
        destino: "PASILLO",
        efectos: { moral: 5 }
      },
      {
        texto: "Bajar al buffet: hay agua y comida para varios días",
        destino: "BUFFET",
        efectos: { salud: -5 }
      },
      {
        texto: "Saltar por la ventana al patio, con Rocco adelante",
        destino: "PATIO",
        efectos: { salud: -5, moral: 5 }
      },
      {
        texto: "Subir a la preceptoría: ahí guardan las llaves de la camioneta",
        destino: "OFICINA",
        efectos: { salud: -5, moral: 5 }
      }
    ]
  },

  /* ---------------- 2. PASILLO (etapa 2) ---------------- */
  "PASILLO": {
    etapa: 2,
    titulo: "Pasillo norte · Cuatro puertas y un ruido",
    fondo: "Fondo_02_Pasillo.svg",
    personaje: "Personaje_Lucas.svg",
    texto: "El pasillo está a oscuras, salvo las luces de emergencia que parpadean. Del laboratorio sale un golpe rítmico, como una mano abierta contra el vidrio. La puerta del gimnasio está abierta de par en par, el corredor de vidrio sigue hasta la galería y al fondo, arriba, queda la escalera de la preceptoría. El ruido no va a esperar a que decidan.",
    opciones: [
      {
        texto: "Abrir el laboratorio: alguien golpea desde adentro",
        destino: "LABORATORIO",
        efectos: { moral: 5 }
      },
      {
        texto: "Seguir de largo hasta el gimnasio",
        destino: "GIMNASIO",
        efectos: { salud: -10 }
      },
      {
        texto: "Bajar por el corredor de vidrio hasta la galería",
        destino: "GALERIA",
        efectos: { salud: -5 }
      },
      {
        texto: "Subir la escalera de servicio hasta la preceptoría",
        destino: "OFICINA",
        efectos: { salud: -10, moral: 5 }
      }
    ]
  },

  /* ---------------- 3. BUFFET (etapa 2) ---------------- */
  "BUFFET": {
    etapa: 2,
    titulo: "Buffet · Provisiones y ruido",
    fondo: "Fondo_03_Buffet.svg",
    personaje: "Personaje.Sofia.svg",
    texto: "Las heladeras siguen frías y la máquina de café gotea sobre el piso. Hay agua, barras de cereal y una lata de duraznos. También hay vidrio roto: cada paso suena como un disparo. Por la ventana se ve el patio, la reja caída y un bulto que se mueve entre los yuyos. Al fondo, la puerta de servicio que usan los auxiliares da a la escalera de la preceptoría.",
    opciones: [
      {
        texto: "Cargar las mochilas con todo lo que entre y salir a la galería",
        destino: "GALERIA",
        efectos: { recursos: 2, salud: -5, moral: 5 }
      },
      {
        texto: "Romper la máquina de golosinas y sacar lo que quede",
        destino: "GALERIA",
        requiere: { recursos: 1 },
        efectos: { recursos: 3, salud: -10 }
      },
      {
        texto: "Pasar por la ventana al patio, sin cargar nada",
        destino: "PATIO",
        efectos: { salud: -5, moral: -5 }
      },
      {
        texto: "Subir por la puerta de servicio a la preceptoría",
        destino: "OFICINA",
        efectos: { salud: -5 }
      }
    ]
  },

  /* ---------------- 4. PATIO (etapa 3) ---------------- */
  "PATIO": {
    etapa: 3,
    titulo: "Patio · Rocco se planta",
    fondo: "patio.svg",
    personaje: "rocco.svg",
    texto: "La reja del patio está vencida y el portón de chapa, con una bisagra arrancada. Del otro lado del hueco hay una silueta quieta, meciéndose. Rocco se le planta adelante al grupo, con las patas abiertas y el pelo del lomo parado: no ladra, gruñe. Si lo sueltan, gana tiempo. Si lo llaman, los guía por el hueco del fondo.",
    opciones: [
      {
        texto: "Soltar a Rocco para distraer a la silueta, aunque pueda morir",
        requiere: { perro: true },
        destino: "GALERIA",
        efectos: { salud: -10, moral: -25 },
        set: { perro: false, perroAliado: false, perroMuerto: true },
        aviso: "Rocco corre hacia la silueta y les gana unos segundos. Mateo lo llama, pero ya no vuelve. Murió protegiendo al grupo. Nadie dice nada al cruzar: perdieron a su guardián."
      },
      {
        texto: "Levantar la reja caída entre los dos y pasar juntos",
        destino: "OFICINA",
        requiere: { recursos: 1 },
        efectos: { recursos: -1, moral: 15, salud: -5 }
      },
      {
        texto: "Rodear el patio pegado a la pared del buffet",
        destino: "GALERIA",
        efectos: { salud: -5, moral: -10 }
      },
      {
        texto: "Cruzar el patio hasta el portón del gimnasio",
        destino: "GIMNASIO",
        efectos: { salud: -10, moral: 5 }
      }
    ]
  },

  /* ---------------- 5. LABORATORIO (etapa 3) ---------------- */
  "LABORATORIO": {
    etapa: 3,
    titulo: "Laboratorio · Tomás está adentro",
    fondo: "Fondo_04_Laboratorio.svg",
    personaje: "Personaje_Mateo.svg",
    texto: "Tomás está del otro lado del vidrio, con un corte en la mano y la radio del colegio apretada contra el pecho. El pestillo está trabado desde adentro y la puerta tiene un vidrio que ya está rajado. «No la fuerces», dice, «se viene todo abajo». Detrás de él hay dos salidas: el pasillo de servicio que sube a la preceptoría y la escalera que baja al gimnasio.",
    opciones: [
      {
        texto: "Forzar el pestillo con la herramienta y sacarlo",
        destino: "GALERIA",
        requiere: { recursos: 1 },
        efectos: { recursos: -1, moral: 20, salud: -5 },
        set: { tomasRescatado: true }
      },
      {
        texto: "Que te pase la radio por la ventana y seguir",
        destino: "GALERIA",
        efectos: { moral: 5 },
        set: { radioReparada: true }
      },
      {
        texto: "Salir por el pasillo de servicio hasta la preceptoría",
        destino: "OFICINA",
        efectos: { salud: -10, moral: 5 }
      },
      {
        texto: "Golpear el vidrio y bajar por la escalera al gimnasio",
        destino: "GIMNASIO",
        efectos: { salud: -15, moral: 10 },
        set: { tomasRescatado: true }
      }
    ]
  },

  /* ---------------- 6. GIMNASIO (etapa 3) ---------------- */
  "GIMNASIO": {
    etapa: 3,
    titulo: "Gimnasio · La puerta de servicio",
    fondo: "Fondo_05_Gimnasio.svg",
    personaje: "Personaje_Lucas.svg",
    texto: "Las colchonetas están tiradas y una pelota rueda sola por el piso de parquet. Al fondo, la puerta que usan los profes para el estacionamiento está cerrada con cadena, pero la cadena tiene un eslabón cortado. Del otro lado, el portón trasero da al descampado, y la escalera de la sala de profesores sube a la preceptoría.",
    opciones: [
      {
        texto: "Cruzar el gimnasio y abrir la puerta de servicio",
        destino: "ESTACIONAMIENTO",
        efectos: { salud: -20, moral: 5 }
      },
      {
        texto: "Volver por la galería: más lejos, pero más seguro",
        destino: "GALERIA",
        efectos: { moral: -5 }
      },
      {
        texto: "Subir a la sala de profesores a buscar las llaves",
        destino: "OFICINA",
        efectos: { salud: -10 }
      },
      {
        texto: "Salir por el portón trasero al descampado",
        destino: "CALLE",
        efectos: { salud: -15, moral: -5 }
      }
    ]
  },

  /* ---------------- 7. GALERIA (etapa 3) ---------------- */
  "GALERIA": {
    etapa: 3,
    titulo: "Galería · El corredor de vidrio",
    fondo: "galeria.svg",
    personaje: "Personaje.Sofia.svg",
    texto: "La galería corre paralela al patio: vidrio de un lado, aulas cerradas del otro. En el piso hay marcas de zapatillas que van y vienen, como si alguien hubiera dudado. Al final del corredor, la puerta de la preceptoría tiene luz, el portón del estacionamiento se mueve con el viento y la puerta de calle está abierta de par en par.",
    opciones: [
      {
        texto: "Entrar a la preceptoría: ahí están las llaves",
        destino: "OFICINA",
        efectos: { moral: 5 }
      },
      {
        texto: "Cruzar la galería hasta la puerta del estacionamiento",
        destino: "ESTACIONAMIENTO",
        efectos: { salud: -10 }
      },
      {
        texto: "Pegarse a los ventanales y salir al portón por afuera",
        destino: "ESTACIONAMIENTO",
        efectos: { salud: -5, moral: 5 }
      },
      {
        texto: "Salir por la puerta de calle, sin pasar por el estacionamiento",
        destino: "CALLE",
        efectos: { salud: -15, moral: -5 }
      }
    ]
  },

  /* ---------------- 8. OFICINA (etapa 4) ---------------- */
  "OFICINA": {
    etapa: 4,
    titulo: "Preceptoría · Las llaves detrás del vidrio",
    fondo: "oficina.svg",
    personaje: "Personaje_Mateo.svg",
    texto: "El tablero de llaves está detrás de un vidrio, con una etiqueta escrita a mano: «CAMIONETA». Adentro no hay nadie, pero la puerta del fondo, la que da al estacionamiento, está entreabierta. Sobre el escritorio hay una linterna con pilas nuevas y un manojo que no es el que buscan. Por la ventana se ve la camioneta, sola, en el medio del playón.",
    opciones: [
      {
        texto: "Romper el vidrio, llevarse la llave y la linterna",
        destino: "ESTACIONAMIENTO",
        efectos: { salud: -5, recursos: 1 },
        set: { llaves: true }
      },
      {
        texto: "Mandar a Rocco por el hueco de la pared, sin hacer ruido",
        destino: "ESTACIONAMIENTO",
        requiere: { perro: true },
        efectos: { moral: 10 },
        set: { llaves: true }
      },
      {
        texto: "Romper el vidrio, agarrar la llave y bajar corriendo a la camioneta",
        destino: "CAMIONETA",
        requiere: { recursos: 1 },
        efectos: { recursos: -1, salud: -10 },
        set: { llaves: true }
      },
      {
        texto: "Salir por la puerta del fondo sin las llaves",
        destino: "ESTACIONAMIENTO",
        efectos: { moral: -10 }
      }
    ]
  },

  /* ---------------- 9. ESTACIONAMIENTO (etapa 5) ---------------- */
  "ESTACIONAMIENTO": {
    etapa: 5,
    titulo: "Estacionamiento · La camioneta y el portón",
    fondo: "Fondo_06_Estacionamiento.svg",
    personaje: "Personaje.Sofia.svg",
    texto: "La camioneta del colegio está donde siempre, con la puerta del acompañante abierta y la radio encendida. El portón está trabado con un candado nuevo. Del otro lado de la calle, la estación de servicio tiene todas las luces prendidas: alguien está adentro.",
    opciones: [
      {
        texto: "Subir a la camioneta y arrancar",
        destino: "CAMIONETA",
        requiere: { llaves: true },
        efectos: { moral: 5 }
      },
      {
        texto: "Salir por el portón peatonal hacia la calle",
        destino: "CALLE",
        efectos: { salud: -5 }
      },
      {
        texto: "Cruzar la calle hasta la estación de servicio",
        destino: "REFUGIO",
        efectos: { salud: -15, moral: 5 }
      },
      {
        texto: "Forzar el candado del portón con la herramienta",
        destino: "CALLE",
        requiere: { recursos: 1 },
        efectos: { recursos: -1, moral: 5 }
      }
    ]
  },

  /* ---------------- 10. CAMIONETA (etapa 6) ---------------- */
  "CAMIONETA": {
    etapa: 6,
    titulo: "Camioneta · El motor no arranca a la primera",
    fondo: "camioneta.svg",
    personaje: "Personaje_Mateo.svg",

    texto: "Adentro huele a nafta y a asiento viejo. La batería está floja: el tablero prende, se apaga, vuelve. Mateo gira la llave y el motor tose dos veces. Por el espejo retrovisor se ven dos siluetas cruzando el portón. Una más y arranca.",
    opciones: [
      {
        texto: "Insistir con el arranque y salir por el portón",
        destino: "FINAL",
        efectos: { salud: -5 },
        set: { salieronCamioneta: true, salida: "camioneta" }
      },
      {
        texto: "Bajar y seguir a pie: la camioneta los va a delatar",
        destino: "CALLE",
        efectos: { moral: -10 }
      },
      {
        texto: "Prender la radio del tablero y avisar a la estación",
        destino: "REFUGIO",
        requiere: { radioReparada: true },
        efectos: { salud: -10, moral: 5 }
      },
      {
        texto: "Apagar todo, esperar que enfríe y probar una vez más",
        destino: "FINAL",
        efectos: { salud: -15, moral: 10 },
        set: { salieronCamioneta: true, salida: "camioneta" }
      }
    ]
  },

  /* ---------------- 11. CALLE (etapa 6) ---------------- */
  "CALLE": {
    etapa: 6,
    titulo: "Calle · El semáforo en amarillo",
    fondo: "Calle_animada.gif",
    personaje: "Personaje_Sobreviviente.svg",
    texto: "La calle está vacía y el semáforo parpadea en amarillo. A dos cuadras, la estación de servicio tiene la persiana a medio bajar y alguien mira por la ventanilla. En la otra dirección, el descampado baja hasta el río: sin paredes, sin refugio, solo distancia y pasto alto. Atrás queda el portón del colegio, todavía abierto.",
    opciones: [
      {
        texto: "Cruzar a la estación de servicio",
        destino: "REFUGIO",
        efectos: { salud: -10, moral: 5 }
      },
      {
        texto: "Rodear por el descampado y seguir a pie",
        destino: "FINAL",
        efectos: { salud: -25, moral: -10 },
        set: { salida: "pie" }
      },
      {
        texto: "Meterse en el auto abandonado de la esquina y esperar que aclare",
        destino: "FINAL",
        efectos: { moral: 5 },
        set: { salida: "pie" }
      },
      {
        texto: "Cruzar apurados y dejar a Rocco del otro lado del portón",
        destino: "REFUGIO",
        requiere: { perro: true },
        efectos: { salud: -5, moral: -15 },
        set: { perro: false, perroAliado: false, perroPerdido: true },
        aviso: "El portón se cierra cuando Rocco todavía está del otro lado. Mateo lo llama, pero no logra volver. Quedó atrás en la calle: no saben si está bien. Ya no los acompaña ni puede protegerlos."
      }
    ]
  },

  /* ---------------- 12. REFUGIO (etapa 6) ---------------- */
  "REFUGIO": {
    etapa: 6,
    titulo: "Estación de servicio · La persiana a medio bajar",
    fondo: "refugio.svg",
    personaje: "Personaje_Sobreviviente.svg",
    texto: "Adentro hay dos empleados, una radio de banda y un perro que no es Rocco. La persiana baja hasta la mitad y el playón está limpio. «Si entran, se cierra», dice el encargado. «Después no sale nadie hasta mañana, y mañana no sé qué va a quedar afuera».",
    opciones: [
      {
        texto: "Entrar y bajar la persiana",
        destino: "FINAL",
        efectos: { moral: 10 },
        set: { salida: "refugio" }
      },
      {
        texto: "No entrar: seguir a pie antes de que cierren",
        destino: "FINAL",
        efectos: { moral: -10 },
        set: { salida: "pie" }
      },
      {
        texto: "Pedirles nafta y salir con la camioneta del taller",
        destino: "FINAL",
        requiere: { llaves: true },
        efectos: { moral: 5 },
        set: { salieronCamioneta: true, salida: "camioneta" }
      },
      {
        texto: "Ofrecer la radio a cambio de quedarse con ellos",
        destino: "FINAL",
        requiere: { radioReparada: true },
        efectos: { moral: 15 },
        set: { salida: "refugio" }
      }
    ]
  }

};