const numeroA = document.getElementById("numeroA");
const numeroB = document.getElementById("numeroB");
const resultado = document.getElementById("resultado");
const lista = document.getElementById("lista")
const ModoOscuroBtn = document.getElementById("modoOscuro")

function ModoOscuro(){
    document.body.classList.toggle("oscuro")
}
ModoOscuroBtn.addEventListener("click", ModoOscuro)

function historial(resultado){
const contenedor = document.createElement("div")
    contenedor.className= "elemento"
    lista.appendChild(contenedor)


    const newparrafo = document.createElement("p"); 
    newparrafo.className="resultadohistorial"
    newparrafo.textContent= resultado
    contenedor.appendChild(newparrafo)


    const btneliminar = document.createElement("button")
    btneliminar.textContent="Eliminar"
    btneliminar.className="btn-eliminar"
    contenedor.appendChild(btneliminar)
    // primero crear, luego buscar elemento, donde se agrega el elemento

    function eliminar(){
        contenedor.remove()
    // elimina contenedor
    }
    btneliminar.addEventListener("click",eliminar)
    // que al dar click al boton eliminar dentro del contenedor llama la funcion

}

function calcularSuma() {
    let A = parseFloat(numeroA.value);
    // parseFloat convierte el valor de la casilla a un número decimal
    // value es el valor que se ha escrito en la casilla
    let B = parseFloat(numeroB.value);
    if (isNaN(A) || isNaN(B)) {
        resultado.innerText = "Por favor, ingrese todos los campos correctamente 😊";
        return;
    }
    else{
    let suma = A + B;
    historial(suma)
    resultado.innerText = "Resultado: " + suma;
    }
    numeroA.value =""
    numeroB.value =""
}
function calcularResta(){
    let A = parseFloat(numeroA.value);
    let B = parseFloat(numeroB.value);
    if (isNaN(A) || isNaN(B)) {
        resultado.innerText = "Por favor, ingrese todos los campos correctamente 😊";
        return;
    }
    else{
    let resta = A - B;
    historial(resta)
    resultado.innerText = "Resultado: "+ resta;
    }
    numeroA.value =""
    numeroB.value =""
}
function calcularDivision(){
    let A = parseFloat(numeroA.value);
    let B = parseFloat(numeroB.value);
    if (B === 0) {
        resultado.innerText = "Error: División por cero";
        return;
    }
    else if (isNaN(A) || isNaN(B)) {
        resultado.innerText = "Por favor, ingrese todos los campos correctamente 😊";
        return;
    }
    else{
    let division = A / B;
    historial(division)
    resultado.innerText = "Resultado: "+ division;
    }
    numeroA.value =""
    numeroB.value =""
}
function calcularMultiplicacion(){
    let A = parseFloat(numeroA.value);
    let B = parseFloat(numeroB.value);
    if (isNaN(A) || isNaN(B)) {
        resultado.innerText = "Por favor, ingrese todos los campos correctamente 😊";
        return;
    }
    else{
    let multiplicacion = A * B;
    historial(multiplicacion)
    resultado.innerText = "Resultado: "+ multiplicacion;
    }
    numeroA.value =""
    numeroB.value =""
}

