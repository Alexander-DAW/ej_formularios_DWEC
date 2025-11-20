

const crearCuenta = document.getElementById("crear")
const nombre = document.getElementById("nombre")
const correo = document.getElementById("correo")
const contraseña = document.getElementById("contraseña")
const operacion = document.getElementById("operacion")
const condiciones = document.getElementById("condiciones")

inputs = [nombre, correo, contraseña, operacion, condiciones]

function validarVacio() {
    let contadorVacio = 0
    let errorVacio = document.getElementById("errorVacio")
    for (input of inputs) {
        if (input.value.trim() === "") {
            contadorVacio+= 1
            input.style.border = "2px solid red"
        }
    }

    if (contadorVacio>0) {
        errorVacio.textContent = "Debe rellenar todas las casillas obligatorias" 
    }
    else {  
        revertirCambiosVisuales(input, errorVacio)
    }

}


function validarContraseña() {
    const errorNumCarecteres = document.getElementById("errorNumCaracteres")
    const errorNoDigitos = document.getElementById("errorNoDigitos")
    if (contraseña.value.trim().length < 8) {
        cambiosVisuales(contraseña, errorNumCarecteres, ("Contraseña por debajo de 8 caracteres. "))
    }
    else {    
        revertirCambiosVisuales(contraseña, errorNumCarecteres)   
    }

    if (!contraseña.value.match(/\d/g)) {
        cambiosVisuales(contraseña, errorNoDigitos, ("Debe incluir almenos 1 digito"))
    }
    else {
        revertirCambiosVisuales(contraseña, errorNoDigitos)   
    }

}


function cambiosVisuales(casilla, error, mensaje) {
    casilla.style.border = "2px solid red"
    error.textContent = mensaje 
}

function revertirCambiosVisuales(casilla, error) {
    casilla.style.border = "";
    error.textContent = "" 
}

function validarFormulario() {
    
}
crearCuenta.addEventListener("click", function() {
    validarVacio()
    validarContraseña()
})




