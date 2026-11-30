const campo = document.querySelector("#campo-tarea");
const agregar = document.querySelector("#agregar");
const error = document.querySelector("#error");
const lista = document.querySelector("#lista-tareas");
const contadores = document.querySelector("#contadores");
const progreso = document.querySelector("#progreso");
const porcentaje = document.querySelector("#porcentaje");
const listaVacia = document.querySelector("#lista-vacia");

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

    actualizarProgreso();

});

lista.addEventListener("click", (e) => {

    if (e.target.classList.contains("completar")) {

        const tarea = e.target.parentElement;

        tarea.classList.toggle("completada");

        if (tarea.classList.contains("completada")) {
            e.target.textContent = "Desmarcar";
        } else {
            e.target.textContent = "Completar";
        }

        actualizarProgreso();

    }

    if (e.target.classList.contains("eliminar")) {

        e.target.parentElement.remove();

        actualizarProgreso();

    }

});

function actualizarProgreso() {

    const total = lista.children.length;
    const completadas = lista.querySelectorAll(".completada").length;
    const pendientes = total - completadas;

    let avance = 0;

    if (total > 0) {
        avance = Math.round((completadas / total) * 100);
    }

    contadores.textContent = `Total: ${total} | Completadas: ${completadas} | Pendientes: ${pendientes}`;

    progreso.style.width = avance + "%";

    porcentaje.textContent = avance + " % completado";

    if (total === 0) {
        listaVacia.style.display = "block";
    } else {
        listaVacia.style.display = "none";
    }

}

campo.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        agregar.click();
    }

});