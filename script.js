let tareas = [];
let idActual = 0;
let mostrarCompletadas = true;

const formulario = document.getElementById("formulario-tarea");
const inputTarea = document.getElementById("input-tarea");
const listaPendientes = document.getElementById("lista-pendientes");
const listaCompletadas = document.getElementById("lista-completadas");
const botonToggleCompletadas = document.getElementById("toggle-completadas");


formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    const texto = inputTarea.value.trim();

    if (texto !== "") {
        agregarTarea(texto);
        inputTarea.value = "";
    }
});

function agregarTarea(texto) {
    const nuevaTarea = {
        id: idActual++,
        texto: texto,
        completada: false

    };

    tareas.push(nuevaTarea);
    guardarEnLocalStorage();
    renderizarTareas();
}

function renderizarTareas() {
    listaPendientes.innerHTML = "";
    listaCompletadas.innerHTML = "";
    listaCompletadas.style.display = mostrarCompletadas ? "block" : "none";

    tareas.forEach(tarea => {
        const li = document.createElement("li");
        li.className = "tarea";

        if (tarea.completada) {
            li.classList.add("completada");
        } 

        const span = document.createElement("span");
        span.textContent = tarea.texto;

        const botonEstado = document.createElement("button");
        botonEstado.textContent = tarea.completada ? "↩️" : "✅";
        botonEstado.setAttribute("aria-label", tarea.completada ? "Deshacer tarea" : "Marcar como hecha");
        botonEstado.addEventListener("click", () => toggleCompletada(tarea.id));

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "🗑️";
        botonEliminar.setAttribute("aria-label", "Eliminar tarea");
        botonEliminar.addEventListener("click", () => {
            li.classList.add("ocultar");
            setTimeout(() => eliminarTarea(tarea.id), 400);
        });

        if (!tarea.completada) {
            const btnEditar = document.createElement("button");
            btnEditar.textContent = "✏️";
            btnEditar.setAttribute("aria-label", "Editar tarea");
            btnEditar.addEventListener("click", () => {
                const input = document.createElement("input");
                input.type = "text";
                input.value = tarea.texto;
                input.className = "input-editar";

                li.replaceChild(input, span);
                input.focus();

                const guardarEdicion = () => {
                    const nuevoTexto = input.value.trim();
                    if (nuevoTexto !== "") {
                        tarea.texto = nuevoTexto;
                        guardarTareas();
                    }
                    renderizarTareas();
                };

                input.addEventListener("blur", guardarEdicion);
                input.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") {
                        guardarEdicion();
                    }
                });
            });

            li.appendChild(btnEditar);
        }

        li.appendChild(span);
        li.appendChild(botonEstado);
        li.appendChild(botonEliminar);

        if (tarea.completada) {
            listaCompletadas.appendChild(li);
        } else {
            listaPendientes.appendChild(li);
        }

        setTimeout(() => li.classList.add("mostrar"), 10);
    });

    actualizarContador();
}

function actualizarContador() {
    const pendientes = tareas.filter(t => !t.completada).length;
    const completadas = tareas.filter(t => t.completada).length;

    contador.textContent = `Tienes ${pendientes} pendientes y ${completadas} completadas`;

   
    contador.classList.add("animar");
    setTimeout(() => contador.classList.remove("animar"), 300);
}

function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    guardarEnLocalStorage();
    renderizarTareas();
}

function toggleCompletada(id) {
    tareas = tareas.map(tarea => {

        if (tarea.id === id) {
            return { ...tarea, completada: !tarea.completada };
        }
        return tarea;
    });
    guardarEnLocalStorage();
    renderizarTareas();
}

function guardarEnLocalStorage() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

window.addEventListener("DOMContentLoaded", () => {
    const tareasGuardadas = localStorage.getItem("tareas");

    if (tareasGuardadas) {
        tareas = JSON.parse(tareasGuardadas);
        if (tareas.length > 0) {
            idActual = Math.max(...tareas.map(t => t.id)) + 1;
        }
        renderizarTareas();
    }
});

botonToggleCompletadas.addEventListener("click", () => {
    mostrarCompletadas = !mostrarCompletadas;
    botonToggleCompletadas.textContent = mostrarCompletadas
        ? "Ocultar realizadas"
        : "Mostrar realizadas";
    renderizarTareas();
});
