let eventos = [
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
    const endRow = timeToRow(e.fin);

    div.style.gridColumn = e.dia; // día (2..8)
    div.style.gridRow = `${startRow} / ${endRow}`;
    div.style.background = e.color || "#4caf50";

    document.querySelector(".grid").appendChild(div);
}

function renderAllEvents() {
    // Limpiar eventos existentes
    const existingEvents = document.querySelectorAll('.evento');
    existingEvents.forEach(event => event.remove());
    
    // Renderizar todos los eventos
    eventos.forEach(renderEvento);
}

// Crear las filas de horas dinámicamente
const grid = document.querySelector(".grid");
for (let i = 2; i <= 97; i++) {
    const fila = document.createElement("div");
    fila.className = "fila-hora";
    fila.style.gridRow = i;
    grid.appendChild(fila);
}

// Modal functionality
const modal = document.getElementById("event-modal");
const addEventBtn = document.getElementById("add-event-btn");
const closeBtn = document.getElementsByClassName("close")[0];
const eventForm = document.getElementById("event-form");

// Abrir modal
addEventBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

// Cerrar modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    eventForm.reset();
});

// Cerrar modal al hacer clic fuera
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
        eventForm.reset();
    }
});

// Manejar envío del formulario
eventForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const title = document.getElementById("title").value;
    const day = parseInt(document.getElementById("day").value);
    const startTime = document.getElementById("start-time").value;
    const endTime = document.getElementById("end-time").value;
    const color = document.getElementById("color").value;

    // Validar que la hora de fin sea posterior a la de inicio
    if (startTime >= endTime) {
        alert("La hora de fin debe ser posterior a la hora de inicio");
        return;
    }

    // Crear nuevo evento
    const newEvent = {
        titulo: title,
        dia: day,
        inicio: startTime,
        fin: endTime,
        color: color
    };

    // Añadir a la lista de eventos
    eventos.push(newEvent);
    
    // Re-renderizar todos los eventos
    renderAllEvents();
    
    // Cerrar modal y resetear formulario
    modal.style.display = "none";
    eventForm.reset();
    
    console.log("Evento añadido:", newEvent);
});

// Renderizar eventos iniciales
renderAllEvents();