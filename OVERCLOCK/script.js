// Elementos principales
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Cambiar el tema
function aplicarTema(tema) {
    root.dataset.theme = tema;

    const noche = tema === "night";

    if (themeBtn) {
        themeBtn.innerHTML = noche
            ? '<i class="fa-solid fa-sun"></i> Modo día'
            : '<i class="fa-solid fa-moon"></i> Modo noche';

        themeBtn.setAttribute("aria-pressed", noche);
    }

    const titulo = document.getElementById("modeTitle");
    const filaDia = document.getElementById("rowDay");
    const filaNoche = document.getElementById("rowNight");

    if (titulo) {
        titulo.textContent = noche ? "Ahora: modo noche" : "Ahora: modo día";
    }

    if (filaDia) filaDia.classList.toggle("now", !noche);
    if (filaNoche) filaNoche.classList.toggle("now", noche);
}

// Tema automático según el horario
const ahora = new Date();
const finDeSemana = ahora.getDay() === 0 || ahora.getDay() === 6;

aplicarTema(finDeSemana || ahora.getHours() >= 16 ? "night" : "day");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const nuevoTema = root.dataset.theme === "night" ? "day" : "night";
        aplicarTema(nuevoTema);
    });
}

// Menú para móviles
if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        const abierto = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", abierto);
    });

    nav.addEventListener("click", event => {
        if (event.target.closest("a")) {
            nav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
}

// Abrir y cerrar ventanas
document.addEventListener("click", event => {
    const botonInfo = event.target.closest("[data-info]");
    const botonCerrar = event.target.closest("[data-close]");
    const botonReserva = event.target.closest("[data-reserve]");
    const botonPlan = event.target.closest("[data-plan]");

    if (botonInfo) {
        const ventana = document.getElementById("info-" + botonInfo.dataset.info);

        if (ventana) ventana.showModal();
    }

    if (botonCerrar) {
        const ventana = botonCerrar.closest("dialog");

        if (ventana) ventana.close();
    }

    if (botonReserva) {
        abrirReserva(botonReserva.dataset.reserve);
    }

    if (botonPlan) {
        abrirMembresia(botonPlan.dataset.plan);
    }
});

// Reservas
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

// Cambiar de paso y activar los campos correspondientes
function cambiarPaso(primerPaso) {
    if (!paso1 || !paso2) return;

    paso1.hidden = !primerPaso;
    paso2.hidden = primerPaso;

    paso1.querySelectorAll("input, select").forEach(campo => {
        campo.disabled = !primerPaso;
    });

    paso2.querySelectorAll("input, select").forEach(campo => {
        campo.disabled = primerPaso;
    });
}

// Mostrar puestos disponibles
function actualizarSitios() {
    if (!zona || !sitio) return;

    sitio.innerHTML = '<option value="">Selecciona un puesto</option>';

    let puestos = [];

    if (zona.value === "Coworking") {
        puestos = ["Mesa 1", "Mesa 2", "Mesa 3", "Mesa 4"];
    }

    if (zona.value === "Gaming") {
        puestos = ["PC 1", "PC 2", "PC 3", "PC 4"];
    }

    puestos.forEach(puesto => {
        const opcion = document.createElement("option");
        opcion.value = puesto;
        opcion.textContent = puesto;
        sitio.appendChild(opcion);
    });
}

if (zona) {
    zona.addEventListener("change", actualizarSitios);
}

// Abrir reserva
function abrirReserva(tipo) {
    if (!reservaDialog || !formReserva) return;

    formReserva.reset();
    cambiarPaso(true);

    if (zona) {
        zona.value = tipo;
        actualizarSitios();
    }

    reservaDialog.showModal();
}

// Siguiente paso
if (siguiente) {
    siguiente.addEventListener("click", () => {
        const campos = [zona, fecha, hora, sitio];

        for (const campo of campos) {
            if (campo && !campo.reportValidity()) return;
        }

        cambiarPaso(false);
    });
}

// Volver al primer paso
if (anterior) {
    anterior.addEventListener("click", () => {
        cambiarPaso(true);
    });
}

// Confirmar reserva
if (formReserva) {
    formReserva.addEventListener("submit", event => {
        event.preventDefault();

        alert("La reserva se ha completado correctamente.");

        formReserva.reset();
        cambiarPaso(true);

        if (reservaDialog) reservaDialog.close();
    });
}

// Membresías
const membresiaDialog = document.getElementById("membresia-dialog");
const formMembresia = document.getElementById("form-membresia");
const plan = document.getElementById("plan");

// Abrir formulario de membresía
function abrirMembresia(tipo) {
    if (!membresiaDialog) return;

    if (formMembresia) formMembresia.reset();
    if (plan) plan.value = tipo;

    membresiaDialog.showModal();
}

// Confirmar solicitud
if (formMembresia) {
    formMembresia.addEventListener("submit", event => {
        event.preventDefault();

        alert("La solicitud se ha completado correctamente.");

        formMembresia.reset();

        if (membresiaDialog) membresiaDialog.close();
    });
}
