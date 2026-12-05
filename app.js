function cambiarPestaña(idPestaña){
  // Oculta todas las pestañas
  document.querySelectorAll(".tabContent").forEach(tab=>tab.classList.remove("active"));
  // Quita el color activo a todos los botones
  document.querySelectorAll(".tabButton").forEach(btn=>btn.classList.remove("active"));
  // Muestra la pestaña que elegiste
  document.getElementById(idPestaña).classList.add("active");
}

function guardarPersonaje(){
  miPersonaje.nombreUsuario = document.getElementById("inpUsuario").value;
  miPersonaje.nivelActual = Number(document.getElementById("inpNivel").value);
  miPersonaje.puntosLibres = Number(document.getElementById("inpPuntosLibres").value);
  miPersonaje.statsActuales.Agilidad = Number(document.getElementById("inpAgilidad").value);
  miPersonaje.statsActuales.GolpeCritico = Number(document.getElementById("inpCritico").value);
  miPersonaje.statsActuales.Fuerza = Number(document.getElementById("inpFuerza").value);
  miPersonaje.statsActuales.Recarga = Number(document.getElementById("inpRecarga").value);
  miPersonaje.statsActuales.Precision = Number(document.getElementById("inpPrecision").value);
  miPersonaje.statsActuales.Resistencia = Number(document.getElementById("inpResistencia").value);
  miPersonaje.statsActuales.Destreza = Number(document.getElementById("inpDestreza").value);
  miPersonaje.statsActuales.Supervivencia = Number(document.getElementById("inpSupervivencia").value);
  localStorage.setItem("miPersonajeDFPro", JSON.stringify(miPersonaje));
  calcularPuntosFaltantes();
  alert("¡Personaje guardado correctamente!");
}

function cargarPersonaje(){
  const guardado = localStorage.getItem("miPersonajeDFPro");
  if(guardado){
    miPersonaje = JSON.parse(guardado);
    document.getElementById("inpUsuario").value = miPersonaje.nombreUsuario;
    document.getElementById("inpNivel").value = miPersonaje.nivelActual;
    document.getElementById("inpPuntosLibres").value = miPersonaje.puntosLibres;
    document.getElementById("inpAgilidad").value = miPersonaje.statsActuales.Agilidad;
    document.getElementById("inpCritico").value = miPersonaje.statsActuales.GolpeCritico;
    document.getElementById("inpFuerza").value = miPersonaje.statsActuales.Fuerza;
    document.getElementById("inpRecarga").value = miPersonaje.statsActuales.Recarga;
    document.getElementById("inpPrecision").value = miPersonaje.statsActuales.Precision;
    document.getElementById("inpResistencia").value = miPersonaje.statsActuales.Resistencia;
    document.getElementById("inpDestreza").value = miPersonaje.statsActuales.Destreza;
    document.getElementById("inpSupervivencia").value = miPersonaje.statsActuales.Supervivencia;
    calcularPuntosFaltantes();
  }
}

function calcularPuntosFaltantes(){
  let texto = "<h3>📊 Puntos que te faltan para alcanzar la meta recomendada</h3>";
  statsGuide.forEach(stat=>{
    let nombreStat = stat.statName.split(" ")[0];
    let valorActual = miPersonaje.statsActuales[nombreStat];
    let faltan = Math.max(0, stat.valorObjetivoBase - valorActual);
    texto += `<p>${stat.statName}: Actual: ${valorActual} | Meta: ${stat.valorObjetivoBase} | Faltan: ${faltan}</p>`;
  })
  document.getElementById("resultadoCalculadora").innerHTML = texto;
}

// Cargar toda la lista de builds, zonas, jefes, armas y armaduras cuando se abre la app
function cargarListados(){
  let htmlBuilds = "";
  buildsRecomendadas.forEach(build=>{
    htmlBuilds += `<div class="card"><h3>${build.nombreBuild}</h3><p>${build.descripcion}</p></div>`
  })
  document.getElementById("listaBuilds").innerHTML = htmlBuilds;

  let htmlZonas = "";
  zonasJuego.forEach(zona=>{
    htmlZonas += `<div class="card"><h3>${zona.nombreZona}</h3><p>Nivel recomendado: ${zona.nivelRecomendado}</p><p>${zona.descripcion}</p></div>`
  })
  document.getElementById("listaZonas").innerHTML = htmlZonas;

  let htmlJefes = "";
  listaJefes.forEach(jefe=>{
    htmlJefes += `<div class="card"><h3>${jefe.nombreJefe}</h3><p>Zona: ${jefe.zonaPrincipal}</p><p>Consejo: ${jefe.consejoEstrategia}</p></div>`
  })
  document.getElementById("listaJefes").innerHTML = htmlJefes;

  let htmlArmas = "";
  catalogoArmas.forEach(arma=>{
    htmlArmas += `<div class="card"><h3>${arma.nombreArma}</h3><p>Tipo: ${arma.tipoArma}</p><p>${arma.descripcion}</p></div>`
  })
  document.getElementById("listaArmas").innerHTML = htmlArmas;

  let htmlArmaduras = "";
  catalogoArmaduras.forEach(armadura=>{
    htmlArmaduras += `<div class="card"><h3>${armadura.nombreArmadura}</h3><p>Tipo: ${armadura.tipoArmadura}</p><p>${armadura.descripcion}</p></div>`
  })
  document.getElementById("listaArmaduras").innerHTML = htmlArmaduras;
}

// Al terminar de cargar la página ejecutamos todo
window.onload = function(){
  cargarPersonaje();
  cargarListados();
}
