const fecha = document.getElementById("nacimiento");
const resultado = document.getElementById("resultado");
const ModoOscuroBtn = document.getElementById("modoOscuro")

function ModoOscuro(){
    document.body.classList.toggle("oscuro")
}
ModoOscuroBtn.addEventListener("click", ModoOscuro)

function obtenerFechaNacimiento() {
    return new Date(fecha.value);
}

function obtenerFechaActual() {
    return new Date();
}

function validarFecha(fechaNacimiento, fechaActual) {

    if (!fecha.value) {
        resultado.innerText = "Por favor, ingresa una fecha.";
        return false;
    }

    if (isNaN(fechaNacimiento.getTime()) || fechaNacimiento.getFullYear() < 1900) {
        resultado.innerText = "Por favor, ingresa una fecha válida.";
        return false;
    }

    if (fechaNacimiento > fechaActual) {
        resultado.innerText = "La fecha de nacimiento no puede ser en el futuro.";
        return false;
    }

    return true;
}

function calcularEdadReal(fechaNacimiento, fechaActual) {

    let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    let mes = fechaActual.getMonth() - fechaNacimiento.getMonth();
    let dia = fechaActual.getDate() - fechaNacimiento.getDate();

    if (mes < 0 || (mes === 0 && dia < 0)) {
        edad--;
    }

    return edad;
}

function esCumpleanos(fechaNacimiento, fechaActual) {
    return (
        fechaNacimiento.getDate() === fechaActual.getDate() &&
        fechaNacimiento.getMonth() === fechaActual.getMonth()
    );
}

function esRecienNacido(fechaNacimiento, fechaActual) {

    let edad = calcularEdadReal(fechaNacimiento, fechaActual);

    return edad === 0;
}

function calcularEdad() {

    const fechaNacimiento = obtenerFechaNacimiento();
    const fechaActual = obtenerFechaActual();

    if (!validarFecha(fechaNacimiento, fechaActual)) {
        return;
    }

    const edad = calcularEdadReal(fechaNacimiento, fechaActual);

    let mensaje = "";

    if (esCumpleanos(fechaNacimiento, fechaActual)) {
        mensaje = "¡Feliz cumpleaños! Hoy cumples " + edad + " años.";
    } else {
        mensaje = "Tu edad es: " + edad + " años.";
    }

    if (esRecienNacido(fechaNacimiento, fechaActual)) {
        mensaje += "¡Eres un recién nacido!";
    }

    resultado.innerText = mensaje;

    console.log("Edad calculada:", edad);
}