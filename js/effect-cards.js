// =============================================
// 🧩 cards effect
// =============================================
const cards = document.querySelectorAll(".card");

cards.forEach((card, i) => {
    card.style.setProperty("--delay", `${i * 90}ms`);
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px"
});

cards.forEach((card) => observer.observe(card));

const closeCardOverlay = () => {
    document.querySelectorAll(".card-image-overlay").forEach(overlay => {
        overlay.classList.remove("show");
        setTimeout(() => overlay.remove(), 350);
    });
    document.body.classList.remove("card-overlay-open");
};

cards.forEach((card) => {
    const image = card.querySelector(".img-card");
    if (!image) return;

    image.style.cursor = "zoom-in";

    image.addEventListener("click", (event) => {
        event.stopPropagation();
        closeCardOverlay();

        const backdrop = document.createElement("div");
        backdrop.className = "card-image-overlay";

        const zoomedImage = document.createElement("img");
        zoomedImage.src = image.currentSrc || image.src;
        zoomedImage.alt = image.alt;

        const closeButton = document.createElement("button");
        closeButton.className = "card-overlay-close";
        closeButton.type = "button";
        closeButton.setAttribute("aria-label", "Fechar imagem ampliada");
        closeButton.textContent = "×";

        backdrop.append(zoomedImage, closeButton);
        document.body.appendChild(backdrop);
        document.body.classList.add("card-overlay-open");

        requestAnimationFrame(() => backdrop.classList.add("show"));

        backdrop.addEventListener("click", (overlayEvent) => {
            if (overlayEvent.target === backdrop || overlayEvent.target === closeButton) {
                closeCardOverlay();
            }
        });
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCardOverlay();
});
