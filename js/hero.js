/* =========================================================
   SMART COMPUTER & NETWORK
   HERO INTERACTIONS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero");
    const visual = document.querySelector(".hero-visual");

    if (!hero || !visual) {
        return;
    }

    /*
     * Subtle mouse parallax
     * Desktop only
     */
    const enableParallax = window.matchMedia(
        "(min-width: 901px) and (prefers-reduced-motion: no-preference)"
    );

    if (enableParallax.matches) {

        hero.addEventListener("mousemove", (event) => {

            const rect = hero.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) /
                rect.width -
                0.5;

            const y =
                (event.clientY - rect.top) /
                rect.height -
                0.5;

            visual.style.transform =
                `translate(${x * 8}px, ${y * 8}px)`;

        });

        hero.addEventListener("mouseleave", () => {
            visual.style.transform = "translate(0, 0)";
        });
    }

    /*
     * Smooth CTA scrolling
     */
    const heroLinks = hero.querySelectorAll(
        'a[href^="#"]'
    );

    heroLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});