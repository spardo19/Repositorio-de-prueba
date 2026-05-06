console.log("Página cargada correctamente");

window.onload = function () {
    alert("Bienvenido a Gaming World");
}

const boton = document.getElementById("colorBtn");

boton.addEventListener("click", function () {

    const header = document.querySelector("header");

    header.style.backgroundColor = "purple";

});