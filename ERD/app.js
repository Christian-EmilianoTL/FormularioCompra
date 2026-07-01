const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tablaRegistros");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    limpiarErrores();

    let valido = true;

    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");
    const prenda = document.getElementById("prenda");
    const comentarios = document.getElementById("comentarios");
    const terminos = document.getElementById("terminos");

    const genero = document.querySelector('input[name="genero"]:checked');

    if(nombre.value.trim() === ""){
        mostrarError(nombre,"Ingrese su nombre");
        valido = false;
    }

    const expresionCorreo =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(correo.value.trim() === ""){
        mostrarError(correo,"Ingrese un correo");
        valido = false;
    }
    else if(!expresionCorreo.test(correo.value)){
        mostrarError(correo,"Correo inválido");
        valido = false;
    }

    if(prenda.value === ""){
        mostrarError(prenda,"Seleccione una prenda");
        valido = false;
    }

    if(!genero){
        document.querySelectorAll(".error")[3].textContent =
        "Seleccione un género";
        valido = false;
    }

    if(comentarios.value.trim() === ""){
        mostrarError(comentarios,"Ingrese un comentario");
        valido = false;
    }

    if(!terminos.checked){
        document.getElementById("error-terminos").textContent =
        "Debe aceptar los términos";
        valido = false;
    }

    if(valido){

        let fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${nombre.value}</td>
            <td>${correo.value}</td>
            <td>${prenda.value}</td>
            <td>${genero.value}</td>
        `;

        tabla.appendChild(fila);

        formulario.reset();

        alert("Registro agregado correctamente");
    }

});

function mostrarError(elemento,mensaje){

    elemento.classList.add("input-error");

    elemento.parentElement.querySelector(".error").textContent =
    mensaje;
}

function limpiarErrores(){

    document.querySelectorAll(".error").forEach(error=>{
        error.textContent = "";
    });

    document.querySelectorAll("input, select, textarea")
    .forEach(campo=>{
        campo.classList.remove("input-error");
    });

}