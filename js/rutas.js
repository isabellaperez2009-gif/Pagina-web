// Gestor de rutas limpias para Aurelia Paris
(function() {
    const pathOriginal = window.location.pathname;

    // 1. Oculta "index.html", "/page/" y ".html" en la barra de direcciones
    let pathLimpio = pathOriginal
        .replace(/\/index\.html$/i, '/')
        .replace(/\/page\//i, '/')
        .replace(/\.html$/i, '');

    if (!pathLimpio) {
        pathLimpio = '/';
    }

    if (pathOriginal !== pathLimpio || window.location.hash) {
        window.history.replaceState(null, '', pathLimpio);
    }
})();