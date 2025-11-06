document.querySelector("form").addEventListener("submit", function (e) {

    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    // Expresiones regulares para los inputs del formulario
    const regexNombre = /^[A-Za-zñÑáéíóúÁÉÍÓÚ\s]+$/;
    const regexEmail  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTelefono = /^[0-9]{9}$/;

    let mensaje = "";

    if (!regexNombre.test(nombre)) mensaje += "El nombre no es válido.\n";
    if (!apellidos) mensaje += "Los apellidos no pueden estar vacíos.\n";
    if (edad < 16 || edad > 99) mensaje += "La edad debe estar entre 16 y 99.\n";
    if (!regexEmail.test(email)) mensaje += "El email no es válido.\n";
    if (!regexTelefono.test(telefono)) mensaje += "El teléfono debe tener 9 números.\n";

    if (mensaje !== "") {
        alert(mensaje);
        e.preventDefault();
    }
});
