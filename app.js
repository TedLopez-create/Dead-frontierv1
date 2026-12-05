function cambiarPestaña(idPestaña){
  document.querySelectorAll(".tabContent").forEach(tab=>tab.classList.remove("active"));
  document.querySelectorAll(".tabButton").forEach(btn=>btn.classList.remove("active"));
  document.getElementById(idPestaña).classList.add("active");
  event.target.classList.add("active");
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
    texto += `<p>${stat.statName}: Actual: ${valorActual} | Meta: ${stat.valorOb
