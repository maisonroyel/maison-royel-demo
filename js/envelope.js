/* ---------------------
apertura del sobre
----------------------*/

/* elementos del html */
const sobre = document.querySelector('.sobre'); /* js busca en el html <section class="sobre" y guarda ese elemento en la variable sobre> */
const sello = document.querySelector('.sobre__sello'); /* js busca en el html y lo guarda en la variable */
const contenido = document.querySelector('.invitacion__contenido');

/* estado del sobre */
let sobreAbierto = false;

/* evento para abrir el sobre */
sello.addEventListener('click', () => { /* cuando alguien haga clic en el sello, ejecuta este código */
    
    /* evitar que se abra mas de una vez */
    if (sobreAbierto) {
        return;
    }
    /* marcamos el sobre como abierto */
    sobreAbierto = true;
    
    /* iniciar animacion de apertura */
    sobre.classList.add('sobre--abierto'); /* js agrega esta clase */
    
    /* esperar a que la etiqueta salga */
    setTimeout(() => {
        /* mostrar la invitacion */
        contenido.classList.add('invitacion--visible');
    }, 2500); /* tiempo de transicion */
    
    
});