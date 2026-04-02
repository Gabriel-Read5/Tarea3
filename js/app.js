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

  const textoBusqueda = inputBuscador ? inputBuscador.value.toLowerCase() : "";

  const tareasFiltradas = tareas.filter((tarea) =>
    tarea.nombre.toLowerCase().includes(textoBusqueda)
  );

  tareasFiltradas.forEach((tarea) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${tarea.nombre}</span>
      <div class="acciones">
        <button onclick="editarTarea(${tarea.id})">Editar</button>
        <button onclick="eliminarTarea(${tarea.id})">Eliminar</button>
      </div>
    `;

    listaTareas.appendChild(li);
  });

  const total = document.getElementById("total-tareas");
  if (total) {
    total.textContent = tareas.length;
  }
}

if (inputBuscador) {
  inputBuscador.addEventListener("input", renderizarTareas);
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
    tareas.push({
      id: Date.now(),
      nombre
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

renderizarTareas();