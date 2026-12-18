/* ===== IDIOMA ===== */
const botonIdioma = document.getElementById("btn-idioma");

function traducir(espanol, ingles) {
    if (botonIdioma.innerHTML === "ES") {
        return ingles;
    } else {
        return espanol;
    }
}

/* ===== MENÚ ===== */
const botonMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");
const enlaces = document.querySelectorAll(".menu ul a");

function cerrarMenu() {
    menu.className = "menu";
    botonMenu.innerHTML = traducir("Menú", "Menu");
}

botonMenu.onclick = function () {
    if (menu.className === "menu") {
        menu.className = "menu abierto";
        botonMenu.innerHTML = traducir("Cerrar", "Close");
    } else {
        cerrarMenu();
    }
};

for (let i = 0; i < enlaces.length; i++) {
    enlaces[i].onclick = function () {
        document.querySelector(".menu a.activo").className = "";
        enlaces[i].className = "activo";
        cerrarMenu();
    };
}

/* ===== MODO OSCURO ===== */
const botonTema = document.getElementById("btn-tema");
const pagina = document.querySelector("body");

function ponerTema(tema) {
    pagina.className = tema;
    localStorage.setItem("tema", tema);

    if (tema === "oscuro") {
        botonTema.innerHTML = traducir("Modo claro", "Light mode");
    } else {
        botonTema.innerHTML = traducir("Modo oscuro", "Dark mode");
    }
}

botonTema.onclick = function () {
    if (pagina.className === "oscuro") {
        ponerTema("claro");
    } else {
        ponerTema("oscuro");
    }
};

if (localStorage.getItem("tema") === "oscuro") {
    ponerTema("oscuro");
}

/* ===== CONVERSOR ===== */
const formConversor = document.getElementById("form-conversor");
const resultado = document.getElementById("resultado");

async function convertir() {
    const cantidad = document.getElementById("cantidad").value;
    const moneda = document.getElementById("moneda").value;

    resultado.innerHTML = traducir("Cargando...", "Loading...");

    try {
        const respuesta = await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=" + moneda);
        const datos = await respuesta.json();
        const total = cantidad * datos.rates[moneda];

        resultado.innerHTML = cantidad + traducir(" € son ", " € is ") + total.toFixed(2) + " " + moneda;
    } catch (error) {
        console.log(error);
        resultado.innerHTML = traducir("No se ha podido consultar el cambio. Inténtalo de nuevo en unos minutos.", "The exchange rate is not available. Please try again in a few minutes.");
    }
}

formConversor.onsubmit = function (evento) {
    evento.preventDefault();
    convertir();
};

/* ===== BUSCADOR Y FILTROS ===== */
const buscador = document.getElementById("buscador");
const botones = document.querySelectorAll(".categoria");
const tarjetas = document.querySelectorAll(".tarjeta");
const contador = document.getElementById("contador");
let categoria = "todas";

function filtrar() {
    const texto = buscador.value.toLowerCase();
    let encontrados = 0;

    for (let i = 0; i < tarjetas.length; i++) {
        const titulo = tarjetas[i].querySelector("h3").innerHTML.toLowerCase();
        const truco = tarjetas[i].querySelector("p").innerHTML.toLowerCase();

        const coincideTexto = titulo.includes(texto) || truco.includes(texto);
        const coincideCategoria = categoria === "todas" || tarjetas[i].className === "tarjeta " + categoria;

        if (coincideTexto && coincideCategoria) {
            tarjetas[i].style.display = "block";
            encontrados = encontrados + 1;
        } else {
            tarjetas[i].style.display = "none";
        }
    }

    contador.innerHTML = traducir("Lifehacks encontrados: ", "Lifehacks found: ") + encontrados;
}

buscador.oninput = filtrar;

for (let i = 0; i < botones.length; i++) {
    botones[i].onclick = function () {
        document.querySelector(".categoria.activa").className = "categoria";
        botones[i].className = "categoria activa";
        categoria = botones[i].value;
        filtrar();
    };
}

/* ===== FORMULARIO COMPARTE ===== */
const formComparte = document.getElementById("form-comparte");
const mensajeForm = document.getElementById("mensaje-form");
const campos = document.querySelectorAll("#form-comparte input, #form-comparte select, #form-comparte textarea");

formComparte.onsubmit = function (evento) {
    evento.preventDefault();
    mensajeForm.innerHTML = traducir("¡Gracias por compartir tu truco! Esta web es una demo y no guarda tus datos.", "Thanks for sharing your tip! This website is a demo and does not save your data.");

    for (let i = 0; i < campos.length; i++) {
        campos[i].value = "";
    }
};
