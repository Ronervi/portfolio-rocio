
// =====================================
// 1. MENSAJE EN CONSOLA
// =====================================

console.log("Portfolio de Rocío Nervi cargado correctamente.");


// =====================================
// 2. ANIMACIONES DE APARICIÓN
// =====================================

const elementos = document.querySelectorAll(
    '.section, .skill-card, .project-card'
);

const observer = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add('visible');

            observer.unobserve(entrada.target);

        }

    });

}, {
    threshold: 0.12
});

elementos.forEach((elemento) => {

    elemento.classList.add('reveal');

    observer.observe(elemento);

});
