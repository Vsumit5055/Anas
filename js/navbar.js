/* =========================================================
   SMART COMPUTER & NETWORK
   NAVBAR INTERACTIONS
========================================================= */

"use strict";


document.addEventListener("DOMContentLoaded", () => {

    initializeMobileMenu();

    initializeSearch();

    initializeActiveNavigation();

    initializeKeyboardNavigation();

});


/* =========================================================
   MOBILE MENU
========================================================= */

function initializeMobileMenu() {

    const menuToggle =
        document.getElementById("menu-toggle");

    const navigation =
        document.getElementById("primary-navigation");

    if (!menuToggle || !navigation) {
        return;
    }


    const closeMenu = () => {

        menuToggle.classList.remove("active");

        navigation.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        document.body.classList.remove("no-scroll");
    };


    const openMenu = () => {

        menuToggle.classList.add("active");

        navigation.classList.add("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        document.body.classList.add("no-scroll");
    };


    menuToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                navigation.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        }
    );


    /* Close menu when navigation link is clicked */

    const navigationLinks =
        navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {

        link.addEventListener(
            "click",
            () => {

                closeMenu();

            }
        );

    });


    /* Close when clicking outside */

    document.addEventListener(
        "click",
        (event) => {

            const clickedInsideMenu =
                navigation.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (
                navigation.classList.contains("open") &&
                !clickedInsideMenu &&
                !clickedToggle
            ) {
                closeMenu();
            }

        }
    );


    /* Close when resizing to desktop */

    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 1024) {
                closeMenu();
            }

        }
    );

}


/* =========================================================
   SEARCH
========================================================= */

function initializeSearch() {

    const searchToggle =
        document.getElementById("search-toggle");

    const searchPanel =
        document.getElementById("search-panel");

    const searchInput =
        document.getElementById("site-search");

    const searchForm =
        document.getElementById("search-form");

    if (
        !searchToggle ||
        !searchPanel ||
        !searchInput ||
        !searchForm
    ) {
        return;
    }


    const closeSearch = () => {

        searchPanel.classList.remove("open");

        searchToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        searchPanel.setAttribute(
            "aria-hidden",
            "true"
        );
    };


    const openSearch = () => {

        searchPanel.classList.add("open");

        searchToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        searchPanel.setAttribute(
            "aria-hidden",
            "false"
        );

        window.setTimeout(() => {
            searchInput.focus();
        }, 100);
    };


    searchToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                searchPanel.classList.contains("open");

            if (isOpen) {
                closeSearch();
            } else {
                openSearch();
            }

        }
    );


    /* Search submit */

    searchForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            const searchTerm =
                searchInput.value.trim();

            if (!searchTerm) {
                searchInput.focus();
                return;
            }

            /*
             * Search functionality will be connected
             * to the Shop/Product system later.
             */

            console.log(
                "Search query:",
                searchTerm
            );

        }
    );


    /* Close search with Escape */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                searchPanel.classList.contains("open")
            ) {

                closeSearch();

                searchToggle.focus();
            }

        }
    );


    /* Close when clicking outside */

    document.addEventListener(
        "click",
        (event) => {

            const clickedToggle =
                searchToggle.contains(event.target);

            const clickedPanel =
                searchPanel.contains(event.target);

            if (
                searchPanel.classList.contains("open") &&
                !clickedToggle &&
                !clickedPanel
            ) {

                closeSearch();

            }

        }
    );

}


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

function initializeActiveNavigation() {

    const navigation =
        document.getElementById("primary-navigation");

    if (!navigation) {
        return;
    }

    const links =
        navigation.querySelectorAll(".nav-link");

    const currentPath =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();


    links.forEach((link) => {

        const href =
            link.getAttribute("href");

        if (!href) {
            return;
        }

        const cleanHref =
            href
                .split("#")[0]
                .split("?")[0];

        const targetPath =
            cleanHref
                .split("/")
                .pop()
                .toLowerCase();

        if (
            targetPath &&
            currentPath &&
            targetPath === currentPath
        ) {

            links.forEach((item) => {

                item.classList.remove("active");

                item.removeAttribute(
                    "aria-current"
                );

            });

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );
        }

    });

}


/* =========================================================
   KEYBOARD ACCESSIBILITY
========================================================= */

function initializeKeyboardNavigation() {

    document.addEventListener(
        "keydown",
        (event) => {

            if (event.key !== "Tab") {
                return;
            }

            /*
             * Native browser keyboard navigation
             * is intentionally preserved.
             *
             * No custom focus trapping is required
             * for the current navbar foundation.
             */

        }
    );

}