const usuario = document.getElementById("usuario");
const rol = document.getElementById("rol");
const boton = document.getElementById("btnIngresar");
const mensaje = document.getElementById("mensaje");
const ModoOscuroBtn = document.getElementById("modoOscuro")

function ModoOscuro(){
    document.body.classList.toggle("oscuro")
}
ModoOscuroBtn.addEventListener("click", ModoOscuro)

function validarAcceso(){
    if(usuario.value.trim() === "" || rol.value.trim() === ""){
        mensaje.textContent = "Todos los campos son obligatorios.";
        mensaje.classList.add("error");
        return;
    }
    else if(usuario.value.length < 4){
        mensaje.textContent = "El nombre de usuario debe tener mínimo 4 caracteres.";
        mensaje.classList.add("error");
        return;
    }
    else if(rol.value === "admin"){
        mensaje.textContent = "Acceso total habilitado.";
        mensaje.classList.add("correcto");
        }
    else if(rol.value === "editor"){
        mensaje.textContent = "Acceso limitado a edición.";
        mensaje.classList.add("correcto");
       }
    else if(rol.value === "usuario"){
        mensaje.textContent = "Acceso solo lectura.";
        mensaje.classList.add("correcto");
    }
    else{
        mensaje.textContent = "Rol no válido.";
        mensaje.classList.add("error");
      }
}
boton.addEventListener("click", validarAcceso)
