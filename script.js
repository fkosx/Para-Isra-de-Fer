function mostrarSeccion(idSiguiente) {
    // 1. Buscamos la pantalla que se está mostrando ahorita y le quitamos la clase 'activa'
    const pantallaActual = document.querySelector('.pantalla.activa');
    if (pantallaActual) {
        pantallaActual.classList.remove('activa');
    }

    // 2. Buscamos la pantalla a la que queremos ir y le ponemos la clase 'activa'
    const pantallaSiguiente = document.getElementById(idSiguiente);
    if (pantallaSiguiente) {
        pantallaSiguiente.classList.add('activa');
    }
}