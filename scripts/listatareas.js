const lista = document.getElementById("lista")
const texto = document.getElementById("texto")
const boton = document.getElementById("boton")
const tareas = document.getElementById("copletadas")
const numtareas = document.getElementById("numtareas")
const ModoOscuroBtn = document.getElementById("modoOscuro")

function ModoOscuro(){
    document.body.classList.toggle("oscuro")
}
ModoOscuroBtn.addEventListener("click", ModoOscuro)

let completado = 0
let numeroTareas = 0

function Actualizarcompletado() {
    tareas.innerText = "Tareas Completadas: " + completado
}
function Actulizartareas(){
    numtareas.innerText = "Número De Tareas: " + numeroTareas
}

function ejecutar() {
    if (texto.value.trim() === "") {
        alert("Error: no se puede agregar a la lista un valor vacío");
        return;
    } 
    else {
        const contenedor = document.createElement("div")
        contenedor.className= "elemento"
        numeroTareas = numeroTareas + 1
        contenedor.classList.add("tarea")
        console.log("numero de tareas: "+numeroTareas)
        lista.appendChild(contenedor)

        const casilla = document.createElement("input")
        casilla.type = "checkbox"
        contenedor.appendChild(casilla)

        casilla.addEventListener("click",function (){
            if (casilla.checked == true ){
                completado = completado + 1
                contenedor.classList.add("completada")

            } else{
                completado = completado - 1
                contenedor.classList.remove("completada")
            }
            Actualizarcompletado()
            console.log("tareas completadas: "+ completado)
        })
        Actulizartareas()

        const newparrafo = document.createElement("p"); 
        newparrafo.textContent= texto.value
        contenedor.appendChild(newparrafo)

        const btneliminar = document.createElement("button")
        btneliminar.textContent="🗑️"
        btneliminar.classList.add("eliminar")
        contenedor.appendChild(btneliminar)

        function eliminar(){
            if (casilla.checked == true){
                completado = completado - 1
            }
            contenedor.remove()
            numeroTareas = numeroTareas - 1
            Actualizarcompletado()
            Actulizartareas()
            console.log("tareas completadas: "+completado)
            console.log("numero de tareas: "+numeroTareas)

        }
        btneliminar.addEventListener("click",eliminar)
 
    }
    
    texto.value = ""
    Actulizartareas()
}


