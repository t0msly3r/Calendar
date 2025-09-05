let eventos = [];

function timeToRow(hora) {
    const [h, m] = hora.split(":").map(Number);
    // Cada hora tiene 4 intervalos de 15 minutos, empezando en la fila 2
    return h * 4 + (m / 15) + 2;
}

function renderEvento(e) {
    const div = document.createElement("div");
    div.className = "evento";

    const titulo = document.createElement("div");
    titulo.className = "evento-titulo";
    titulo.textContent = e.titulo;
    div.appendChild(titulo);

    // Añadir descripción si existe y no está vacía
    if (e.descripcion && e.descripcion.trim()) {
        const descripcion = document.createElement("div");
        descripcion.className = "evento-descripcion";
        descripcion.textContent = e.descripcion;
        div.appendChild(descripcion);
    }

    // Calcular filas de inicio y fin
    const startRow = timeToRow(e.inicio);
    const endRow = timeToRow(e.fin);

    div.style.gridColumn = e.dia;
    div.style.gridRow = `${startRow} / ${endRow}`;
    div.style.background = e.color || "#4caf50";

    document.querySelector(".grid").appendChild(div);
}

function renderAllEvents() {
    // Limpiar eventos existentes
    const existingEvents = document.querySelectorAll('.evento');
    existingEvents.forEach(event => event.remove());

    eventos.forEach(renderEvento);
}

function isValidTimeInterval(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return [0, 15, 30, 45].includes(minutes);
}

// Crear las filas de horas dinámicamente
const grid = document.querySelector(".grid");
for (let i = 2; i <= 97; i++) {
    const fila = document.createElement("div");
    fila.className = "fila-hora";
    fila.style.gridRow = i;
    grid.appendChild(fila);
}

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
    const description = document.getElementById("description").value;
    const day = parseInt(document.getElementById("day").value);
    const startTime = document.getElementById("start-time").value;
    const endTime = document.getElementById("end-time").value;
    const color = document.getElementById("color").value;

    // Validar que la hora de fin sea posterior a la de inicio
    if (startTime >= endTime) {
        alert("La hora de fin debe ser posterior a la hora de inicio");
        return;
    }

    if (!isValidTimeInterval(startTime) || !isValidTimeInterval(endTime)) {
    alert("Las horas deben ser en intervalos de 15 minutos (:00, :15, :30, :45)");
    return;
    }

    // Crear nuevo evento
    const newEvent = {
        titulo: title,
        descripcion: description,
        dia: day,
        inicio: startTime,
        fin: endTime,
        color: color
    };
    eventos.push(newEvent);
    // Re-renderizar todos los eventos
    renderAllEvents();
    // Cerrar modal y resetear formulario
    modal.style.display = "none";
    eventForm.reset();
    
    console.log("Evento añadido:", newEvent);
});

renderAllEvents();