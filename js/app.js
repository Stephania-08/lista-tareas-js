const campo = document.querySelector("#campo-tarea");
const agregar = document.querySelector("#agregar");
const error = document.querySelector("#error");
const lista = document.querySelector("#lista-tareas");
const contadores = document.querySelector("#contadores");
const progreso = document.querySelector("#progreso");
const porcentaje = document.querySelector("#porcentaje");

agregar.addEventListener("click", () => {

    const texto = campo.value.trim();

    if (texto === "") {
        error.textContent = "Debes escribir una tarea";
        return;
    }

    const tarea = document.createElement("li");
    const nombre = document.createElement("span");
    const completar = document.createElement("button");
    const eliminar = document.createElement("button");

    nombre.textContent = texto;

    completar.textContent = "Completar";
    completar.classList.add("completar");

    eliminar.textContent = "Eliminar";
    eliminar.classList.add("eliminar");

    tarea.append(nombre, completar, eliminar);
    lista.append(tarea);

    campo.value = "";
    error.textContent = "";

});

lista.addEventListener("click", (e) => {

    if (e.target.classList.contains("completar")) {

        e.target.parentElement.classList.add("completada");
        e.target.disabled = true;

    }

    if (e.target.classList.contains("eliminar")) {

        e.target.parentElement.remove();

    }

});