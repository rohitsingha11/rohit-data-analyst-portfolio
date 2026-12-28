// Mobile navigation: open and close the menu.
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Reveal sections gently when they enter the screen.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("visible"));
}

// A subtle mouse-controlled 3D tilt on the dashboard card.
const scene = document.querySelector("#visualScene");
const dataCard = document.querySelector("#dataCard");

if (scene && dataCard && window.matchMedia("(pointer: fine)").matches) {
    scene.addEventListener("mousemove", (event) => {
        const bounds = scene.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        dataCard.style.transform =
            `rotateY(${-13 + x * 18}deg) rotateX(${7 - y * 14}deg) translateZ(12px)`;
    });

    scene.addEventListener("mouseleave", () => {
        dataCard.style.transform = "rotateY(-13deg) rotateX(7deg)";
    });
}

// Keep the copyright year current.
document.querySelector("#year").textContent = new Date().getFullYear();
