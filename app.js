// Variables principales de la aplicación
let personajes = [];
let favoritos = [];

// Referencias a elementos del HTML
const listaPersonajes = document.getElementById("lista-personajes");
const listaFavoritos = document.getElementById("lista-favoritos");
const seccionTodos = document.getElementById("seccion-todos");
const seccionFavoritos = document.getElementById("seccion-favoritos");
const btnTodos = document.getElementById("btn-todos");
const btnFavoritos = document.getElementById("btn-favoritos");
const contadorFavs = document.getElementById("contador-favs");
const mensajeEstado = document.getElementById("mensaje-estado");

const modalFondo = document.getElementById("modal-fondo");
const modalContenido = document.getElementById("modal-contenido");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");

// 1. Obtener personajes desde la API (trae 20 por defecto en la página 1)
async function obtenerPersonajes() {
  mensajeEstado.textContent = "Cargando personajes...";

  try {
    const respuesta = await fetch("https://rickandmortyapi.com/api/character");
    const datos = await respuesta.json();
    personajes = datos.results; // Arreglo de personajes
    mensajeEstado.textContent = "";
    mostrarPersonajes();
  } catch (error) {
    mensajeEstado.textContent = "Hubo un error al cargar los personajes.";
  }
}

// Revisar si un personaje ya está en favoritos usando un ciclo for
function esFavorito(idPersonaje) {
  for (let i = 0; i < favoritos.length; i++) {
    if (favoritos[i].id === idPersonaje) {
      return true;
    }
  }
  return false;
}

// Agregar o quitar de favoritos
function cambiarFavorito(personaje) {
  if (esFavorito(personaje.id)) {
    // Si ya existe, creamos un nuevo arreglo sin ese personaje
    let nuevosFavoritos = [];
    for (let i = 0; i < favoritos.length; i++) {
      if (favoritos[i].id !== personaje.id) {
        nuevosFavoritos.push(favoritos[i]);
      }
    }
    favoritos = nuevosFavoritos;
  } else {
    // Si no existe, lo agregamos
    favoritos.push(personaje);
  }

  actualizarContador();
  mostrarPersonajes();
  mostrarFavoritos();
}

function actualizarContador() {
  contadorFavs.textContent = favoritos.length;
}

// Abrir modal con los datos del personaje
function abrirModal(personaje) {
  modalContenido.innerHTML = `
    <img src="${personaje.image}" alt="${personaje.name}" />
    <h3>${personaje.name}</h3>
    <p><strong>Estado:</strong> ${personaje.status}</p>
    <p><strong>Género:</strong> ${personaje.gender}</p>
    <p><strong>Especie:</strong> ${personaje.species}</p>
    <p><strong>Origen:</strong> ${personaje.origin.name}</p>
    <p><strong>Ubicación:</strong> ${personaje.location.name}</p>
  `;
  modalFondo.classList.remove("oculto");
}

function cerrarModal() {
  modalFondo.classList.add("oculto");
}

// 2. Renderizar la lista principal usando un ciclo for
function mostrarPersonajes() {
  listaPersonajes.innerHTML = "";

  for (let i = 0; i < personajes.length; i++) {
    const personaje = personajes[i];
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta";

    const estrella = esFavorito(personaje.id) ? "★" : "☆";

    tarjeta.innerHTML = `
      <img src="${personaje.image}" alt="${personaje.name}" />
      <div class="tarjeta-pie">
        <span class="tarjeta-nombre">${personaje.name}</span>
        <button class="btn-estrella" title="Favorito">${estrella}</button>
      </div>
    `;

    // Clic en imagen o nombre abre el modal
    const img = tarjeta.querySelector("img");
    const nombre = tarjeta.querySelector(".tarjeta-nombre");
    img.addEventListener("click", function () {
      abrirModal(personaje);
    });
    nombre.addEventListener("click", function () {
      abrirModal(personaje);
    });

    // Clic en la estrella agrega o quita de favoritos
    const btnEstrella = tarjeta.querySelector(".btn-estrella");
    btnEstrella.addEventListener("click", function () {
      cambiarFavorito(personaje);
    });

    listaPersonajes.appendChild(tarjeta);
  }
}

// 3. Renderizar la sección de favoritos usando un ciclo for
function mostrarFavoritos() {
  listaFavoritos.innerHTML = "";

  if (favoritos.length === 0) {
    listaFavoritos.innerHTML = "<p>Aún no tienes personajes favoritos.</p>";
    return;
  }

  for (let i = 0; i < favoritos.length; i++) {
    const personaje = favoritos[i];
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta";

    tarjeta.innerHTML = `
      <img src="${personaje.image}" alt="${personaje.name}" />
      <div class="tarjeta-pie">
        <span class="tarjeta-nombre">${personaje.name}</span>
        <button class="btn-estrella" title="Quitar de favoritos">★</button>
      </div>
    `;

    tarjeta.querySelector("img").addEventListener("click", function () {
      abrirModal(personaje);
    });
    tarjeta.querySelector(".tarjeta-nombre").addEventListener("click", function () {
      abrirModal(personaje);
    });
    tarjeta.querySelector(".btn-estrella").addEventListener("click", function () {
      cambiarFavorito(personaje);
    });

    listaFavoritos.appendChild(tarjeta);
  }
}

// Cambiar entre vista de "Todos" y "Mis favoritos"
btnTodos.addEventListener("click", function () {
  seccionTodos.classList.remove("oculto");
  seccionFavoritos.classList.add("oculto");
  btnTodos.classList.add("activo");
  btnFavoritos.classList.remove("activo");
});

btnFavoritos.addEventListener("click", function () {
  seccionTodos.classList.add("oculto");
  seccionFavoritos.classList.remove("oculto");
  btnFavoritos.classList.add("activo");
  btnTodos.classList.remove("activo");
  mostrarFavoritos();
});

// Cerrar modal con botón o clic fuera de la caja
btnCerrarModal.addEventListener("click", cerrarModal);
modalFondo.addEventListener("click", function (evento) {
  if (evento.target === modalFondo) {
    cerrarModal();
  }
});

// Iniciar la aplicación
obtenerPersonajes();
