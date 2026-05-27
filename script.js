// script.js

// Intersection Observer for scroll-based fade-in animations
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.05
});

// Create dynamic styles to support progressive enhancement (fallback when JS is disabled)
const style = document.createElement("style");
style.innerHTML = `
.card {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
                transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
                box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), 
                border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.card.show {
    opacity: 1;
    transform: translateY(0);
}
`;
document.head.appendChild(style);

cards.forEach((card) => {
    observer.observe(card);
});