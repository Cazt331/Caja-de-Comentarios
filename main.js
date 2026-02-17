const formulario = document.getElementById("formulario");
const texto = document.getElementById("texto");
const contenedor = document.getElementById("comentarios");

formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita recargar la página

  if (texto.value.trim() === "") return; // Evita comentarios vacíos

  // Crear contenedor del comentario
  const comentarioDiv = document.createElement("div");
  comentarioDiv.classList.add("comentario");

  // Texto del comentario
  const contenido = document.createElement("p");
  contenido.textContent = texto.value;

  // Fecha y hora
  const fecha = document.createElement("span");
  fecha.classList.add("fecha");
  fecha.textContent = "Publicado: " + new Date().toLocaleString();

  // Botón eliminar
  const botonEliminar = document.createElement("button");
  botonEliminar.textContent = "Eliminar";
  botonEliminar.classList.add("eliminar");
  botonEliminar.addEventListener("click", () => {
    comentarioDiv.remove();
  });

  // Insertar elementos
  comentarioDiv.appendChild(contenido);
  comentarioDiv.appendChild(fecha);
  comentarioDiv.appendChild(botonEliminar);
  contenedor.appendChild(comentarioDiv);

  // Limpiar textarea
  texto.value = "";
});
