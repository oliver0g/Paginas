let victorias = 0;
let derrotas = 0;
let empates = 0;

function jugar(eleccionJugador) {
  const opciones = ['piedra', 'papel', 'tijera'];
  const eleccionComputadora = opciones[Math.floor(Math.random() * opciones.length)];

  let resultado = '';

  if (eleccionJugador === eleccionComputadora) {
    resultado = '¡Empate!';
    empates++;
  } else if (
    (eleccionJugador === 'piedra' && eleccionComputadora === 'tijera') ||
    (eleccionJugador === 'papel' && eleccionComputadora === 'piedra') ||
    (eleccionJugador === 'tijera' && eleccionComputadora === 'papel')
  ) {
    resultado = '¡Ganaste!';
    victorias++;
  } else {
    resultado = '¡Perdiste!';
    derrotas++;
  }

  document.getElementById('resultado').textContent = `Tú elegiste ${eleccionJugador}, la computadora eligió ${eleccionComputadora}. ${resultado}`;
  actualizarScoreboard();
}

function actualizarScoreboard() {
  document.getElementById('victorias').textContent = victorias;
  document.getElementById('derrotas').textContent = derrotas;
  document.getElementById('empates').textContent = empates;
}
