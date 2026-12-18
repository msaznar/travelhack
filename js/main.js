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