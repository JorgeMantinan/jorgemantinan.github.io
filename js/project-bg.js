/* Web Personal: la tarjeta cambia de fondo sola.
   - Vista de ordenador (más de 1024px): las 5 fotos de img/webpersonal.
   - Vista móvil (hasta 1024px): sólo las 4 de img/webpersonal/mobile.
   La clase .bg-N es la que pinta la foto (ver sass/main-content.scss) y la
   clase .wp-dim atenúa el fondo a negro mientras se cambia, para que no se
   vea el fondo de la página durante el fundido. */
document.addEventListener("DOMContentLoaded", function () {

    var tarjeta = document.querySelector(".project-personal");
    if (!tarjeta) {
        return;
    }

    var MOVIL = window.matchMedia("(max-width: 1024px)");
    var SIN_ANIMACION = window.matchMedia("(prefers-reduced-motion: reduce)");
    var CLASES = ["bg-0", "bg-1", "bg-2", "bg-3", "bg-4"];
    var indice = 0;
    var cambiando = false;

    /* En móvil sólo hay 4 fotos (no está la de la página suelta) */
    var total = function () {
        return MOVIL.matches ? 4 : 5;
    };

    var pintar = function () {
        tarjeta.classList.remove.apply(tarjeta.classList, CLASES);
        tarjeta.classList.add(CLASES[indice]);
    };

    var cambiar = function () {
        if (cambiando || SIN_ANIMACION.matches) {
            return;
        }
        cambiando = true;
        tarjeta.classList.add("wp-dim");            /* se apaga (0.4s) */
        setTimeout(function () {
            indice = (indice + 1) % total();
            pintar();
            tarjeta.classList.remove("wp-dim");     /* se enciende (0.4s) */
            setTimeout(function () { cambiando = false; }, 450);
        }, 450);
    };

    /* Si cambia el tamaño de pantalla y la foto queda fuera del rango, se
       vuelve a la primera sin animación */
    var ajustar = function () {
        if (indice >= total()) {
            indice = 0;
            pintar();
        }
    };
    if (MOVIL.addEventListener) {
        MOVIL.addEventListener("change", ajustar);
    } else if (MOVIL.addListener) {
        MOVIL.addListener(ajustar);                 /* Safari antiguo */
    }

    pintar();
    if (!SIN_ANIMACION.matches) {
        setInterval(cambiar, 5000);
    }

});
