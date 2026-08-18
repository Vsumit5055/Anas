/* =========================================================
   SMART COMPUTER & NETWORK
   SEARCH + FILTER SYSTEM
   Vanilla JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const productGrid = document.querySelector("[data-product-grid]");

    if (!productGrid) return;

    const products = Array.from(
        productGrid.querySelectorAll("[data-product]")
    );

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const searchInput = document.querySelector("[data-search]");
    const categoryFilter = document.querySelector("[data-category-filter]");
    const brandFilter = document.querySelector("[data-brand-filter]");
    const priceFilter = document.querySelector("[data-price-filter]");
    const ratingFilter = document.querySelector("[data-rating-filter]");
    const stockFilter = document.querySelector("[data-stock-filter]");
    const sortFilter = document.querySelector("[data-sort]");
    const clearFilters = document.querySelector("[data-clear-filters]");

    const resultCount = document.querySelector("[data-result-count]");
    const noResults = document.querySelector("[data-no-results]");

    const mobileFilterButton =
        document.querySelector("[data-mobile-filter-button]");

    const mobileFilterDrawer =
        document.querySelector("[data-mobile-filter-drawer]");

    const mobileFilterClose =
        document.querySelector("[data-mobile-filter-close]");

    const filterOverlay =
        document.querySelector("[data-filter-overlay]");

    /* =====================================================
       STATE
    ===================================================== */

    const state = {
        search: "",
        category: "all",
        brand: "all",
        price: "all",
        rating: "all",
        stock: "all",
        sort: "default"
    };

    /* =====================================================
       PRODUCT DATA
    ===================================================== */

    function getProductData(product) {

        const price =
            parseFloat(product.dataset.price) || 0;

        const rating =
            parseFloat(product.dataset.rating) || 0;

        const stock =
            product.dataset.stock || "in-stock";

        const category =
            (product.dataset.category || "").toLowerCase();

        const brand =
            (product.dataset.brand || "").toLowerCase();

        const name =
            (
                product.dataset.name ||
                product.querySelector("[data-product-name]")?.textContent ||
                ""
            ).toLowerCase();

        return {
            element: product,
            price,
            rating,
            stock,
            category,
            brand,
            name
        };
    }

    const productData = products.map(getProductData);

    /* =====================================================
       FILTER FUNCTION
    ===================================================== */

    function filterProducts() {

        let filteredProducts = productData.filter(product => {

            /* Search */

            const matchesSearch =
                !state.search ||
                product.name.includes(state.search);

            /* Category */

            const matchesCategory =
                state.category === "all" ||
                product.category === state.category;

            /* Brand */

            const matchesBrand =
                state.brand === "all" ||
                product.brand === state.brand;

            /* Price */

            let matchesPrice = true;

            if (state.price === "under-1000") {
                matchesPrice = product.price < 1000;
            }

            if (state.price === "1000-5000") {
                matchesPrice =
                    product.price >= 1000 &&
                    product.price <= 5000;
            }

            if (state.price === "5000-10000") {
                matchesPrice =
                    product.price > 5000 &&
                    product.price <= 10000;
            }

            if (state.price === "10000-25000") {
                matchesPrice =
                    product.price > 10000 &&
                    product.price <= 25000;
            }

            if (state.price === "above-25000") {
                matchesPrice = product.price > 25000;
            }

            /* Rating */

            let matchesRating = true;

            if (state.rating === "4") {
                matchesRating = product.rating >= 4;
            }

            if (state.rating === "3") {
                matchesRating = product.rating >= 3;
            }

            if (state.rating === "2") {
                matchesRating = product.rating >= 2;
            }

            /* Stock */

            let matchesStock = true;

            if (state.stock === "in-stock") {
                matchesStock =
                    product.stock === "in-stock";
            }

            if (state.stock === "out-of-stock") {
                matchesStock =
                    product.stock === "out-of-stock";
            }

            return (
                matchesSearch &&
                matchesCategory &&
                matchesBrand &&
                matchesPrice &&
                matchesRating &&
                matchesStock
            );
        });

        /* =================================================
           SORTING
        ================================================= */

        filteredProducts = sortProducts(filteredProducts);

        /* =================================================
           DISPLAY
        ================================================= */

        renderProducts(filteredProducts);

        updateResultCount(filteredProducts.length);

        updateNoResults(filteredProducts.length);

        updateActiveFilterState();
    }

    /* =====================================================
       SORT PRODUCTS
    ===================================================== */

    function sortProducts(items) {

        const sorted = [...items];

        switch (state.sort) {

            case "price-low":
                sorted.sort((a, b) =>
                    a.price - b.price
                );
                break;

            case "price-high":
                sorted.sort((a, b) =>
                    b.price - a.price
                );
                break;

            case "rating-high":
                sorted.sort((a, b) =>
                    b.rating - a.rating
                );
                break;

            case "name-az":
                sorted.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                break;

            case "name-za":
                sorted.sort((a, b) =>
                    b.name.localeCompare(a.name)
                );
                break;

            default:
                break;
        }

        return sorted;
    }

    /* =====================================================
       RENDER PRODUCTS
    ===================================================== */

    function renderProducts(items) {

        productData.forEach(product => {
            product.element.style.display = "none";
        });

        items.forEach(product => {

            product.element.style.display = "";

            productGrid.appendChild(product.element);
        });
    }

    /* =====================================================
       RESULT COUNT
    ===================================================== */

    function updateResultCount(count) {

        if (!resultCount) return;

        resultCount.textContent =
            `${count} ${count === 1 ? "Product" : "Products"} Found`;
    }

    /* =====================================================
       NO RESULTS
    ===================================================== */

    function updateNoResults(count) {

        if (!noResults) return;

        noResults.hidden = count !== 0;
    }

    /* =====================================================
       SEARCH
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener("input", event => {

            state.search =
                event.target.value
                    .trim()
                    .toLowerCase();

            filterProducts();
            showSuggestions(state.search);
        });
    }

    /* =====================================================
       SELECT FILTERS
    ===================================================== */

    if (categoryFilter) {

        categoryFilter.addEventListener("change", event => {

            state.category =
                event.target.value.toLowerCase();

            filterProducts();
        });
    }

    if (brandFilter) {

        brandFilter.addEventListener("change", event => {

            state.brand =
                event.target.value.toLowerCase();

            filterProducts();
        });
    }

    if (priceFilter) {

        priceFilter.addEventListener("change", event => {

            state.price =
                event.target.value;

            filterProducts();
        });
    }

    if (ratingFilter) {

        ratingFilter.addEventListener("change", event => {

            state.rating =
                event.target.value;

            filterProducts();
        });
    }

    if (stockFilter) {

        stockFilter.addEventListener("change", event => {

            state.stock =
                event.target.value;

            filterProducts();
        });
    }

    if (sortFilter) {

        sortFilter.addEventListener("change", event => {

            state.sort =
                event.target.value;

            filterProducts();
        });
    }

    /* =====================================================
       CLEAR FILTERS
    ===================================================== */

    if (clearFilters) {

        clearFilters.addEventListener("click", () => {

            state.search = "";
            state.category = "all";
            state.brand = "all";
            state.price = "all";
            state.rating = "all";
            state.stock = "all";
            state.sort = "default";

            if (searchInput) {
                searchInput.value = "";
            }

            resetSelect(categoryFilter);
            resetSelect(brandFilter);
            resetSelect(priceFilter);
            resetSelect(ratingFilter);
            resetSelect(stockFilter);
            resetSelect(sortFilter);

            filterProducts();
            hideSuggestions();
        });
    }

    function resetSelect(select) {

        if (!select) return;

        select.selectedIndex = 0;
    }

    /* =====================================================
       SEARCH SUGGESTIONS
    ===================================================== */

    let suggestionBox = null;

    function createSuggestionBox() {

        if (suggestionBox) return;

        if (!searchInput) return;

        suggestionBox = document.createElement("div");

        suggestionBox.className =
            "search-suggestions";

        searchInput.parentElement.style.position =
            "relative";

        searchInput.parentElement.appendChild(
            suggestionBox
        );
    }

    function showSuggestions(query) {

        if (!searchInput) return;

        createSuggestionBox();

        if (!query) {

            hideSuggestions();
            return;
        }

        const suggestions =
            productData
                .filter(product =>
                    product.name.includes(query)
                )
                .slice(0, 6);

        if (!suggestions.length) {

            hideSuggestions();
            return;
        }

        suggestionBox.innerHTML = "";

        suggestions.forEach(product => {

            const item =
                document.createElement("button");

            item.type = "button";

            item.className =
                "search-suggestion-item";

            item.textContent =
                product.name;

            item.addEventListener("click", () => {

                searchInput.value =
                    product.name;

                state.search =
                    product.name.toLowerCase();

                filterProducts();

                hideSuggestions();
            });

            suggestionBox.appendChild(item);
        });

        suggestionBox.classList.add("active");
    }

    function hideSuggestions() {

        if (!suggestionBox) return;

        suggestionBox.classList.remove("active");
        suggestionBox.innerHTML = "";
    }

    document.addEventListener("click", event => {

        if (
            searchInput &&
            !searchInput.parentElement.contains(event.target)
        ) {
            hideSuggestions();
        }
    });

    /* =====================================================
       MOBILE FILTER DRAWER
    ===================================================== */

    function openMobileFilters() {

        if (mobileFilterDrawer) {
            mobileFilterDrawer.classList.add("active");
        }

        if (filterOverlay) {
            filterOverlay.classList.add("active");
        }

        document.body.classList.add(
            "filters-open"
        );
    }

    function closeMobileFilters() {

        if (mobileFilterDrawer) {
            mobileFilterDrawer.classList.remove("active");
        }

        if (filterOverlay) {
            filterOverlay.classList.remove("active");
        }

        document.body.classList.remove(
            "filters-open"
        );
    }

    if (mobileFilterButton) {
        mobileFilterButton.addEventListener(
            "click",
            openMobileFilters
        );
    }

    if (mobileFilterClose) {
        mobileFilterClose.addEventListener(
            "click",
            closeMobileFilters
        );
    }

    if (filterOverlay) {
        filterOverlay.addEventListener(
            "click",
            closeMobileFilters
        );
    }

    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            hideSuggestions();
            closeMobileFilters();
        }
    });

    /* =====================================================
       ACTIVE FILTER STATE
    ===================================================== */

    function updateActiveFilterState() {

        const filterElements = [
            categoryFilter,
            brandFilter,
            priceFilter,
            ratingFilter,
            stockFilter
        ];

        filterElements.forEach(element => {

            if (!element) return;

            if (
                element.value &&
                element.value !== "all"
            ) {
                element.classList.add(
                    "filter-active"
                );
            } else {
                element.classList.remove(
                    "filter-active"
                );
            }
        });
    }

    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    filterProducts();

});