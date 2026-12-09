// Promesas (Promises) 
// Una promesa puede tener 3 estado:
// Pendiente: La operación aún no se ha completado.
// Cumplida: La operación se completó con éxtio
// Rechazada: La operación falló

// Crear una nueva promesa
let miPromesa = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let error = false; // Simula si hubo un error o no.
        if (!error) {
            resolve("¡La operación fue exitosa"); // La promesa se cumple        
        } else {
            reject("Hubo un error en la operación"); // La promesa se rechaza
        }
    }, 3000); // Sumula un retraso de 3 segundos antes de resolver o rechazar la promesa
});

// Use de la promesa con "then" y "catch"
miPromesa
    .then(function(mensaje) {
        console.log(mensaje);
    })
    .catch(function(error) {
        console.log(error);
    })
    