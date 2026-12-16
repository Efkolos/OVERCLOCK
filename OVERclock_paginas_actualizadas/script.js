// Elementos principales
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Cambiar el tema de la página
function aplicarTema(tema) {
    root.dataset.theme = tema;

    if (themeBtn) {
        if (tema === "night") {
            themeBtn.textContent = "Modo día";
            themeBtn.setAttribute("aria-pressed", "true");
        } else {
            themeBtn.textContent = "Modo noche";
            themeBtn.setAttribute("aria-pressed", "false");
        }
    }

    const titulo = document.getElementById("modeTitle");
    const filaDia = document.getElementById("rowDay");
    const filaNoche = document.getElementById("rowNight");

    if (titulo) {
        if (tema === "night") {
            titulo.textContent = "Ahora: modo noche";
        } else {
            titulo.textContent = "Ahora: modo día";
        }
    }

    if (filaDia) {
        filaDia.classList.toggle("now", tema === "day");
    }

    if (filaNoche) {
        filaNoche.classList.toggle("now", tema === "night");
    }
}

// Tema automático según el día y la hora
const ahora = new Date();
const dia = ahora.getDay();

if (dia === 0 || dia === 6 || ahora.getHours() >= 16) {
    aplicarTema("night");
} else {
    aplicarTema("day");
}

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        if (root.dataset.theme === "night") {
            aplicarTema("day");
        } else {
            aplicarTema("night");
        }
    });
}

// Menú para móviles
if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
        nav.classList.toggle("open");

        if (nav.classList.contains("open")) {
            menuBtn.setAttribute("aria-expanded", "true");
        } else {
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });

    const enlaces = nav.querySelectorAll("a");

    enlaces.forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            nav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

// Abrir ventanas de información
const botonesInfo = document.querySelectorAll("[data-info]");

botonesInfo.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const ventana = document.getElementById("info-" + boton.dataset.info);

        if (ventana) {
            ventana.showModal();
        }
    });
});

// Cerrar ventanas
const botonesCerrar = document.querySelectorAll("[data-close]");

botonesCerrar.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const ventana = boton.closest("dialog");

        if (ventana) {
            ventana.close();
        }
    });
});

// Membresías
const membresiaDialog = document.getElementById("membresia-dialog");
const formMembresia = document.getElementById("form-membresia");
const plan = document.getElementById("plan");
const botonesPlan = document.querySelectorAll("[data-plan]");

botonesPlan.forEach(function (boton) {
    boton.addEventListener("click", function () {
        if (membresiaDialog && formMembresia) {
            formMembresia.reset();
            plan.value = boton.dataset.plan;
            membresiaDialog.showModal();
        }
    });
});

if (formMembresia) {
    formMembresia.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("La solicitud de membresía se ha preparado. Esta demostración no envía datos a un servidor.");
        formMembresia.reset();
        membresiaDialog.close();
    });
}

// Elementos del formulario de reserva
const reservaDialog = document.getElementById("reserva-dialog");
const formReserva = document.getElementById("form-reserva");
const zona = document.getElementById("zona");
const fecha = document.getElementById("fecha");
const hora = document.getElementById("hora");
const sitio = document.getElementById("sitio");
const paso1 = document.getElementById("paso1");
const paso2 = document.getElementById("paso2");
const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");
let reservaFija = false;

// No permitir fechas anteriores a hoy
if (fecha) {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    let mes = hoy.getMonth() + 1;
    let diaHoy = hoy.getDate();

    if (mes < 10) {
        mes = "0" + mes;
    }

    if (diaHoy < 10) {
        diaHoy = "0" + diaHoy;
    }

    fecha.min = anio + "-" + mes + "-" + diaHoy;
}

// Mostrar los puestos de la zona seleccionada
function actualizarSitios() {
    if (!zona || !sitio) {
        return;
    }

    sitio.innerHTML = "<option value=''>Selecciona un puesto</option>";

    let puestos = [];

    if (zona.value === "Coworking") {
        puestos = ["Mesa 1", "Mesa 2", "Mesa 3", "Mesa 4"];
    }

    if (zona.value === "Gaming") {
        puestos = ["PC 1", "PC 2", "PC 3", "PC 4"];
    }

    puestos.forEach(function (puesto) {
        const opcion = document.createElement("option");
        opcion.value = puesto;
        opcion.textContent = puesto;
        sitio.appendChild(opcion);
    });
}

if (zona) {
    zona.addEventListener("change", actualizarSitios);
}

// Cambiar entre los dos pasos del formulario
function cambiarPaso(primerPaso) {
    if (!paso1 || !paso2) {
        return;
    }

    paso1.hidden = !primerPaso;
    paso2.hidden = primerPaso;

    if (zona) {
        zona.disabled = reservaFija || !primerPaso;
    }

    if (fecha) {
        fecha.disabled = !primerPaso;
    }

    if (hora) {
        hora.disabled = !primerPaso;
    }

    if (sitio) {
        sitio.disabled = !primerPaso;
    }
}

// Abrir formulario desde Espacios o Reservas
function abrirReserva(tipo, bloqueada) {
    if (!reservaDialog || !formReserva) {
        return;
    }

    formReserva.reset();
    reservaFija = bloqueada;
    cambiarPaso(true);

    if (zona) {
        zona.value = tipo;
        zona.disabled = bloqueada;
        actualizarSitios();
    }

    reservaDialog.showModal();
}

// En Espacios se puede elegir la zona en el formulario
const botonesReserva = document.querySelectorAll("[data-reserve]");

botonesReserva.forEach(function (boton) {
    boton.addEventListener("click", function () {
        abrirReserva("", false);
    });
});

// En Reservas la zona ya viene elegida por el botón
const botonesReservaFija = document.querySelectorAll("[data-reserve-fixed]");

botonesReservaFija.forEach(function (boton) {
    boton.addEventListener("click", function () {
        abrirReserva(boton.dataset.reserveFixed, true);
    });
});

// Comprobar fecha y horario antes de pasar al siguiente paso
function comprobarHorario() {
    if (!zona.value || !fecha.value || !hora.value || !sitio.value) {
        alert("Completa todos los campos antes de continuar.");
        return false;
    }

    const fechaElegida = new Date(fecha.value + "T12:00:00");
    const diaElegido = fechaElegida.getDay();
    const horaElegida = parseInt(hora.value.substring(0, 2));
    const momentoElegido = new Date(fecha.value + "T" + hora.value);
    const momentoActual = new Date();

    if (momentoElegido <= momentoActual) {
        alert("Selecciona una fecha y una hora futuras.");
        return false;
    }

    if (zona.value === "Coworking") {
        if (diaElegido === 0 || diaElegido === 6) {
            alert("El coworking solo está disponible de lunes a viernes.");
            return false;
        }

        if (horaElegida >= 16) {
            alert("El coworking está disponible antes de las 16:00.");
            return false;
        }
    }

    if (zona.value === "Gaming") {
        if (diaElegido !== 0 && diaElegido !== 6 && horaElegida < 16) {
            alert("El gaming está disponible desde las 16:00 entre semana.");
            return false;
        }
    }

    return true;
}

if (siguiente) {
    siguiente.addEventListener("click", function () {
        if (comprobarHorario()) {
            cambiarPaso(false);
        }
    });
}

if (anterior) {
    anterior.addEventListener("click", function () {
        cambiarPaso(true);
    });
}

if (formReserva) {
    formReserva.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("La solicitud de reserva se ha preparado. Esta demostración no guarda reservas en una base de datos.");
        formReserva.reset();
        reservaFija = false;
        cambiarPaso(true);
        zona.disabled = false;
        reservaDialog.close();
    });
}
