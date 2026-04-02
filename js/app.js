const formulario = document.getElementById("form-tarea");
const inputId = document.getElementById("id-tarea");
const inputNombre = document.getElementById("nombre-tarea");
const listaTareas = document.getElementById("lista-tareas");
const inputBuscador = document.getElementById("buscador");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardarEnLocalStorage() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function renderizarTareas() {
  listaTareas.innerHTML = "";

  const textoBusqueda = inputBuscador.value.toLowerCase();

  const tareasFiltradas = tareas.filter((tarea) =>
    tarea.nombre.toLowerCase().includes(textoBusqueda)
  );

  tareasFiltradas.forEach((tarea) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${tarea.id}</td>
      <td>${tarea.nombre}</td>
      <td>${tarea.fecha || "Sin fecha"}</td>
      <td>
        <button onclick="editarTarea(${tarea.id})">Editar</button>
        <button onclick="eliminarTarea(${tarea.id})">Eliminar</button>
      </td>
    `;

    listaTareas.appendChild(fila);
  });
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const id = inputId.value;
  const nombre = inputNombre.value.trim();

  if (!nombre || nombre.length < 3) {
    alert("La tarea debe tener al menos 3 caracteres.");
    return;
  }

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
  }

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

inputBuscador.addEventListener("input", renderizarTareas);

renderizarTareas();