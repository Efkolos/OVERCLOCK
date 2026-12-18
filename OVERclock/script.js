// Elementos de la página
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

const zona = document.getElementById("zona");
const fecha = document.getElementById("fecha");
const hora = document.getElementById("hora");
const sitio = document.getElementById("sitio");

const form = document.getElementById("form-reserva");
const paso1 = document.getElementById("paso1");
const paso2 = document.getElementById("paso2");

const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");

// Cambiar tema
function cambiarTema() {
    if (root.dataset.theme === "day") {
        root.dataset.theme = "night";
        themeBtn.textContent = "Cambiar a modo día";
    } else {
        root.dataset.theme = "day";
        themeBtn.textContent = "Cambiar a modo noche";
    }
    localStorage.setItem("tema", root.dataset.theme);
}

// Recuperar el tema guardado
const temaGuardado = localStorage.getItem("tema");

if (temaGuardado) {
    root.dataset.theme = temaGuardado;
}
if (themeBtn) {
  themeBtn.textContent = root.dataset.theme === "night"
    ? "Cambiar a modo día"
    : "Cambiar a modo noche";

    themeBtn.addEventListener("click", cambiarTema);
  }

// Seleccionar lugares según la zona
function actualizarSitios() {
    sitio.innerHTML = '<option value="">Selecciona un lugar</option>';

    let lugares = [];

    if (zona.value === "Coworking") {
        lugares = ["Mesa 1", "Mesa 2", "Mesa 3", "Mesa 4"];
    }

    if (zona.value === "Gaming") {
        lugares = ["PC 1", "PC 2", "PC 3", "PC 4"];
    }

    lugares.forEach(function(lugar) {
        const opcion = document.createElement("option");
        opcion.value = lugar;
        opcion.textContent = lugar;
        sitio.appendChild(opcion);
    });
}

if (zona) {
    zona.addEventListener("change", actualizarSitios);
}

// Fecha mínima: hoy
if (fecha) {
    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    fecha.min = `${año}-${mes}-${dia}`;
}

// Comprobar fecha y horario
function comprobarHorario() {
    if (!zona.value || !fecha.value || !hora.value || !sitio.value) {
        alert("Completa todos los campos.");
        return false;
    }
const ahora = new Date();

const fechaActual = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}-${String(ahora.getDate()).padStart(2, "0")}`;

if (fecha.value === fechaActual) {
    const [horas, minutos] = hora.value.split(":").map(Number);

    if (horas < ahora.getHours() ||
        (horas === ahora.getHours() && minutos <= ahora.getMinutes())) {
        alert("Selecciona una hora futura.");
        return false;
    }
}
    const fechaElegida = new Date(fecha.value + "T00:00:00");
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaElegida < hoy) {
        alert("Selecciona una fecha válida.");
        return false;
    }

    const diaSemana = fechaElegida.getDay();
    const esFinDeSemana = diaSemana === 0 || diaSemana === 6;
    const horaElegida = Number(hora.value.split(":")[0]);

    if (zona.value === "Coworking") {
        if (esFinDeSemana || horaElegida < 9 || horaElegida >= 16) {
            alert("Coworking: de lunes a viernes, de 09:00 a 16:00.");
            return false;
        }
    }

    if (zona.value === "Gaming") {
        if (!esFinDeSemana && horaElegida < 16) {
            alert("Gaming: disponible desde las 16:00 entre semana.");
            return false;
        }
    }

    return true;
}

// Mostrar el paso seleccionado
function cambiarPaso(primerPaso) {
    paso1.hidden = !primerPaso;
    paso2.hidden = primerPaso;
}

// Ir al segundo paso
if (siguiente) {
    siguiente.addEventListener("click", function() {
        if (comprobarHorario()) {
            cambiarPaso(false);
        }
    });
}

// Volver al primer paso
if (anterior) {
    anterior.addEventListener("click", function() {
        cambiarPaso(true);
    });
}

// Confirmar reserva
if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("La solicitud de reserva está preparada. No se ha enviado a un servidor.");

        form.reset();
        actualizarSitios();
        cambiarPaso(true);
    });
}

// Mostrar formulario de membresía

const mostrarInfo = document.getElementById("mostrarInfo");
const formInfo = document.getElementById("formInfo");

if (mostrarInfo && formInfo) {

    mostrarInfo.addEventListener("click", function() {

        formInfo.hidden = !formInfo.hidden;

        if (formInfo.hidden) {
            mostrarInfo.textContent = "Reservar membresía";
            mostrarInfo.setAttribute("aria-expanded", "false");
        } else {
            mostrarInfo.textContent = "Cerrar formulario";
            mostrarInfo.setAttribute("aria-expanded", "true");

            formInfo.scrollIntoView({ behavior: "smooth" });
        }

    });

}

// Enviar solicitud

if (formInfo) {

    formInfo.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Solicitud preparada correctamente.");

        formInfo.reset();
        formInfo.hidden = true;

        mostrarInfo.textContent = "Reservar membresía";
        mostrarInfo.setAttribute("aria-expanded", "false");

    });

}