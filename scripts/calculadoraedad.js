const fecha = document.getElementById("nacimiento");
const resultado = document.getElementById("resultado");
const ModoOscuroBtn = document.getElementById("modoOscuro")

function ModoOscuro(){
    document.body.classList.toggle("oscuro")
}

ModoOscuroBtn.addEventListener("click", ModoOscuro)

function calcularEdad() {
    const fechaNacimiento = new Date(fecha.value);
    const fechaActual = new Date();

    if (isNaN(fechaNacimiento) || fechaNacimiento.getFullYear() < 1900) {
        resultado.innerText = "Por favor, ingresa una fecha válida.";
        return;
    }

    if (fechaNacimiento > fechaActual) {
        resultado.innerText = "La fecha de nacimiento no puede ser en el futuro.";
        return;
    }

    let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    let mes = fechaActual.getMonth() - fechaNacimiento.getMonth();
    let dia = fechaActual.getDate() - fechaNacimiento.getDate();
    

    if (mes < 0 || (mes === 0 && dia < 0)) {
        edad--;
    }

  
    if (
        fechaNacimiento.getUTCDate() === fechaActual.getUTCDate() &&
        fechaNacimiento.getUTCMonth() === fechaActual.getUTCMonth()
    ) {
        resultado.innerText = "🎉 Feliz Cumpleaños! Hoy es tu cumpleaños, tienes " + edad + " años.";
    } else if (fechaNacimiento.getMonth() === fechaActual.getMonth() && 
        fechaNacimiento.getUTCDate() <= fechaActual.getDate()) {
        resultado.innerText = "!Eres un recien nacido!";
    }else {
        resultado.innerText = "Tu edad es de: " + edad;
    } 
    console.log(edad);
    console.log(mes);
    console.log(dia);
}