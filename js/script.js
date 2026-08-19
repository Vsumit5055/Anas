/* =========================================================
   SMART COMPUTER & NETWORK
   GLOBAL APPLICATION FOUNDATION
========================================================= */

"use strict";


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeCurrentYear();

    initializeNavbarScroll();

    initializeCounters();

    initializeWhyChooseReveal();

});


/* =========================================================
   CURRENT YEAR
========================================================= */

function initializeCurrentYear() {

    const yearElement =
        document.getElementById("current-year");

    if (!yearElement) {
        return;
    }

    yearElement.textContent =
        new Date().getFullYear();
}


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

function initializeNavbarScroll() {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) {
        return;
    }

    const handleScroll = () => {

        if (window.scrollY > 10) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    };

    handleScroll();

    window.addEventListener(
        "scroll",
        handleScroll,
        {
            passive: true
        }
    );
}


/* =========================================================
   CART / WISHLIST COUNTERS
========================================================= */

function initializeCounters() {

    updateCounter(
        "cart-count",
        getStoredCount("cartCount")
    );

    updateCounter(
        "wishlist-count",
        getStoredCount("wishlistCount")
    );
}


/* =========================================================
   GET STORED COUNT
========================================================= */

function getStoredCount(key) {

    try {

        const value =
            localStorage.getItem(key);

        const parsedValue =
            Number.parseInt(value, 10);

        if (
            Number.isNaN(parsedValue) ||
            parsedValue < 0
        ) {

            return 0;
        }

        return parsedValue;

    } catch (error) {

        return 0;
    }
}


/* =========================================================
   UPDATE COUNTER
========================================================= */

function updateCounter(elementId, value) {

    const element =
        document.getElementById(elementId);

    if (!element) {
        return;
    }

    const safeValue =
        Math.max(
            0,
            Number(value) || 0
        );

    element.textContent =
        safeValue > 99
            ? "99+"
            : String(safeValue);

    element.setAttribute(
        "aria-label",
        `${safeValue} items`
    );
}


/* =========================================================
   PUBLIC COUNTER API
   Future cart/wishlist systems can use these functions.
========================================================= */

window.SmartComputerNetwork = {

    setCartCount(count) {

        const safeCount =
            Math.max(
                0,
                Number(count) || 0
            );

        try {

            localStorage.setItem(
                "cartCount",
                String(safeCount)
            );

        } catch (error) {

            // LocalStorage may be unavailable.
        }

        updateCounter(
            "cart-count",
            safeCount
        );
    },


    setWishlistCount(count) {

        const safeCount =
            Math.max(
                0,
                Number(count) || 0
            );

        try {

            localStorage.setItem(
                "wishlistCount",
                String(safeCount)
            );

        } catch (error) {

            // LocalStorage may be unavailable.
        }

        updateCounter(
            "wishlist-count",
            safeCount
        );
    }

};


/* =========================================================
   WHY CHOOSE US
   SCROLL REVEAL
========================================================= */

function initializeWhyChooseReveal() {

    const benefitCards =
        document.querySelectorAll(
            ".benefit-card"
        );

    if (!benefitCards.length) {
        return;
    }


    /* -----------------------------------------------------
       Fallback
       If IntersectionObserver is not supported,
       show all cards normally.
    ----------------------------------------------------- */

    if (!("IntersectionObserver" in window)) {

        benefitCards.forEach((card) => {

            card.classList.add(
                "benefit-visible"
            );

        });

        return;
    }


    /* -----------------------------------------------------
       Intersection Observer
    ----------------------------------------------------- */

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add(
                        "benefit-visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.15,

                rootMargin:
                    "0px 0px -40px 0px"
            }
        );


    /* -----------------------------------------------------
       Observe Cards
    ----------------------------------------------------- */

    benefitCards.forEach((card) => {

        revealObserver.observe(card);

    });

}


/* =========================================================
   END OF GLOBAL APPLICATION FOUNDATION
========================================================= */
/* =========================================================
   TOP BRANDS — SLIDER & INTERACTION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeTopBrands();

});


function initializeTopBrands() {

    const track =
        document.getElementById("brandsTrack");

    const previousButton =
        document.getElementById("brandsPrev");

    const nextButton =
        document.getElementById("brandsNext");

    const indicators =
        document.getElementById("brandsIndicators");


    if (
        !track ||
        !previousButton ||
        !nextButton ||
        !indicators
    ) {
        return;
    }


    const cards =
        Array.from(
            track.querySelectorAll(".brand-card")
        );


    if (!cards.length) {
        return;
    }


    /* =====================================================
       CREATE INDICATORS
    ===================================================== */

    const getVisibleCards = () => {

        if (window.innerWidth <= 400) {
            return 1;
        }

        if (window.innerWidth <= 650) {
            return 1;
        }

        if (window.innerWidth <= 900) {
            return 3;
        }

        return 5;
    };


    const createIndicators = () => {

        indicators.innerHTML = "";

        const visibleCards =
            getVisibleCards();

        const totalPages =
            Math.max(
                1,
                Math.ceil(
                    cards.length / visibleCards
                )
            );


        for (
            let index = 0;
            index < totalPages;
            index++
        ) {

            const indicator =
                document.createElement("button");

            indicator.type = "button";

            indicator.className =
                "brand-indicator";

            indicator.setAttribute(
                "aria-label",
                `Go to brand page ${index + 1}`
            );


            indicator.addEventListener(
                "click",
                () => {

                    const cardIndex =
                        index * visibleCards;

                    scrollToCard(cardIndex);

                }
            );


            indicators.appendChild(indicator);

        }


        updateActiveIndicator();
    };


    /* =====================================================
       SCROLL TO CARD
    ===================================================== */

    const scrollToCard = (index) => {

        const targetCard =
            cards[index];

        if (!targetCard) {
            return;
        }


        track.scrollTo({

            left:
                targetCard.offsetLeft -
                track.offsetLeft -
                4,

            behavior: "smooth"

        });


        setTimeout(
            updateActiveIndicator,
            250
        );

    };


    /* =====================================================
       PREVIOUS
    ===================================================== */

    previousButton.addEventListener(
        "click",
        () => {

            const currentScroll =
                track.scrollLeft;

            const cardWidth =
                cards[0].offsetWidth + 20;


            track.scrollBy({

                left: -cardWidth * getVisibleCards(),

                behavior: "smooth"

            });


            setTimeout(
                updateActiveIndicator,
                300
            );

        }
    );


    /* =====================================================
       NEXT
    ===================================================== */

    nextButton.addEventListener(
        "click",
        () => {

            const cardWidth =
                cards[0].offsetWidth + 20;


            track.scrollBy({

                left:
                    cardWidth * getVisibleCards(),

                behavior: "smooth"

            });


            setTimeout(
                updateActiveIndicator,
                300
            );

        }
    );


    /* =====================================================
       ACTIVE INDICATOR
    ===================================================== */

    function updateActiveIndicator() {

        const indicatorButtons =
            Array.from(
                indicators.querySelectorAll(
                    ".brand-indicator"
                )
            );


        if (!indicatorButtons.length) {
            return;
        }


        const maxScroll =
            track.scrollWidth -
            track.clientWidth;


        if (maxScroll <= 0) {

            indicatorButtons.forEach(
                (button, index) => {

                    button.classList.toggle(
                        "active",
                        index === 0
                    );

                }
            );

            return;
        }


        const percentage =
            track.scrollLeft /
            maxScroll;


        const activeIndex =
            Math.min(
                indicatorButtons.length - 1,
                Math.round(
                    percentage *
                    (indicatorButtons.length - 1)
                )
            );


        indicatorButtons.forEach(
            (button, index) => {

                button.classList.toggle(
                    "active",
                    index === activeIndex
                );

            }
        );

    }


    /* =====================================================
       CARD CLICK
    ===================================================== */

    cards.forEach(
        (card) => {

            card.addEventListener(
                "click",
                () => {

                    const brand =
                        card.dataset.brand;

                    if (!brand) {
                        return;
                    }


                    /*
                     * Connect this later with the Shop page.
                     * For now the interaction gives visual
                     * feedback without changing existing
                     * sections.
                     */

                    cards.forEach(
                        (item) => {

                            item.classList.remove(
                                "brand-selected"
                            );

                        }
                    );


                    card.classList.add(
                        "brand-selected"
                    );

                }
            );


            card.addEventListener(
                "keydown",
                (event) => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        card.click();

                    }

                }
            );

        }
    );


    /* =====================================================
       DRAG / SWIPE SUPPORT
    ===================================================== */

    let isDragging = false;

    let startX = 0;

    let startScrollLeft = 0;


    track.addEventListener(
        "pointerdown",
        (event) => {

            isDragging = true;

            startX = event.clientX;

            startScrollLeft =
                track.scrollLeft;

            track.setPointerCapture(
                event.pointerId
            );

        }
    );


    track.addEventListener(
        "pointermove",
        (event) => {

            if (!isDragging) {
                return;
            }


            const distance =
                event.clientX - startX;


            track.scrollLeft =
                startScrollLeft - distance;

        }
    );


    track.addEventListener(
        "pointerup",
        (event) => {

            isDragging = false;

            track.releasePointerCapture(
                event.pointerId
            );

            updateActiveIndicator();

        }
    );


    track.addEventListener(
        "pointercancel",
        () => {

            isDragging = false;

        }
    );


    /* =====================================================
       RESPONSIVE REBUILD
    ===================================================== */

    let resizeTimer;


    window.addEventListener(
        "resize",
        () => {

            clearTimeout(resizeTimer);


            resizeTimer =
                setTimeout(
                    () => {

                        createIndicators();

                    },
                    200
                );

        }
    );


    /* =====================================================
       SCROLL LISTENER
    ===================================================== */

    track.addEventListener(
        "scroll",
        () => {

            window.requestAnimationFrame(
                updateActiveIndicator
            );

        }
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    createIndicators();

}

/* =========================================================
   SMART COMPUTER & NETWORK
   CUSTOMER TESTIMONIALS SLIDER
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeTestimonialsSlider();

});


/* =========================================================
   TESTIMONIAL SLIDER
========================================================= */

function initializeTestimonialsSlider() {

    const slider = document.querySelector(".testimonials-slider");

    if (!slider) {
        return;
    }


    const track = slider.querySelector(".testimonials-track");
    const slides = Array.from(
        slider.querySelectorAll(".testimonial-card")
    );

    const previousButton = slider.querySelector(
        ".testimonial-prev"
    );

    const nextButton = slider.querySelector(
        ".testimonial-next"
    );

    const dotsContainer = document.querySelector(
        ".testimonial-dots"
    );


    if (
        !track ||
        !slides.length ||
        !previousButton ||
        !nextButton ||
        !dotsContainer
    ) {
        return;
    }


    let currentIndex = 0;
    let autoPlayTimer = null;

    const AUTO_PLAY_DELAY = 5000;


    /* =====================================================
       CREATE DOTS
    ===================================================== */

    slides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.type = "button";

        dot.className = "testimonial-dot";

        dot.setAttribute(
            "aria-label",
            `Go to testimonial ${index + 1}`
        );

        dot.setAttribute(
            "role",
            "tab"
        );

        dot.addEventListener("click", () => {

            goToSlide(index);

            restartAutoPlay();

        });

        dotsContainer.appendChild(dot);

    });


    const dots = Array.from(
        dotsContainer.querySelectorAll(".testimonial-dot")
    );


    /* =====================================================
       UPDATE SLIDER
    ===================================================== */

    function updateSlider() {

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;


        slides.forEach((slide, index) => {

            slide.setAttribute(
                "aria-hidden",
                index !== currentIndex
            );

        });


        dots.forEach((dot, index) => {

            const isActive =
                index === currentIndex;

            dot.classList.toggle(
                "active",
                isActive
            );

            dot.setAttribute(
                "aria-selected",
                isActive
            );

        });

    }


    /* =====================================================
       GO TO SLIDE
    ===================================================== */

    function goToSlide(index) {

        if (index < 0) {

            currentIndex =
                slides.length - 1;

        } else if (index >= slides.length) {

            currentIndex = 0;

        } else {

            currentIndex = index;

        }

        updateSlider();

    }


    /* =====================================================
       NEXT SLIDE
    ===================================================== */

    function nextSlide() {

        goToSlide(
            currentIndex + 1
        );

    }


    /* =====================================================
       PREVIOUS SLIDE
    ===================================================== */

    function previousSlide() {

        goToSlide(
            currentIndex - 1
        );

    }


    /* =====================================================
       BUTTON EVENTS
    ===================================================== */

    nextButton.addEventListener(
        "click",
        () => {

            nextSlide();

            restartAutoPlay();

        }
    );


    previousButton.addEventListener(
        "click",
        () => {

            previousSlide();

            restartAutoPlay();

        }
    );


    /* =====================================================
       AUTO PLAY
    ===================================================== */

    function startAutoPlay() {

        stopAutoPlay();

        autoPlayTimer = setInterval(
            nextSlide,
            AUTO_PLAY_DELAY
        );

    }


    function stopAutoPlay() {

        if (autoPlayTimer !== null) {

            clearInterval(
                autoPlayTimer
            );

            autoPlayTimer = null;

        }

    }


    function restartAutoPlay() {

        stopAutoPlay();

        startAutoPlay();

    }


    /* =====================================================
       PAUSE ON MOUSE INTERACTION
    ===================================================== */

    slider.addEventListener(
        "mouseenter",
        stopAutoPlay
    );


    slider.addEventListener(
        "mouseleave",
        startAutoPlay
    );


    /* =====================================================
       TOUCH INTERACTION
    ===================================================== */

    let touchStartX = 0;
    let touchEndX = 0;


    slider.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.changedTouches[0].screenX;

            stopAutoPlay();

        },
        {
            passive: true
        }
    );


    slider.addEventListener(
        "touchend",
        (event) => {

            touchEndX =
                event.changedTouches[0].screenX;

            handleSwipe();

            startAutoPlay();

        },
        {
            passive: true
        }
    );


    function handleSwipe() {

        const swipeDistance =
            touchEndX - touchStartX;


        if (Math.abs(swipeDistance) < 50) {
            return;
        }


        if (swipeDistance < 0) {

            nextSlide();

        } else {

            previousSlide();

        }

    }


    /* =====================================================
       KEYBOARD NAVIGATION
    ===================================================== */

    slider.addEventListener(
        "keydown",
        (event) => {

            if (event.key === "ArrowRight") {

                nextSlide();

                restartAutoPlay();

            }


            if (event.key === "ArrowLeft") {

                previousSlide();

                restartAutoPlay();

            }

        }
    );


    /* =====================================================
       PAGE VISIBILITY
    ===================================================== */

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                stopAutoPlay();

            } else {

                startAutoPlay();

            }

        }
    );


    /* =====================================================
       INITIAL STATE
    ===================================================== */

    updateSlider();

    startAutoPlay();

}
/* =========================================================
   SMART COMPUTER & NETWORK
   FOOTER INTERACTIONS
========================================================= */

"use strict";


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeFooterYear();

    initializeNewsletter();

    initializeFooterAccordion();

    initializeBackToTop();

});


/* =========================================================
   CURRENT YEAR
========================================================= */

function initializeFooterYear() {

    const yearElement = document.getElementById("currentYear");

    if (!yearElement) {
        return;
    }

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================================
   NEWSLETTER
========================================================= */

function initializeNewsletter() {

    const form = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("newsletterEmail");
    const message = document.getElementById("newsletterMessage");

    if (!form || !emailInput || !message) {
        return;
    }


    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const email = emailInput.value.trim();

        message.className = "newsletter-message";


        if (!email) {

            showNewsletterMessage(
                "Please enter your email address.",
                "error"
            );

            emailInput.focus();

            return;
        }


        if (!isValidEmail(email)) {

            showNewsletterMessage(
                "Please enter a valid email address.",
                "error"
            );

            emailInput.focus();

            return;
        }


        /*
         * Frontend demo subscription.
         * Connect this handler to your backend/newsletter API later.
         */

        showNewsletterMessage(
            "Thanks for subscribing! You're now on the list.",
            "success"
        );

        form.reset();

    });


    function showNewsletterMessage(text, type) {

        message.textContent = text;
        message.className = `newsletter-message ${type}`;

    }


    function isValidEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    }

}


/* =========================================================
   MOBILE FOOTER ACCORDION
========================================================= */

function initializeFooterAccordion() {

    const accordionTriggers =
        document.querySelectorAll(".accordion-trigger");

    if (!accordionTriggers.length) {
        return;
    }


    accordionTriggers.forEach((trigger) => {

        trigger.addEventListener("click", () => {

            if (window.innerWidth > 600) {
                return;
            }

            const contentId =
                trigger.getAttribute("aria-controls");

            const content =
                document.getElementById(contentId);

            if (!content) {
                return;
            }


            const isActive =
                trigger.classList.contains("active");


            /*
             * Close all other accordion items.
             */

            accordionTriggers.forEach((otherTrigger) => {

                const otherId =
                    otherTrigger.getAttribute("aria-controls");

                const otherContent =
                    document.getElementById(otherId);

                otherTrigger.classList.remove("active");

                otherTrigger.setAttribute(
                    "aria-expanded",
                    "false"
                );

                if (otherContent) {
                    otherContent.classList.remove("active");
                }

            });


            /*
             * Open clicked accordion if it was closed.
             */

            if (!isActive) {

                trigger.classList.add("active");

                trigger.setAttribute(
                    "aria-expanded",
                    "true"
                );

                content.classList.add("active");

            }

        });

    });


    /*
     * Reset accordion when switching back to desktop.
     */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 600) {

            accordionTriggers.forEach((trigger) => {

                const contentId =
                    trigger.getAttribute("aria-controls");

                const content =
                    document.getElementById(contentId);

                trigger.classList.remove("active");

                trigger.setAttribute(
                    "aria-expanded",
                    "false"
                );

                if (content) {
                    content.classList.remove("active");
                }

            });

        }

    });

}


/* =========================================================
   BACK TO TOP
========================================================= */

function initializeBackToTop() {

    const button = document.getElementById("backToTop");

    if (!button) {
        return;
    }


    const toggleButton = () => {

        if (window.scrollY > 500) {

            button.classList.add("show");

        } else {

            button.classList.remove("show");

        }

    };


    window.addEventListener(
        "scroll",
        toggleButton,
        { passive: true }
    );


    toggleButton();


    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
