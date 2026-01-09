/***********************
 * DATOS DEL JUEGO
 ***********************/

const categorias = {
  futbol: {
    nombre: "⚽ Fútbol",
    subcategorias: {
      jugadores: [
        "Messi",
        "Maradona",
        "Ronaldo",
        "Neymar",
        "Mbappé",
        "Haaland",
        "Zidane",
        "Ronaldinho",
        "Iniesta",
        "Xavi",
        "Edinson Cavani",
  "Marcos Rojo",
  "Darío Benedetto",
  "Cristian Medina",
  "Valentín Barco",
  "Miguel Merentiel",
  "Franco Armani",
  "Nicolás De La Cruz",
  "Esequiel Barco",
  "Nacho Fernández",
  "Pablo Solari",
  "Claudio Echeverri",
  "Lucas Beltrán",
  "Facundo Colidio",
  "Gonzalo Montiel",
  "Marcos Acuña",
  "Leandro Paredes",
  "Paulo Díaz",
  "Ignacio Malcorra",
  "Ángel Di María",
  "Ever Banega",
  "Lisandro Martínez",
  "Cristian Romero",
  "Walter Bou",
  "Matías Soulé",
  "Alexis Mac Allister",
  "Giuliano Galoppo",
  "Juan Fernando Quintero"
      ],
      equipos: [
        "Boca Juniors",
  "River Plate",
  "Racing Club",
  "Independiente",
  "San Lorenzo",
  "Estudiantes",
  "Gimnasia",
  "Vélez",
  "Huracán",
  "Rosario Central",
  "Newell's",
  "Talleres",
  "Belgrano",
  "Instituto",
  "Argentinos Juniors",
  "Lanús",
  "Banfield",
  "Defensa y Justicia",
  "Platense",
  "Sarmiento",
  "Godoy Cruz",
  "Atlético Tucumán",
  "Unión",
  "Colón",
  "Barracas Central",
  "Central Córdoba",
        "Barcelona",
        "Real Madrid",
        "Manchester United",
        "PSG",
        "Bayern Munich"
      ],
      selecciones: [
        "Argentina",
        "Brasil",
        "Francia",
        "Alemania",
        "España",
        "Italia"
      ]
    }
  },

  peliculas: {
    nombre: "🎬 Películas",
    subcategorias: {
      actores: [
        "Leonardo DiCaprio",
        "Brad Pitt",
        "Johnny Depp",
        "Robert De Niro"
      ],
      peliculas: [
        "Titanic",
        "El Padrino",
        "Matrix",
        "Gladiador"
      ]
    }
  }
};

/***********************
 * VARIABLES DE ESTADO
 ***********************/

let categoriaActual = null;
let subcategoriaActual = null;
let cantidadJugadores = 0;

let palabraSecreta = "";
let roles = [];
let jugadorActual = 0;
let cartaMostrada = false;

/***********************
 * ELEMENTOS DEL DOM
 ***********************/

const pantallaCategorias = document.getElementById("pantallaCategorias");
const pantallaSubcategorias = document.getElementById("pantallaSubcategorias");
const pantallaJugadores = document.getElementById("pantallaJugadores");
const pantallaJuego = document.getElementById("pantallaJuego");

const card = document.getElementById("card");
const cardText = document.getElementById("cardText");
const infoJugador = document.getElementById("infoJugador");

/***********************
 * INICIO
 ***********************/

mostrarCategorias();

/***********************
 * PANTALLA CATEGORÍAS
 ***********************/

function mostrarCategorias() {
  ocultarTodo();
  pantallaCategorias.style.display = "block";
  pantallaCategorias.innerHTML = "<h2>Elegí una categoría</h2>";

  Object.keys(categorias).forEach(key => {
    const btn = document.createElement("button");
    btn.textContent = categorias[key].nombre;
    btn.onclick = () => seleccionarCategoria(key);
    pantallaCategorias.appendChild(btn);
  });
}

function seleccionarCategoria(key) {
  categoriaActual = categorias[key];
  mostrarSubcategorias();
}

/***********************
 * PANTALLA SUBCATEGORÍAS
 ***********************/

function mostrarSubcategorias() {
  ocultarTodo();
  pantallaSubcategorias.style.display = "block";
  pantallaSubcategorias.innerHTML = "<h2>Elegí una subcategoría</h2>";

  Object.keys(categoriaActual.subcategorias).forEach(subKey => {
    const btn = document.createElement("button");
    btn.textContent = subKey;
    btn.onclick = () => seleccionarSubcategoria(subKey);
    pantallaSubcategorias.appendChild(btn);
  });
}

function seleccionarSubcategoria(subKey) {
  subcategoriaActual = subKey;
  mostrarCantidadJugadores();
}

/***********************
 * PANTALLA CANTIDAD DE JUGADORES
 ***********************/

function mostrarCantidadJugadores() {
  ocultarTodo();
  pantallaJugadores.style.display = "block";

  pantallaJugadores.innerHTML = `
    <h2>¿Cuántos jugadores?</h2>
    <input type="number" id="inputJugadores" min="3" max="12" value="4">
    <button onclick="iniciarJuego()">Empezar</button>
  `;
}

/***********************
 * INICIO DEL JUEGO
 ***********************/

function iniciarJuego() {
  const input = document.getElementById("inputJugadores");
  cantidadJugadores = Number(input.value);

  if (cantidadJugadores < 3) {
    alert("Mínimo 3 jugadores");
    return;
  }

  palabraSecreta = obtenerPalabraRandom();
  roles = generarRoles(cantidadJugadores);

  jugadorActual = 0;
  cartaMostrada = false;

  ocultarTodo();
  pantallaJuego.style.display = "block";
  actualizarCarta();
}

/***********************
 * LÓGICA DEL JUEGO
 ***********************/

function obtenerPalabraRandom() {
  const lista = categoriaActual.subcategorias[subcategoriaActual];
  return lista[Math.floor(Math.random() * lista.length)];
}

function generarRoles(cantidad) {
  const impostorIndex = Math.floor(Math.random() * cantidad);
  const arrayRoles = [];

  for (let i = 0; i < cantidad; i++) {
    arrayRoles.push(i === impostorIndex ? "🕵️ SOS EL IMPOSTOR" : palabraSecreta);
  }

  return arrayRoles;
}

function actualizarCarta() {
    infoJugador.textContent = `Jugador ${jugadorActual + 1}`;
    cardText.textContent = "";
    card.classList.remove("flipped");
    cartaMostrada = false;
  }
  

card.addEventListener("click", () => {
    if (!cartaMostrada) {
      // Mostrar
      cardText.textContent = roles[jugadorActual];
      card.classList.add("flipped");
      cartaMostrada = true;
    } else {
      // Ocultar
      card.classList.remove("flipped");
      cartaMostrada = false;
  
      setTimeout(() => {
        jugadorActual++;
  
        if (jugadorActual >= roles.length) {
          alert("¡Todos vieron su carta! Arranca el juego 😎");
          mostrarCategorias();
        } else {
          actualizarCarta();
        }
      }, 600); // esperar a que termine la animación
    }
  });
  

/***********************
 * UTILIDADES
 ***********************/

function ocultarTodo() {
  pantallaCategorias.style.display = "none";
  pantallaSubcategorias.style.display = "none";
  pantallaJugadores.style.display = "none";
  pantallaJuego.style.display = "none";
}
