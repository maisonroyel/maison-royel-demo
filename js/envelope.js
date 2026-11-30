const sobre = document.querySelector('.sobre'); /* js busca en el html <section class="sobre" y guarda ese elemento en la variable sobre> */
const sello = document.querySelector('.sobre__sello'); /* js busca en el html y lo guarda en la variable */
/* const contenido = document.querySelector('.invitacion__contenido'); */

sello.addEventListener('click', () => { /* cuando alguien haga clic en el sello, ejecuta este código */
    sobre.classList.add('sobre--abierto'); /* js agrega esta clase */
    /* contenido.classList.add('invitacion--visible') */
});