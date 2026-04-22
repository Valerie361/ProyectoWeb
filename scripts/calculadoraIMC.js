let peso = document.getElementById("peso");
let altura = document.getElementById("altura");
let resultado = document.getElementById("resultado"); 
let valorIMC = document.getElementById("valorIMC"); 
const imagen = document.getElementById("imagen");
const ModoOscuroBtn = document.getElementById("modoOscuro")

function ModoOscuro(){
    document.body.classList.toggle("oscuro")
}
ModoOscuroBtn.addEventListener("click", ModoOscuro)

function calcularIMC() {
    let A = parseFloat(peso.value);
    let B = parseFloat(altura.value);
    let imc = A / (B * B);
    document.getElementById("valorIMC")
    
    if (imc >= 22 && imc <= 24.9) {
        document.getElementById("valorIMC").style.color = "green";
    } 
    else {
        document.getElementById("valorIMC").style.color = "red"; 
    }
    
    if (isNaN(peso.value) || isNaN(altura.value) || peso.value <= 0 || altura.value <= 0) {
        resultado.innerText = "Por favor, ingrese todos los campos correctamente 😊";
        imagen.src = "scripts/pesa.png"
        return;
    }
    else if (imc <= 16) {
        imagen.src = "scripts/Desnutricion severa2.jpg"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Desnutrición severa";
    }
    else if (imc <= 18.4) {
        imagen.src = "scripts/Desnutricion moderada.png"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Desnutricion moderada";
    }
    else if (imc <= 22) {
        imagen.src = "scripts/Bajo peso.png"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Bajo peso";
    }
    else if (imc <= 24.9) {
        imagen.src = "scripts/Peso normal.png"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Peso normal";
    }
    else if (imc <= 29.9) {
        imagen.src = "scripts/Sobrepeso.png"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Sobrepeso";
    }
    else if (imc <= 34.9) {
        imagen.src = "scripts/Obesidad tipo 1.png"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Obesidad tipo 1";
    }
    else if (imc <= 39.9) {
        imagen.src = "scripts/Obesidad tipo 2.png"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Obesidad tipo 2";
    }
    else {
        imagen.src = "scripts/OsoGordito.jpg"
        valorIMC.innerText = imc.toFixed(1)
        resultado.innerText = "Obesidad tipo 3";
    }
    
}



    