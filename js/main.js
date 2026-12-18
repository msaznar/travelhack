/* ===== MENÚ ===== */
const botonMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");
const enlaces = document.querySelectorAll(".menu a");

function cerrarMenu() {
    menu.className = "menu";
    botonMenu.innerHTML = "Menú";
}

botonMenu.onclick = function () {
    if (menu.className === "menu") {
        menu.className = "menu abierto";
        botonMenu.innerHTML = "Cerrar";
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
        botonTema.innerHTML = "Modo claro";
    } else {
        botonTema.innerHTML = "Modo oscuro";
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

    resultado.innerHTML = "Cargando...";

    try {
        const respuesta = await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=" + moneda);
        const datos = await respuesta.json();
        const total = cantidad * datos.rates[moneda];

        resultado.innerHTML = cantidad + " € son " + total.toFixed(2) + " " + moneda;
    } catch (error) {
        console.log(error);
        resultado.innerHTML = "No se ha podido consultar el cambio. Inténtalo de nuevo en unos minutos.";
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

    contador.innerHTML = "Lifehacks encontrados: " + encontrados;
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
    mensajeForm.innerHTML = "¡Gracias por compartir tu truco! Esta web es una demo y no guarda tus datos.";

    for (let i = 0; i < campos.length; i++) {
        campos[i].value = "";
    }
};