import { actuaciones } from './actuaciones.js'; 

// timeZone: 'UTC' evita que la fecha cambie de día según el país del móvil.
const formatoFecha = new Intl.DateTimeFormat('ca-ES', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

function crearElemento(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  elemento.className = clase;
  elemento.textContent = texto;
  return elemento;
}

function crearActuacion({ titulo, tipo, fecha, lugar }) {
  const fechaVisible = formatoFecha.format(new Date(fecha));
  const tiempo = crearElemento('time', 'fecha', fechaVisible);
  tiempo.dateTime = fecha;

  const li = document.createElement('li');
  li.className = 'actuacion';
  li.append(
    crearElemento('h2', 'titulo', titulo),
    tiempo,
    crearElemento('p', 'lugar', lugar),
    crearElemento('p', 'tipo', tipo),
  );
  return li;
}

// replaceChildren quita el enlace al PDF y pone las actuaciones.
const lista = document.querySelector('#lista');
lista.replaceChildren(...actuaciones.map(crearActuacion));
