// ==========================================
// PIXEL QUEST BLOG
// Archivo principal de JavaScript
// ==========================================


// ==========================================
// MENSAJE DE BIENVENIDA
// Se ejecuta cuando la página termina de cargar
// ==========================================

window.addEventListener("DOMContentLoaded", () => {

    console.log("🎮 Pixel Quest Blog cargado correctamente.");

    alert("¡Bienvenido a Pixel Quest Blog!");

});


// ==========================================
// FORMULARIO
// ==========================================

// Obtener el formulario
const formulario = document.getElementById("formulario");

// Verificar que el formulario exista antes de usarlo
if (formulario) {

    formulario.addEventListener("submit", function (event) {

        // Evita que la página se recargue al enviar el formulario
        event.preventDefault();

        // Obtener la información capturada por el usuario
        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const juego = document.getElementById("juego").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        // Verificar que todos los campos tengan información
        if (nombre === "" || correo === "" || juego === "" || mensaje === "") {

            alert("Por favor completa todos los campos.");

            return;

        }

        // Expresión regular sencilla para validar el correo electrónico
        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!correoValido.test(correo)) {

            alert("Por favor ingresa un correo electrónico válido.");

            return;

        }

        // Mostrar mensaje de confirmación
        alert(`¡Gracias ${nombre}! Tu opinión sobre "${juego}" fue enviada correctamente.`);

        // Limpiar los campos del formulario
        formulario.reset();

    });

}


// ==========================================
// NAVEGACIÓN SUAVE
// ==========================================

// Obtener todos los enlaces del menú
const enlaces = document.querySelectorAll("nav a");

// Recorrer cada enlace
enlaces.forEach(enlace => {

    enlace.addEventListener("click", function (event) {

        // Evita el salto automático de la página
        event.preventDefault();

        // Obtener la sección correspondiente
        const seccion = document.querySelector(this.getAttribute("href"));

        // Verificar que la sección exista
        if (seccion) {

            seccion.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});