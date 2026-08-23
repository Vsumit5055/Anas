/* =========================================================
   SMART COMPUTER & NETWORK
   NEWSLETTER / EMAIL SUBSCRIPTION
========================================================= */

"use strict";


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeNewsletter();

});


/* =========================================================
   NEWSLETTER INITIALIZATION
========================================================= */

function initializeNewsletter() {

    const newsletterForm =
        document.getElementById("newsletterForm");

    const newsletterEmail =
        document.getElementById("newsletterEmail");

    const newsletterSubmit =
        document.getElementById("newsletterSubmit");

    const newsletterSuccess =
        document.getElementById("newsletterSuccess");

    const newsletterError =
        document.getElementById("newsletterError");

    const newsletterErrorText =
        document.getElementById("newsletterErrorText");


    if (
        !newsletterForm ||
        !newsletterEmail ||
        !newsletterSubmit ||
        !newsletterSuccess ||
        !newsletterError ||
        !newsletterErrorText
    ) {
        return;
    }


    /* =====================================================
       FORM SUBMIT
    ===================================================== */

    newsletterForm.addEventListener("submit", (event) => {

        event.preventDefault();

        hideNewsletterMessages();

        const email =
            newsletterEmail.value.trim();


        /* ================================================
           EMPTY EMAIL
        ================================================ */

        if (email === "") {

            showNewsletterError(
                "Please enter your email address."
            );

            newsletterEmail.focus();

            return;
        }


        /* ================================================
           INVALID EMAIL
        ================================================ */

        if (!isValidNewsletterEmail(email)) {

            showNewsletterError(
                "Please enter a valid email address."
            );

            newsletterEmail.focus();

            return;
        }


        /* ================================================
           SUCCESS
        ================================================ */

        newsletterSubmit.disabled = true;

        newsletterSubmit.innerHTML = `
            <span>Subscribing...</span>
            <i class="fa-solid fa-spinner fa-spin"></i>
        `;


        /*
         * Simulated subscription request.
         *
         * No real backend is connected yet.
         */

        setTimeout(() => {

            newsletterSubmit.disabled = false;

            newsletterSubmit.innerHTML = `
                <span>Subscribed</span>
                <i class="fa-solid fa-check"></i>
            `;


            newsletterEmail.classList.remove(
                "input-error"
            );

            newsletterEmail.classList.add(
                "input-success"
            );


            newsletterSuccess.classList.add(
                "show"
            );


            newsletterForm.reset();


            /*
             * Restore button after a short delay.
             */

            setTimeout(() => {

                newsletterSubmit.innerHTML = `
                    <span>Subscribe Now</span>
                    <i class="fa-solid fa-arrow-right"></i>
                `;

                newsletterEmail.classList.remove(
                    "input-success"
                );

            }, 2500);


        }, 900);

    });


    /* =====================================================
       LIVE EMAIL VALIDATION
    ===================================================== */

    newsletterEmail.addEventListener("input", () => {

        hideNewsletterMessages();

        newsletterEmail.classList.remove(
            "input-error",
            "input-success"
        );

    });


    /* =====================================================
       EMAIL BLUR VALIDATION
    ===================================================== */

    newsletterEmail.addEventListener("blur", () => {

        const email =
            newsletterEmail.value.trim();


        if (email === "") {
            return;
        }


        if (!isValidNewsletterEmail(email)) {

            newsletterEmail.classList.add(
                "input-error"
            );

            showNewsletterError(
                "Please enter a valid email address."
            );

        }

    });

}


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidNewsletterEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(email);

}


/* =========================================================
   SHOW ERROR
========================================================= */

function showNewsletterError(message) {

    const newsletterError =
        document.getElementById("newsletterError");

    const newsletterErrorText =
        document.getElementById("newsletterErrorText");

    const newsletterEmail =
        document.getElementById("newsletterEmail");


    if (
        !newsletterError ||
        !newsletterErrorText
    ) {
        return;
    }


    newsletterErrorText.textContent =
        message;

    newsletterError.classList.add(
        "show"
    );


    if (newsletterEmail) {

        newsletterEmail.classList.add(
            "input-error"
        );

    }

}


/* =========================================================
   HIDE MESSAGES
========================================================= */

function hideNewsletterMessages() {

    const newsletterSuccess =
        document.getElementById("newsletterSuccess");

    const newsletterError =
        document.getElementById("newsletterError");


    if (newsletterSuccess) {

        newsletterSuccess.classList.remove(
            "show"
        );

    }


    if (newsletterError) {

        newsletterError.classList.remove(
            "show"
        );

    }

}