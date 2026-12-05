// Menu mobile desativado: navegação responsiva disponível diretamente no cabeçalho.

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu-list");

if (toggle && menu) {
    toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = menu.classList.toggle("active");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
        if (!menu.classList.contains("active")) return;

        if (!menu.contains(event.target) && !toggle.contains(event.target)) {
            menu.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");
        }
    });

    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");
        });
    });
}
