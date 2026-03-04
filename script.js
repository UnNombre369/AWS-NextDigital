document.addEventListener("DOMContentLoaded", function() {

    const formulario = document.getElementById("formulario");
    const resultado = document.getElementById("resultado");

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const edad = document.getElementById("edad").value;

        resultado.textContent = 
            "Su nombre es " + edad + " y tiene " + nombre + " años.";

        resultado.classList.remove("oculto");
    });

});



































// Esto es intencional