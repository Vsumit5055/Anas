/* =========================================================
   SMART COMPUTER & NETWORK
   FLASH DEALS JAVASCRIPT
========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       COUNTDOWN
    ===================================================== */

    const daysElement = document.getElementById("dealDays");
    const hoursElement = document.getElementById("dealHours");
    const minutesElement = document.getElementById("dealMinutes");
    const secondsElement = document.getElementById("dealSeconds");
    const countdownElement = document.getElementById("dealCountdown");


    if (
        daysElement &&
        hoursElement &&
        minutesElement &&
        secondsElement &&
        countdownElement
    ) {

        /*
         * Deal ends 2 days from the first time
         * this script is loaded.
         *
         * localStorage makes the countdown persistent
         * after page refresh.
         */

        const storageKey = "smartComputerFlashDealEnd";

        let dealEndTime =
            localStorage.getItem(storageKey);


        if (!dealEndTime) {

            const newEndTime =
                Date.now() +
                (
                    2 * 24 * 60 * 60 * 1000
                );

            localStorage.setItem(
                storageKey,
                newEndTime
            );

            dealEndTime = newEndTime;

        }


        dealEndTime = Number(dealEndTime);


        function updateCountdown() {

            const currentTime = Date.now();

            let remainingTime =
                dealEndTime - currentTime;


            if (remainingTime <= 0) {

                daysElement.textContent = "00";
                hoursElement.textContent = "00";
                minutesElement.textContent = "00";
                secondsElement.textContent = "00";

                countdownElement.classList.add("expired");

                localStorage.removeItem(storageKey);

                return;

            }


            const totalSeconds =
                Math.floor(
                    remainingTime / 1000
                );


            const days =
                Math.floor(
                    totalSeconds / 86400
                );


            const hours =
                Math.floor(
                    (totalSeconds % 86400) / 3600
                );


            const minutes =
                Math.floor(
                    (totalSeconds % 3600) / 60
                );


            const seconds =
                totalSeconds % 60;


            daysElement.textContent =
                String(days).padStart(2, "0");

            hoursElement.textContent =
                String(hours).padStart(2, "0");

            minutesElement.textContent =
                String(minutes).padStart(2, "0");

            secondsElement.textContent =
                String(seconds).padStart(2, "0");

        }


        updateCountdown();

        setInterval(
            updateCountdown,
            1000
        );

    }


    /* =====================================================
       WISHLIST BUTTON
    ===================================================== */

    const wishlistButtons =
        document.querySelectorAll(
            ".deal-wishlist-btn"
        );


    wishlistButtons.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                button.classList.toggle(
                    "active"
                );


                if (
                    button.classList.contains(
                        "active"
                    )
                ) {

                    button.textContent = "♥";

                } else {

                    button.textContent = "♡";

                }

            }
        );

    });


    /* =====================================================
       ADD TO CART BUTTON
    ===================================================== */

    const cartButtons =
        document.querySelectorAll(
            ".deal-cart-btn"
        );


    cartButtons.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const productName =
                    button.dataset.productName ||
                    "Product";


                const originalText =
                    button.innerHTML;


                button.classList.add(
                    "added"
                );

                button.innerHTML =
                    "✓ Added to Cart";


                /*
                 * If a global cart function already exists
                 * in your project, use it automatically.
                 */

                if (
                    typeof window.addToCart ===
                    "function"
                ) {

                    window.addToCart(
                        productName
                    );

                }


                setTimeout(() => {

                    button.classList.remove(
                        "added"
                    );

                    button.innerHTML =
                        originalText;

                }, 1800);

            }
        );

    });


    /* =====================================================
       STOCK BAR ANIMATION
    ===================================================== */

    const stockBars =
        document.querySelectorAll(
            ".deal-stock-bar span"
        );


    stockBars.forEach((bar) => {

        const targetWidth =
            bar.style.width;


        bar.style.width = "0";


        requestAnimationFrame(() => {

            setTimeout(() => {

                bar.style.width =
                    targetWidth;

            }, 250);

        });

    });

});