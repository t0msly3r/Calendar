const eventos = [
  {
    titulo: "Reunión de equipo",
    dia: 2,
    inicio: "10:00",
    fin: "11:30",
    color: "#4caf50"
  },
  {
    titulo: "Clase de inglés",
    dia: 4,
    inicio: "14:00",
    fin: "15:30",
    color: "#2196f3"
  }
];

function timeToRow(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 4 + (m / 15) + 2; 
  // +2 porque grid-row=2 empieza en 00:00
}


function renderEvento(e) {
  const div = document.createElement("div");
  div.className = "evento";
  div.textContent = e.titulo;

  const startRow = timeToRow(e.inicio);
  const endRow   = timeToRow(e.fin);

  div.style.gridColumn = e.dia; // día (2..8)
  div.style.gridRow = `${startRow} / ${endRow}`;
  div.style.background = e.color || "#4caf50";

  document.querySelector(".grid").appendChild(div);
}

const grid = document.querySelector(".grid");
for (let i = 2; i <= 97; i++) {  // 96 filas
  const fila = document.createElement("div");
  fila.className = "fila-hora";
  fila.style.gridRow = i;
  grid.appendChild(fila);
}

let modal = document.getElementById("event-modal");
let modalContent = document.getElementById("modal-content");

modalContent.addEventListener("click", () => {
  modal.style.display = "flex";
});
