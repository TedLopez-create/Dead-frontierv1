// ==========================================
// DF COMPANION PRO - BASE DE DATOS
// PROYECTO NUEVO
// ==========================================
const appInfo = {
  nombreApp: "DF Companion Pro",
  avisoLegal: "NO OFICIAL - Propiedad intelectual pertenece a Creaky Corpse Ltd. Datos comunitarios, revisa siempre la wiki oficial",
  zonaHoraria: "UTC-5",
  version: "2.0.0"
};

// ==============================
// GUÍA DE ESTADÍSTICAS (prioridad confirmada por la wiki)
// Orden: Agilidad ≈ Golpe Crítico > Fuerza > Recarga > Precisión > Resistencia ≈ Destreza > Supervivencia
// ==============================
const statsGuide = [
  {
    statName: "AGILIDAD (AGILITY) ⭐⭐⭐⭐⭐ #1 PRIORIDAD",
    descripcion: "¡LO MÁS IMPORTANTE! Llegar a 100 lo antes posible para moverte rápido y esquivar jefes y hordas",
    valorObjetivoBase: 100,
    prioridad: 1
  },
  {
    statName: "GOLPE CRÍTICO (CRITICAL HIT) ⭐⭐⭐⭐⭐ #2 PRIORIDAD",
    descripcion: "Alcanza el breakpoint EXACTO para tu arma: Pistolas/Rifles = 55‑79 | SMG = 88 | HMG = 112",
    valorObjetivoBase: 79,
    prioridad: 2
  },
  {
    statName: "FUERZA (STRENGTH) ⭐⭐⭐⭐ #3 PRIORIDAD",
    descripcion: "¡SOLO LO NECESARIO PARA EQUIPAR TU ARMADURA Y ARMAS! 30 para SMG, 50 para escopetas, 100 para armaduras reactivas pesadas",
    valorObjetivoBase: 50,
    prioridad: 3
  },
  {
    statName: "RECARGA (RELOADING) ⭐⭐⭐ #4 PRIORIDAD",
    descripcion: "Reduce el tiempo de recarga, fundamental en el juego medio",
    valorObjetivoBase: 80,
    prioridad: 4
  },
  {
    statName: "PRECISIÓN (ACCURACY) ⭐⭐ #5 PRIORIDAD",
    descripcion: "Se puede complementar con bonificaciones de Mastercraft, no hace falta llenarlo al principio",
    valorObjetivoBase: 60,
    prioridad: 5
  },
  {
    statName: "RESISTENCIA (ENDURANCE) ⭐ #6 PRIORIDAD",
    descripcion: "Aumenta la vida que aguantas, empieza a subirlo después de nivel 50",
    valorObjetivoBase: 50,
    prioridad: 6
  },
  {
    statName: "DESTREZA (DEXTERITY) 🟡 #7 PRIORIDAD",
    descripcion: "Daño adicional para el endgame",
    valorObjetivoBase: 50,
    prioridad: 7
  },
  {
    statName: "SUPERVIVENCIA (SURVIVAL) 🟢 #8 PRIORIDAD",
    descripcion: "Menos hambre, la última prioridad",
    valorObjetivoBase: 30,
    prioridad: 8
  }
];

// ==============================
// BUILDS COMPLETAS
// ==============================
const buildsRecomendadas = [
  {
    nombreBuild: "✅ BUILD INICIANTE (Nivel 1‑50)",
    descripcion: "Build segura para aprender el juego",
    stats: {Agilidad:100,GolpeCritico:55,Fuerza:30,Recarga:60,Precision:40,Resistencia:30,Destreza:25,Supervivencia:25},
    armasRecomendadas: {loot:"X‑Garand / Katana", controlHordas:"Steel MS 800"}
  },
  {
    nombreBuild: "🔫 BUILD RIFLE (Nivel 50‑100)",
    descripcion: "Build excelente para farmear jefes",
    stats: {Agilidad:100,GolpeCritico:79,Fuerza:50,Recarga:90,Precision:60,Resistencia:50,Destreza:40,Supervivencia:30},
    armasRecomendadas: {loot:"Ironsight 33‑F", controlHordas:"AA‑12"}
  },
  {
    nombreBuild: "🔥 BUILD SMG / HMG (Nivel 100+ ENDGAME)",
    descripcion: "Limpieza masiva de hordas",
    stats: {Agilidad:100,GolpeCritico:112,Fuerza:100,Recarga:120,Precision:80,Resistencia:80,Destreza:70,Supervivencia:50},
    armasRecomendadas: {loot:"Vulcan", controlHordas:"SCAR 9000"}
  }
];

// ==============================
// ZONAS ORDENADAS POR NIVEL
// ==============================
const zonasJuego = [
  {
    nombreZona: "Dogg's Stockade",
    nivelRecomendado:30,
    dificultad:"MEDIA",
    descripcion:"Primera gran zona de farmeo",
    armasLootRecomendadas:["M1 Garand","Katana"],
    armasControlHordas:["Steel MS 800"],
    jefesQueAparecen:["Burning Zombie","Titan","Mother","Burning Titan","Burning Mother"]
  },
  {
    nombreZona: "Fort Pastor",
    nivelRecomendado:50,
    dificultad:"MEDIA‑ALTA",
    descripcion:"Zona muy popular para subir nivel",
    armasLootRecomendadas:["VSS Vintorez","Alpha Bull"],
    armasControlHordas:["AA‑12"],
    jefesQueAparecen:["Rumbler","Flesh Hound"]
  },
  {
    nombreZona: "Secronom Bunker",
    nivelRecomendado:100,
    dificultad:"ALTA",
    descripcion:"Zona endgame",
    armasLootRecomendadas:["Ironsight 33‑F","Vulcan"],
    armasControlHordas:["SCAR 9000"],
    jefesQueAparecen:["Todos los jefes de alto nivel"]
  }
];

// ==============================
// LISTA DE JEFES CON ESTADÍSTICAS (datos de Zombie Hunter University)
// ==============================
const listaJefes = [
  {
    nombreJefe:"Burning Zombie",
    zonaPrincipal:"Dogg's Stockade",
    nivelRecomendado:30,
    vidaAproximada:2500,
    dañoAproximado:40,
    consejoEstrategia:"Mantén distancia, no te dejes quemar",
    recompensasComunes:["Dinero, materiales"]
  },
  {
    nombreJefe:"Titan",
    zonaPrincipal:"Dogg's Stockade",
    nivelRecomendado:35,
    vidaAproximada:7500,
    dañoAproximado:80,
    consejoEstrategia:"Muévete constantemente gracias a tu agilidad de 100",
    recompensasComunes:["Dinero, materiales mastercraft"]
  },
  {
    nombreJefe:"Mother",
    zonaPrincipal:"Dogg's Stockade",
    nivelRecomendado:35,
    vidaAproximada:7500,
    dañoAproximado:80,
    consejoEstrategia:"¡CUIDADO CON EL VÓMITO EXPLOSIVO! Zig zag",
    recompensasComunes:["Dinero, materiales mastercraft"]
  },
  {
    nombreJefe:"Burning Titan",
    zonaPrincipal:"Dogg's Stockade",
    nivelRecomendado:45,
    vidaAproximada:15000,
    dañoAproximado:150,
    consejoEstrategia:"Jefe muy peligroso, ve acompañado si no tienes build completa",
    recompensasComunes:["Mucho dinero, materiales raros"]
  },
  {
    nombreJefe:"Burning Mother",
    zonaPrincipal:"Dogg's Stockade",
    nivelRecomendado:45,
    vidaAproximada:15000,
    dañoAproximado:150,
    consejoEstrategia:"Combina el vómito y fuego, prioriza la huida si estas muy débil",
    recompensasComunes:["Mucho dinero, materiales raros"]
  }
];

// ==============================
// CATÁLOGO ARMAS
// ==============================
const catalogoArmas = [
  {nombreArma:"X‑Garand",tipoArma:"Rifle",fuerzaRequerida:44,breakpointCritico:55,descripcion:"Excelente arma para nuevos jugadores"},
  {nombreArma:"Ironsight 33‑F",tipoArma:"Rifle",fuerzaRequerida:50,breakpointCritico:79,descripcion:"Una de las mejores armas de loot mid game"},
  {nombreArma:"AA‑12",tipoArma:"Escopeta",fuerzaRequerida:50,breakpointCritico:79,descripcion:"Reina del control de hordas"},
  {nombreArma:"Vulcan",tipoArma:"HMG",fuerzaRequerida:100,breakpointCritico:112,descripcion:"Arma poderosa para endgame"}
];

// ==============================
// CATÁLOGO ARMADURAS
// ==============================
const catalogoArmaduras = [
  {nombreArmadura:"Malla Básica",tipoArmadura:"Ligera",fuerzaRequerida:15,proteccion:"Baja",descripcion:"Empieza tu aventura"},
  {nombreArmadura:"Exterminator Reactive XT",tipoArmadura:"Reactiva",fuerzaRequerida:100,proteccion:"Muy Alta",descripcion:"Armadura top para endgame"}
];

// ==============================
// REGISTRO DE PERSONAJE (se guarda en el celular)
// ==============================
let miPersonaje = {
  nombreUsuario:"",
  nivelActual:1,
  puntosLibres:0,
  statsActuales:{Agilidad:25,GolpeCritico:25,Fuerza:25,Recarga:25,Precision:25,Resistencia:25,Destreza:25,Supervivencia:25},
  buildSeleccionada:""
};
