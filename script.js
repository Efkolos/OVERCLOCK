
// Elementos de la página
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
const languageSelect = document.getElementById("languageSelect");

const zona = document.getElementById("zona");
const fecha = document.getElementById("fecha");
const hora = document.getElementById("hora");
const sitio = document.getElementById("sitio");

const form = document.getElementById("form-reserva");
const paso1 = document.getElementById("paso1");
const paso2 = document.getElementById("paso2");

const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");

const mostrarInfo = document.getElementById("mostrarInfo");
const formInfo = document.getElementById("formInfo");

const userBtn = document.getElementById("userBtn");
const userPanel = document.getElementById("userPanel");


// Traducciones
const traducciones = {

    es: {
        navClub: "Club",
        navSpaces: "Espacios",
        navMemberships: "Membresías",
        navEvents: "Eventos",
        navBooking: "Reservar",

        profileTitle: "Mi cuenta",
        profileUser: "Usuario OVERclock",
        profileStatus: "Miembro del club",

        themeDay: "Modo día",
        themeNight: "Modo noche",

        heroTitle1: "Trabaja por la mañana.",
        heroTitle2: "Juega por la tarde.",
        heroDescription: "OVERclock es un espacio que combina coworking, tecnología y gaming en un mismo lugar.",
        bookNow: "Reservar ahora",

        scheduleTitle: "Un espacio para cada momento.",
        scheduleHours: "Horario: De lunes a sábado, de 9:00 a 23:00.",
        scheduleDay: "Por la mañana: coworking y estudio (hasta las 16:00).",
        scheduleNight: "Por la tarde: gaming y comunidad (a partir de las 16:00).",

        spacesTitle: "Nuestros espacios",
        coworkingTitle: "Coworking",
        coworkingDescription: "Un espacio tranquilo y cómodo para estudiar, trabajar y avanzar en proyectos personales.",
        gamingTitle: "Gaming Arena",
        gamingDescription: "Una zona dedicada al gaming y los esports, equipada con ordenadores para jugar, competir y disfrutar de partidas con otros miembros.",
        restTitle: "Zona de descanso",
        restDescription: "Un lugar para hacer una pausa, tomar algo y hablar con otros miembros. Puedes venir aquí para descansar después de estudiar, trabajar o jugar.",
        restNote: "No se necesita reserva.",

        membershipsTitle: "Nuestras membresías",
        basicDescription: "Acceso al coworking para estudiar y trabajar durante el día.",
        premiumDescription: "Acceso al coworking y gaming al mismo tiempo.",
        gamingMembershipDescription: "Acceso a la zona gaming para jugar y competir.",
        membershipButton: "Reservar membresía",
        closeForm: "Cerrar formulario",
        infoTitle: "Solicitar información",
        membershipType: "Tipo de membresía",
        selectMembership: "Selecciona una membresía",
        nameLabel: "Nombre",
        emailLabel: "Correo electrónico",
        send: "Enviar",

        eventsTitle: "Eventos",
        tournamentsTitle: "Torneos gaming",
        tournamentsDescription: "Organizamos competiciones contra equipos de otros clubes en diferentes videojuegos. Puedes participar con tu propio equipo y poner a prueba tus habilidades.",
        communityTitle: "Comunidad",
        communityDescription: "Organizamos actividades para los miembros del club, donde pueden conocerse mejor, compartir ideas y pasar tiempo juntos fuera de las partidas.",

        footerTitle: "OVERclock - Coworking & Gaming",
        footerDescription: "Un espacio para trabajar, jugar y compartir.",
        footerContact: "E-mail: overclock@gmail.com | Teléfono: 670 000 000 | Ubicación: Torrent, Valencia",

        navHome: "Inicio",
        bookingTitle: "Reserva tu espacio",
        bookingDescription: "Elige la zona, la fecha y el horario que prefieras.",
        zoneLabel: "Tipo de espacio",
        selectZone: "Selecciona una zona",
        dateLabel: "Fecha",
        timeLabel: "Hora",
        placeLabel: "Lugar",
        selectZoneFirst: "Selecciona primero una zona",
        next: "Siguiente",
        back: "Volver",
        confirmBooking: "Confirmar reserva",
        returnHome: "Volver a la página principal",

        selectPlace: "Selecciona un lugar",
        completeFields: "Completa todos los campos.",
        futureTime: "Selecciona una hora futura.",
        validDate: "Selecciona una fecha válida.",
        coworkingHours: "Coworking: de lunes a viernes, de 09:00 a 16:00.",
        gamingHours: "Gaming: disponible desde las 16:00 entre semana.",
        reservationReady: "La solicitud de reserva está preparada. No se ha enviado a un servidor.",
        requestReady: "Solicitud preparada correctamente."
    },

    en: {
        navClub: "Club",
        navSpaces: "Spaces",
        navMemberships: "Memberships",
        navEvents: "Events",
        navBooking: "Book",

        profileTitle: "My account",
        profileUser: "OVERclock user",
        profileStatus: "Club member",

        themeDay: "Day mode",
        themeNight: "Night mode",

        heroTitle1: "Work in the morning.",
        heroTitle2: "Play in the afternoon.",
        heroDescription: "OVERclock is a space that combines coworking, technology and gaming in one place.",
        bookNow: "Book now",

        scheduleTitle: "A space for every moment.",
        scheduleHours: "Opening hours: Monday to Saturday, 9:00 to 23:00.",
        scheduleDay: "Morning: coworking and studying (until 16:00).",
        scheduleNight: "Afternoon: gaming and community (from 16:00).",

        spacesTitle: "Our spaces",
        coworkingTitle: "Coworking",
        coworkingDescription: "A quiet and comfortable space to study, work and make progress on personal projects.",
        gamingTitle: "Gaming Arena",
        gamingDescription: "A gaming and esports area equipped with computers to play, compete and enjoy games with other members.",
        restTitle: "Relaxation area",
        restDescription: "A place to take a break, have a drink and talk with other members. You can relax here after studying, working or gaming.",
        restNote: "No reservation required.",

        membershipsTitle: "Our memberships",
        basicDescription: "Access to the coworking area for studying and working during the day.",
        premiumDescription: "Access to coworking and gaming at the same time.",
        gamingMembershipDescription: "Access to the gaming area to play and compete.",
        membershipButton: "Book membership",
        closeForm: "Close form",
        infoTitle: "Request information",
        membershipType: "Membership type",
        selectMembership: "Select a membership",
        nameLabel: "Name",
        emailLabel: "Email address",
        send: "Send",

        eventsTitle: "Events",
        tournamentsTitle: "Gaming tournaments",
        tournamentsDescription: "We organise competitions against teams from other clubs in different video games. You can participate with your own team and test your skills.",
        communityTitle: "Community",
        communityDescription: "We organise activities for club members to get to know each other, share ideas and spend time together outside of gaming.",

        footerTitle: "OVERclock - Coworking & Gaming",
        footerDescription: "A place to work, play and share.",
        footerContact: "Email: overclock@gmail.com | Phone: 670 000 000 | Location: Torrent, Valencia",

        navHome: "Home",
        bookingTitle: "Book your space",
        bookingDescription: "Choose your preferred area, date and time.",
        zoneLabel: "Type of space",
        selectZone: "Select an area",
        dateLabel: "Date",
        timeLabel: "Time",
        placeLabel: "Place",
        selectZoneFirst: "Select an area first",
        next: "Next",
        back: "Back",
        confirmBooking: "Confirm booking",
        returnHome: "Return to the main page",

        selectPlace: "Select a place",
        completeFields: "Please complete all fields.",
        futureTime: "Select a future time.",
        validDate: "Select a valid date.",
        coworkingHours: "Coworking: Monday to Friday, from 09:00 to 16:00.",
        gamingHours: "Gaming: available from 16:00 on weekdays.",
        reservationReady: "Your reservation request is ready. It has not been sent to a server.",
        requestReady: "Request prepared successfully."
    },

    ru: {
        navClub: "Клуб",
        navSpaces: "Пространства",
        navMemberships: "Абонементы",
        navEvents: "События",
        navBooking: "Бронирование",

        profileTitle: "Мой аккаунт",
        profileUser: "Пользователь OVERclock",
        profileStatus: "Участник клуба",

        themeDay: "Дневная тема",
        themeNight: "Ночная тема",

        heroTitle1: "Работай утром.",
        heroTitle2: "Играй вечером.",
        heroDescription: "OVERclock это пространство, объединяющее коворкинг, технологии и гейминг.",
        bookNow: "Забронировать",

        scheduleTitle: "Пространство для каждого момента.",
        scheduleHours: "Часы работы: с понедельника по субботу, с 9:00 до 23:00.",
        scheduleDay: "Утром: коворкинг и учёба (до 16:00).",
        scheduleNight: "Вечером: гейминг и общение (с 16:00).",

        spacesTitle: "Наши пространства",
        coworkingTitle: "Коворкинг",
        coworkingDescription: "Тихое и комфортное пространство для учёбы, работы и личных проектов.",
        gamingTitle: "Игровая арена",
        gamingDescription: "Зона для гейминга и киберспорта с компьютерами для игр, соревнований и общения с другими участниками.",
        restTitle: "Зона отдыха",
        restDescription: "Место, где можно сделать перерыв, выпить что-нибудь и пообщаться с другими участниками. Здесь можно отдохнуть после учёбы, работы или игры.",
        restNote: "Бронирование не требуется.",

        membershipsTitle: "Наши абонементы",
        basicDescription: "Доступ к коворкингу для учёбы и работы в течение дня.",
        premiumDescription: "Доступ к коворкингу и игровой зоне одновременно.",
        gamingMembershipDescription: "Доступ к игровой зоне для игр и соревнований.",
        membershipButton: "Оформить абонемент",
        closeForm: "Закрыть форму",
        infoTitle: "Запросить информацию",
        membershipType: "Тип абонемента",
        selectMembership: "Выберите абонемент",
        nameLabel: "Имя",
        emailLabel: "Электронная почта",
        send: "Отправить",

        eventsTitle: "События",
        tournamentsTitle: "Игровые турниры",
        tournamentsDescription: "Мы организуем соревнования с командами других клубов в различных видеоиграх. Вы можете участвовать со своей командой и проверить свои навыки.",
        communityTitle: "Сообщество",
        communityDescription: "Мы организуем мероприятия для участников клуба, где они могут познакомиться, поделиться идеями и провести время вместе вне игровых матчей.",

        footerTitle: "OVERclock - Коворкинг и гейминг",
        footerDescription: "Пространство для работы, игр и общения.",
        footerContact: "Почта: overclock@gmail.com | Телефон: 670 000 000 | Адрес: Torrent, Valencia",

        navHome: "Главная",
        bookingTitle: "Забронируйте пространство",
        bookingDescription: "Выберите зону, дату и удобное для вас время.",
        zoneLabel: "Тип пространства",
        selectZone: "Выберите зону",
        dateLabel: "Дата",
        timeLabel: "Время",
        placeLabel: "Место",
        selectZoneFirst: "Сначала выберите зону",
        next: "Далее",
        back: "Назад",
        confirmBooking: "Подтвердить бронирование",
        returnHome: "Вернуться на главную страницу",
        
        selectPlace: "Выберите место",
        completeFields: "Заполните все поля.",
        futureTime: "Выберите время в будущем.",
        validDate: "Выберите корректную дату.",
        coworkingHours: "Коворкинг: с понедельника по пятницу, с 09:00 до 16:00.",
        gamingHours: "Гейминг: по будням доступен с 16:00.",
        reservationReady: "Заявка на бронирование подготовлена. Она не была отправлена на сервер.",
        requestReady: "Заявка успешно подготовлена."
    }
};


// Idioma actual
let idioma = localStorage.getItem("idioma") || "es";

if (!traducciones[idioma]) {
    idioma = "es";
}


// Actualizar el texto del botón del tema
function actualizarTextoTema() {
    if (!themeBtn) return;

    const clave = root.dataset.theme === "night"
        ? "themeDay"
        : "themeNight";

    themeBtn.textContent = traducciones[idioma][clave];
}


// Traducir la página
function cambiarIdioma(nuevoIdioma) {
    if (!traducciones[nuevoIdioma]) return;

    idioma = nuevoIdioma;

    document.documentElement.lang = idioma;

    document.querySelectorAll("[data-i18n]").forEach(function(elemento) {
        const clave = elemento.dataset.i18n;

        if (traducciones[idioma][clave]) {
            elemento.textContent = traducciones[idioma][clave];
        }
    });

    actualizarTextoTema();

    if (mostrarInfo && formInfo) {
        mostrarInfo.textContent = formInfo.hidden
            ? traducciones[idioma].membershipButton
            : traducciones[idioma].closeForm;
    }

    localStorage.setItem("idioma", idioma);
}


// Selector de idioma
if (languageSelect) {
    languageSelect.value = idioma;

    languageSelect.addEventListener("change", function() {
        cambiarIdioma(languageSelect.value);
    });
}


// Aplicar idioma guardado
cambiarIdioma(idioma);


// Cambiar tema
function cambiarTema() {
    if (root.dataset.theme === "day") {
        root.dataset.theme = "night";
    } else {
        root.dataset.theme = "day";
    }

    localStorage.setItem("tema", root.dataset.theme);
    actualizarTextoTema();
}


// Recuperar el tema guardado
const temaGuardado = localStorage.getItem("tema");

if (temaGuardado) {
    root.dataset.theme = temaGuardado;
}

actualizarTextoTema();

if (themeBtn) {
    themeBtn.addEventListener("click", cambiarTema);
}


// Seleccionar lugares según la zona
function actualizarSitios() {
    if (!sitio || !zona) return;

    sitio.innerHTML = "";

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = traducciones[idioma].selectPlace;
    sitio.appendChild(opcionInicial);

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
    if (!zona || !fecha || !hora || !sitio) return false;

    if (!zona.value || !fecha.value || !hora.value || !sitio.value) {
        alert(traducciones[idioma].completeFields);
        return false;
    }

    const ahora = new Date();

    const fechaActual = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}-${String(ahora.getDate()).padStart(2, "0")}`;

    if (fecha.value === fechaActual) {
        const [horas, minutos] = hora.value.split(":").map(Number);

        if (horas < ahora.getHours() ||
            (horas === ahora.getHours() && minutos <= ahora.getMinutes())) {
            alert(traducciones[idioma].futureTime);
            return false;
        }
    }

    const fechaElegida = new Date(fecha.value + "T00:00:00");
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaElegida < hoy) {
        alert(traducciones[idioma].validDate);
        return false;
    }

    const diaSemana = fechaElegida.getDay();
    const esFinDeSemana = diaSemana === 0 || diaSemana === 6;
    const horaElegida = Number(hora.value.split(":")[0]);

    if (zona.value === "Coworking") {
        if (esFinDeSemana || horaElegida < 9 || horaElegida >= 16) {
            alert(traducciones[idioma].coworkingHours);
            return false;
        }
    }

    if (zona.value === "Gaming") {
        if (!esFinDeSemana && horaElegida < 16) {
            alert(traducciones[idioma].gamingHours);
            return false;
        }
    }

    return true;
}


// Mostrar el paso seleccionado
function cambiarPaso(primerPaso) {
    if (!paso1 || !paso2) return;

    paso1.hidden = !primerPaso;
    paso2.hidden = primerPaso;

    paso1.querySelectorAll("input, select").forEach(function(campo) {
        campo.disabled = !primerPaso;
    });

    paso2.querySelectorAll("input, select").forEach(function(campo) {
        campo.disabled = primerPaso;
    });
}

if (paso1 && paso2) {
    cambiarPaso(true);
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

        alert(traducciones[idioma].reservationReady);

        form.reset();
        actualizarSitios();
        cambiarPaso(true);
    });
}


// Mostrar formulario de membresía
if (mostrarInfo && formInfo) {
    mostrarInfo.addEventListener("click", function() {
        formInfo.hidden = !formInfo.hidden;

        if (formInfo.hidden) {
            mostrarInfo.textContent = traducciones[idioma].membershipButton;
            mostrarInfo.setAttribute("aria-expanded", "false");
        } else {
            mostrarInfo.textContent = traducciones[idioma].closeForm;
            mostrarInfo.setAttribute("aria-expanded", "true");

            formInfo.scrollIntoView({ behavior: "smooth" });
        }
    });
}


// Enviar solicitud de membresía
if (formInfo) {
    formInfo.addEventListener("submit", function(event) {
        event.preventDefault();

        alert(traducciones[idioma].requestReady);

        formInfo.reset();
        formInfo.hidden = true;

        if (mostrarInfo) {
            mostrarInfo.textContent = traducciones[idioma].membershipButton;
            mostrarInfo.setAttribute("aria-expanded", "false");
        }
    });
}


// Menú de perfil
if (userBtn && userPanel) {
    userBtn.addEventListener("click", function() {
        userPanel.hidden = !userPanel.hidden;

        userBtn.setAttribute(
            "aria-expanded",
            String(!userPanel.hidden)
        );
    });

    document.addEventListener("click", function(event) {
        if (!userBtn.contains(event.target) &&
            !userPanel.contains(event.target)) {

            userPanel.hidden = true;
            userBtn.setAttribute("aria-expanded", "false");
        }
    });
}
