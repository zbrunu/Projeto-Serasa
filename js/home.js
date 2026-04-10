
document.addEventListener('DOMContentLoaded', () => {
    // Selecionamos exatamente as classes que você usou no CSS
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    // Verificamos se os elementos existem na página antes de adicionar o evento
    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            // O toggle alterna a classe .active em ambos
            menuToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
        });
    }
});