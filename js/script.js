       // La variable se inicia con const porque su valor no va a cambiar durante 
       // la ejecución del programa y se busca el elemnto en este documento con el id que le dimos al boton de antes

    const button = document.getElementById('colorButton');
        //se crea la variable colors con const porque no va  a cambiary hacemos un arreglo con los colores que vamos a usar
    const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
    //una variable pa guardar el indice del color actual
    let colorIndex = 0;
//se agrega el evento clic
    button.addEventListener('click', function() {
        // se cambia de al siguiente color
        colorIndex = (colorIndex + 1) % colors.length;
        //y se aplica el color al fondo del boton
        button.style.backgroundColor = colors[colorIndex];
    });