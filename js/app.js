// Gabriel Read

const formulario = document.getElementById("form-tarea");
const inputId = document.getElementById("id-tarea");
const inputNombre = document.getElementById("nombre-tarea");
const listaTareas = document.getElementById("lista-tareas");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardarEnLocalStorage() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function renderizarTareas() {
  listaTareas.innerHTML = "";

  tareas.forEach((tarea) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${tarea.nombre} - ${tarea.fecha || "Sin fecha"}</span>
      <div class="acciones">
        <button onclick="editarTarea(${tarea.id})">Editar</button>
        <button onclick="eliminarTarea(${tarea.id})">Eliminar</button>
      </div>
    `;

    listaTareas.appendChild(li);
  });
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const id = inputId.value;
  const nombre = inputNombre.value.trim();

  if (!nombre) return;

  if (id) {
    tareas = tareas.map((tarea) =>
      tarea.id == id ? { ...tarea, nombre } : tarea
    );
  } else {
    const fecha = new Date();
    const fechaFormateada = fecha.toLocaleDateString("es-DO");

    tareas.push({
     id: Date.now(),
     nombre,
     fecha: fechaFormateada
});

  guardarEnLocalStorage();
  renderizarTareas();
  formulario.reset();
  inputId.value = "";
});

function editarTarea(id) {
  const tarea = tareas.find((t) => t.id === id);
  inputId.value = tarea.id;
  inputNombre.value = tarea.nombre;
}

function eliminarTarea(id) {
  tareas = tareas.filter((t) => t.id !== id);
  guardarEnLocalStorage();
  renderizarTareas();
}

renderizarTareas();