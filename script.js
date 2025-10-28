function cambiarTexto() {
  document.getElementById("texto").textContent = "Texto cambiado con JavaScript";
}

function agregarElemento() {
  const input = document.getElementById("nuevoTexto");
  const texto = input.value.trim();

  if (texto !== "") {
    const lista = document.getElementById("miLista");
    const nuevoItem = document.createElement("li");
    nuevoItem.textContent = texto;
    lista.appendChild(nuevoItem);
    input.value = ""; // Limpia el campo después de agregar
  } else {
    alert("Por favor escribe algo antes de agregar.");
  }
}

function toggleContenido() {
  const parrafo = document.getElementById("contenido");
  parrafo.style.display = (parrafo.style.display === "none") ? "block" : "none";
}

const parrafoColorido = document.getElementById("colorido");
const colores = ["red", "green", "blue"];
let indiceColor = 0;

function alternarColor() {
  parrafoColorido.style.color = colores[indiceColor];
  indiceColor = (indiceColor + 1) % colores.length;
}

let clics = 0;

function contarClic() {
  clics++;
  document.getElementById("contador").textContent = `Has hecho clic ${clics} veces.`;
}

function validarFormulario(event) {
  event.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje");

  if (nombre === "" || email === "") {
    mensaje.textContent = "Por favor, completa todos los campos.";
    mensaje.style.color = "red";
  } else {
    mensaje.textContent = "Formulario enviado correctamente.";
    mensaje.style.color = "green";
  }
}
