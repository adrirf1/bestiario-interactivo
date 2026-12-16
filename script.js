const criaturas = [
  {
    nombre: "Pirodraco",
    emoji: "🔥🐉",
    elemento: "Fuego",
    descripcion: "Un pequeño dragón que vive dentro de volcanes dormidos y estornuda chispas.",
    poder: 85
  },
  {
    nombre: "Lumina",
    emoji: "💧✨",
    elemento: "Agua",
    descripcion: "Medusa flotante que ilumina cuevas subterráneas con su brillo azulado.",
    poder: 70
  },
	  {
    nombre: "Umbragato",
    emoji: "🌑🐱",
    elemento: "Sombra",
    descripcion: "Un felino invisible que solo se deja ver bajo la luz de la luna llena.",
    poder: 92
  }
];

const contenedor = document.getElementById("lista-criaturas");
const buscador = document.getElementById("buscador");
const filtro = document.getElementById("filtro-elemento");

function renderizar() {
  const texto = buscador.value.toLowerCase();
  const elemento = filtro.value;

  const filtradas = criaturas.filter((c) => {
    const coincideTexto =
      c.nombre.toLowerCase().includes(texto) ||
      c.descripcion.toLowerCase().includes(texto);
    const coincideElemento = elemento === "todos" || c.elemento === elemento;
    return coincideTexto && coincideElemento;
  });

  if (filtradas.length === 0) {
    contenedor.innerHTML = "<p>No se encontraron criaturas con ese filtro.</p>";
    return;
  }

  contenedor.innerHTML = filtradas
    .map(
      (c) => `
      <article class="tarjeta">
        <div class="emoji">${c.emoji}</div>
        <h2>${c.nombre}</h2>
        <span class="etiqueta">${c.elemento}</span>
        <p>${c.descripcion}</p>
        <div class="poder">⚡ Nivel de poder: ${c.poder}</div>
      </article>
    `
    )
    .join("");
}

buscador.addEventListener("input", renderizar);
filtro.addEventListener("change", renderizar);

renderizar();
