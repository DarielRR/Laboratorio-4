document.getElementById("Formulario").addEventListener("submit", function(event){event.preventDefault();

const nombre=document.getElementById("nombre").value;
const ID=document.getElementById("ID").value;
const Correo=document.getElementById("Correo").value;

console.log("=== Formulario ===");
console.log("Nombre:",nombre);
console.log("ID:",ID);
console.log("Correo:",Correo);

});