/* 
Target Prevent Default

event.Target
event.currentTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarMensaje(event) {
    alert(event.target);
    // event.target: Es el elemento que disparó el evento, en este caso el botón
}
boton.addEventListener("click", mostrarMensaje);
// El mensaje de alerta mostrará el elemento que disparó el evento, en este caso el botón.
// El mensaje mostrarpa algo como: [objeet HTMLButtonElement]

let div = document.getElementById("divBtn2");
function readMessage(e) { // Recibe el evento como parámetro
    alert(e.currentTarget); // Utiliza el parametro del evento para acceder a currentTarget
    // event.currentTarget: Es el elemento al que se le asignó el evento, en este caso el div.
}
div.addEventListener("click", readMessage);
// El mensaje de alerta mostrará el elemento al que se le asignó el evento, en este caso el div
// El mensaje mostrará algo como: [object HTMLDivElement].

let enlace = document.getElementById("link");
function blockLink(evento) {
    event.preventDefault();
// Evita que se ejecute la accion predeterminada de enlace, que es redirgir a Google
    alert("El enlace ha sido bloqueado. No se redirigirá a Google.");
}
enlace.addEventListener("click", blockLink)
// Al dar click al enlace, se mostrará un mensaje de alerta indicando que el enlace ha sido bloqueado y no se redirigirá a Google.