alert("Bienvenido a Delicias Gourmet");

document.getElementById("contactForm")?.addEventListener("submit", function (event) {
    event.preventDefault();

    let nombre =
        document.getElementById("nombre").value;

    let numero =
        document.getElementById("numero").value;

    let mensaje =
        document.getElementById("mensaje").value;

    if (nombre && numero && mensaje) {
        alert("Gracias " + nombre +
            ", tu mensaje fue enviado correctamente");
    }
    else {

        alert("Completa todos los campos");
    }
});