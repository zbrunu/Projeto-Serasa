document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value.trim();

        if (email === "admin@admin.com" && senha === "admin") {
            localStorage.setItem("usuario", "admin");
            window.location.href = "../pages/admin.html";
        } else {
            localStorage.setItem("usuario", "comum");
            window.location.href = "../index.html";
        }
    });
});