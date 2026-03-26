document.getElementById("userName").addEventListener("submit", function(event){
    event.preventDefault(); // prevenir la recarga

    const name = document.getElementById("name").value; //almacenar el nombre ingresado

    if (!name) {//validar que no esté vacío
        alert("Por favor, complete todos los campos"); //alerta por si está vacío
        return;
    } else {
        alert("Un saludo " +name) //saludo
    }
});