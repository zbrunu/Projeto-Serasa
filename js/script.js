const toggle = document.querySelector(".mobile-menu-toggle");
const menu = document.querySelector(".mobile-nav");

toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    menu.classList.toggle("active");
});