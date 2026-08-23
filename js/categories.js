/* =========================================================
   SMART COMPUTER & NETWORK
   CATEGORIES SECTION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const categoryCards = document.querySelectorAll(".category-card");

    if (!categoryCards.length) {
        return;
    }

    categoryCards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        card.style.transition =
            `opacity 0.5s ease ${index * 0.04}s,
             transform 0.5s ease ${index * 0.04}s,
             box-shadow 0.3s ease,
             border-color 0.3s ease`;

    });

    const revealCategories = () => {

        const section = document.querySelector(".categories-section");

        if (!section) {
            return;
        }

        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight * 0.88) {

            categoryCards.forEach((card) => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            });

            window.removeEventListener(
                "scroll",
                revealCategories
            );
        }
    };

    window.addEventListener(
        "scroll",
        revealCategories,
        { passive: true }
    );

    revealCategories();

});