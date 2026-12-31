/* -----------------------------
cuenta regresiva
------------------------------*/

/* fecha y hora del evento */
const fechaEvento = new Date('2027-09-29T14:00:00');

/* elementos del contador */
const dias = document.querySelector('#dias');
const horas = document.querySelector('#horas');
const minutos = document.querySelector('#minutos');
const segundos = document.querySelector('#segundos');
const mensajeCuenta = document.querySelector('.cuenta-regresiva__mensaje');

/* funcion agregar cero a numeros menores de 10*/
function agregarCero(numero) {
    return numero.toString().padStart(2, '0');
}

/* actualizar cuenta regresiva */
function actualizarCuentaRegresiva() {
    const ahora = new Date ();
    const diferencia = fechaEvento - ahora;

    /* el evento ya llego */
    if (diferencia <= 0) {
        dias.textContent = '00';
        horas.textContent = '00';
        minutos.textContent = '00';
        segundos.textContent = '00';

        mensajeCuenta.textContent = '¡Hoy es el gran día!';
        
        return;
    }

    const segundosTotales = Math.floor(diferencia / 1000);
    const diasRestantes = Math.floor(segundosTotales / 86400);
    const horasRestantes = Math.floor((segundosTotales % 86400)/3600);
    const minutosRestantes = Math.floor((segundosTotales % 3600) / 60);
    const segundosRestantes = segundosTotales % 60;

    dias.textContent = agregarCero(diasRestantes);
    horas.textContent = agregarCero(horasRestantes);
    minutos.textContent = agregarCero(minutosRestantes);
    segundos.textContent = agregarCero(segundosRestantes);
}

/* iniciar contador */
actualizarCuentaRegresiva();
setInterval(actualizarCuentaRegresiva, 1000);

/* -----------------------
reproductor de musica
------------------------*/

/* reproductor de musiica */
const musica = document.querySelector('#musica-invitacion');
const botonMusica = document.querySelector('#boton-musica');

botonMusica.addEventListener('click', async () => {
    if(musica.paused) {
        try {
            await musica.play();
            botonMusica.textContent = 'Pausar música';

        } catch (error) {
            console.error('No se pudo reproducir la música:', error);
        }

        } else {
        musica.pause();
        botonMusica.textContent = 'Reproducir música';
        } 
    });

    /*---------------------------------------
     agendar evento a google calendar 
     ---------------------------------------*/
    const botonCalendario = document.querySelector('#boton-calendario');

    botonCalendario.addEventListener('click', () => {
        const evento = {
            titulo: 'Nuestra boda | Valeria & Sebastian',
            inicio: '20270929T140000',
            final: '20270929T235900',
            zona: 'America/Mexico_City'
        };

        const url = new URL('https://calendar.google.com/calendar/render');

        url.search = new URLSearchParams({
            action: 'TEMPLATE',
            text: evento.titulo,
            dates: `${evento.inicio}/${evento.final}`,
        });

        window.open(url.toString(), '_blank');
    });

    /*-----------------------------------
     configuracion RSVP 
     ------------------------------------*/

    const configuracionRSVP = {
        modalidad: 'whatsapp',
        telefono: '524794551321'
    };

    /* formulario RSVP */
    const asistencia = document.querySelector('#asistencia');
    const campoAsistentes = document.querySelector('#campo-asistentes');
    const asistentes = document.querySelector('#asistentes');

    asistencia.addEventListener('change', () => {
        
        if (asistencia.value === 'si') {

            campoAsistentes.hidden = false;
            asistentes.required = true;

        } else {
            campoAsistentes.hidden = true;
            asistentes.required = false;
            asistentes.value = '';
        }
    });

    /* validacion del formulario RSVP */
    const formularioRSVP = document.querySelector('#formulario-rsvp');
    const nombreInvitado = document.querySelector('#nombre');
    const mensajeInvitado = document.querySelector('#mensaje');

    formularioRSVP.addEventListener('submit', (evento) => {

        evento.preventDefault();

        const nombre = nombreInvitado.value.trim();
        const respuesta = asistencia.value;
        const cantidad = asistentes.value;
        const mensaje = mensajeInvitado.value.trim();

        if (!nombre || !respuesta){
            alert('Por favor, completa los campos obligatorios.');
            return;
        }
        
        if (respuesta === 'si' && !cantidad) {
            alert('Por favor, selecciona el número de asistentes.');
            return;
        }

       const datosRSVP = {
        nombre: nombre,
        asistencia: respuesta,
        asistentes: respuesta === 'si' ? cantidad : '0',
        mensaje: mensaje
       };

       /* modalidad whatsapp */
       if (configuracionRSVP.modalidad === 'whatsapp') {
            
            const textoMensaje =`
        Confirmación de asistencia - Maison Royel

        Nombre: ${datosRSVP.nombre}
        
        Asistencia: ${datosRSVP.asistencia === 'si' ? 'Sí asistiré' : 'No podré asistir'}
        
        Número de asistentes: ${datosRSVP.asistentes}
        
        Mensaje: ${datosRSVP.mensaje || 'Sin mensaje'}
        `.trim();

        const enlaceWhatsApp = `https://wa.me/${configuracionRSVP.telefono}?text=${encodeURIComponent(textoMensaje)}`;

        window.open(enlaceWhatsApp, '_blank');
       }
    });

     /*-----------------------------------
     animaciones al desplazarse
     ------------------------------------*/

     /* elementos que tendran animacion */
     const elementosRevelar = document.querySelectorAll('.revelar');
     
     /* activar animaciones */
     if ('IntersectionObserver' in window) {
        document.documentElement.classList.add('js');
        const observador = new IntersectionObserver((entradas, observador) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('revelar--visible');

                    /* dejar de observar cuando ya aparecio */
                    observador.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.15
        });

        elementosRevelar.forEach ((elemento) => {
            observador.observe(elemento);
        });
     }