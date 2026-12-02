const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const nombre = document.getElementById("nombre").value;
    const calificacion1 = Number(document.getElementById('calificacion1').value);
    const calificacion2 = Number(document.getElementById('calificacion2').value);
    const calificacion3 = Number(document.getElementById('calificacion3').value);

    const promedio = (calificacion1 + calificacion2 + calificacion3) / 3;

    let resultado = "Aprobado"; // Valor por defecto si no es mayor o igual a 95

    if (promedio >= 95) {
        resultado = "Excelente";    
    } else if (promedio < 90) {
        resultado = "muy bien"; 
    }else if (promedio < 80) {
        resultado = "bien"; 
    }else if (promedio < 70) {
        resultado = "suficiente"; 
    }
    else{
        resultado= "Reprobado"
    }
    
     alert("estudiante: " + nombre +
        "\npromedio:" + promedio.toFixed(2) +
        "\nresultado: " + resultado
    )

});
