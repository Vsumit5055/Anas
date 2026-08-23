/* =========================================================
   SMART COMPUTER & NETWORK
   SHOP PAGE
   SEARCH + FILTER + SORT + PAGINATION
   CART + WISHLIST
   VANILLA JAVASCRIPT

   Version: Production Ready
========================================================= */

"use strict";


/* =========================================================
   PRODUCT DATABASE
   ---------------------------------------------------------
   Temporary frontend product database.
   Later this can be replaced with API data.
========================================================= */

<<<<<<< HEAD
/* Products loaded from backend — fallback to empty array until API responds */
let products = [];

const _STATIC_PRODUCTS = [
=======
const products = [
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

    {
        id: 1,
        name: "ASUS ROG Gaming Laptop",
        brand: "ASUS",
        category: "Laptops",
        price: 89999,
        oldPrice: 109999,
        rating: 4.8,
        stock: 8,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80",
        badge: "Hot Deal"
    },

    {
        id: 2,
        name: "Lenovo IdeaPad Slim 5",
        brand: "Lenovo",
        category: "Laptops",
        price: 62999,
        oldPrice: 69999,
        rating: 4.5,
        stock: 15,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
        badge: "Popular"
    },

    {
        id: 3,
        name: "HP ProBook Business Laptop",
        brand: "HP",
        category: "Laptops",
        price: 74999,
        oldPrice: 82999,
        rating: 4.4,
        stock: 5,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80",
        badge: "Best Seller"
    },

    {
        id: 4,
        name: "Dell Professional Laptop",
        brand: "Dell",
        category: "Laptops",
        price: 79999,
        oldPrice: 89999,
        rating: 4.6,
        stock: 0,
        image: "https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?auto=format&fit=crop&w=900&q=80",
        badge: "Premium"
    },

    {
        id: 5,
        name: "ASUS TUF Gaming Motherboard",
        brand: "ASUS",
        category: "PC Components",
        price: 18999,
        oldPrice: 21999,
        rating: 4.7,
        stock: 12,
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80",
        badge: "Gaming"
    },

    {
        id: 6,
        name: "ASUS GeForce RTX Graphics Card",
        brand: "ASUS",
        category: "PC Components",
        price: 54999,
        oldPrice: 59999,
        rating: 4.9,
        stock: 4,
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80",
        badge: "Limited"
    },

    {
        id: 7,
        name: "TP-Link AX3000 WiFi Router",
        brand: "TP-Link",
        category: "Networking",
        price: 5499,
        oldPrice: 6999,
        rating: 4.5,
        stock: 20,
        image: "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=900&q=80",
        badge: "Deal"
    },

    {
        id: 8,
        name: "TP-Link Gigabit Network Switch",
        brand: "TP-Link",
        category: "Networking",
        price: 2999,
        oldPrice: 3499,
        rating: 4.3,
        stock: 18,
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
        badge: "Value"
    },

    {
        id: 9,
        name: "Logitech Wireless Gaming Mouse",
        brand: "Logitech",
        category: "Accessories",
        price: 3499,
        oldPrice: 4299,
        rating: 4.6,
        stock: 25,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
        badge: "Popular"
    },

    {
        id: 10,
        name: "Logitech Mechanical Gaming Keyboard",
        brand: "Logitech",
        category: "Accessories",
        price: 5999,
        oldPrice: 6999,
        rating: 4.7,
        stock: 14,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
        badge: "Gaming"
    },

    {
        id: 11,
        name: "Samsung 27 Inch 4K Monitor",
        brand: "Samsung",
        category: "Monitors",
        price: 28999,
        oldPrice: 32999,
        rating: 4.8,
        stock: 7,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80",
        badge: "4K"
    },

    {
        id: 12,
        name: "Dell UltraSharp Professional Monitor",
        brand: "Dell",
        category: "Monitors",
        price: 35999,
        oldPrice: 39999,
        rating: 4.7,
        stock: 3,
        image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&w=900&q=80",
        badge: "Pro"
    },

    {
        id: 13,
        name: "Kingston 1TB NVMe SSD",
        brand: "Kingston",
        category: "Storage",
        price: 7499,
        oldPrice: 8999,
        rating: 4.8,
        stock: 30,
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=80",
        badge: "Fast"
    },

    {
        id: 14,
        name: "Kingston 16GB DDR4 RAM",
        brand: "Kingston",
        category: "PC Components",
        price: 3499,
        oldPrice: 4299,
        rating: 4.6,
        stock: 22,
        image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=900&q=80",
        badge: "Value"
    },

    {
        id: 15,
        name: "HP USB-C Docking Station",
        brand: "HP",
        category: "Accessories",
        price: 8499,
        oldPrice: 9999,
        rating: 4.2,
        stock: 9,
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80",
        badge: "New"
    },

    {
        id: 16,
        name: "ASUS Gaming Monitor 165Hz",
        brand: "ASUS",
        category: "Monitors",
        price: 24999,
        oldPrice: 29999,
        rating: 4.8,
        stock: 11,
        image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=900&q=80",
        badge: "Gaming"
    },

    {
        id: 17,
        name: "Dell 1TB External Hard Drive",
        brand: "Dell",
        category: "Storage",
        price: 4999,
        oldPrice: 5999,
        rating: 4.4,
        stock: 16,
        image: "https://images.unsplash.com/photo-1531492746076-161ca9b1e9f8?auto=format&fit=crop&w=900&q=80",
        badge: "Reliable"
    },

    {
        id: 18,
        name: "TP-Link USB WiFi Adapter",
        brand: "TP-Link",
        category: "Networking",
        price: 1299,
        oldPrice: 1599,
        rating: 4.1,
        stock: 28,
        image: "https://images.unsplash.com/photo-1563770660941-10a5a5c7e3d0?auto=format&fit=crop&w=900&q=80",
        badge: "Budget"
    }

];


/* Public product database for shared site systems. */
window.products = products;
window.smartComputerWishlistProductSource = true;

<<<<<<< HEAD
/* =========================================================
   LOAD PRODUCTS FROM BACKEND API
========================================================= */

async function loadProductsFromAPI() {
    try {
        const params = {};
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get("category")) params.category = urlParams.get("category");
        if (urlParams.get("featured")) params.featured = urlParams.get("featured");

        const { ok, data } = await window.SCN.apiGetProducts(params);

        if (ok && data.products && data.products.length > 0) {
            products = data.products.map(p => ({
                id: p.id,
                name: p.name,
                brand: p.brand || "",
                category: p.category,
                price: Number(p.price),
                oldPrice: Number(p.price),
                rating: Number(p.rating) || 0,
                stock: Number(p.stock) || 0,
                image: p.image || "https://via.placeholder.com/600x500/11141a/ffffff?text=Product",
                badge: p.featured ? "Featured" : ""
            }));
            window.products = products;
        } else {
            /* Fallback to static data if API has no products yet */
            products = _STATIC_PRODUCTS;
            window.products = products;
        }
    } catch {
        products = _STATIC_PRODUCTS;
        window.products = products;
    }
    renderShop();
    if (typeof window.updateWishlistUI === "function") window.updateWishlistUI();
}

=======
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

/* =========================================================
   CONSTANTS
========================================================= */

const MAX_PRICE = 150000;

const PRODUCTS_PER_PAGE = 9;

const CART_STORAGE_KEY =
    "smartComputerCart";

const WISHLIST_STORAGE_KEY =
    "smartComputerWishlist";


/* =========================================================
   STATE
========================================================= */

const state = {

    search: "",

    categories: [],

    brands: [],

    minPrice: 0,

    maxPrice: MAX_PRICE,

    rating: 0,

    inStock: false,

    outStock: false,

    sort: "default",

    view: "grid",

    currentPage: 1,

    productsPerPage: PRODUCTS_PER_PAGE

};


/* =========================================================
   DOM ELEMENTS
========================================================= */

const productsGrid =
    document.getElementById("productsGrid");

const resultCount =
    document.getElementById("resultCount");

const pagination =
    document.getElementById("pagination");

const emptyState =
    document.getElementById("emptyState");

const activeFilters =
    document.getElementById("activeFilters");

const productSearch =
    document.getElementById("productSearch");

const sortProducts =
    document.getElementById("sortProducts");

const minPrice =
    document.getElementById("minPrice");

const maxPrice =
    document.getElementById("maxPrice");

const minPriceDisplay =
    document.getElementById("minPriceDisplay");

const maxPriceDisplay =
    document.getElementById("maxPriceDisplay");

const inStockFilter =
    document.getElementById("inStockFilter");

const outStockFilter =
    document.getElementById("outStockFilter");

const shopSidebar =
    document.getElementById("shopSidebar");

const filterOverlay =
    document.getElementById("filterOverlay");

const openFilterButton =
    document.getElementById("openFilterButton");

const closeFilterButton =
    document.getElementById("closeFilterButton");

const clearAllFilters =
    document.getElementById("clearAllFilters");

const emptyClearButton =
    document.getElementById("emptyClearButton");

const gridView =
    document.getElementById("gridView");

const listView =
    document.getElementById("listView");

const cartCount =
    document.getElementById("cartCount");

const cartToast =
    document.getElementById("cartToast");

const currentYear =
    document.getElementById("currentYear");


/* =========================================================
   CART
========================================================= */

let cartItems =
    loadCart();


/* =========================================================
   INITIALIZATION
========================================================= */

<<<<<<< HEAD
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        initializeShop();
        if (window.SCN) {
            loadProductsFromAPI();
        } else {
            products = _STATIC_PRODUCTS;
            window.products = products;
            renderShop();
        }
    });
} else {
    initializeShop();
    if (window.SCN) {
        loadProductsFromAPI();
    } else {
        products = _STATIC_PRODUCTS;
        window.products = products;
        renderShop();
    }
=======
if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeShop
    );

} else {

    initializeShop();

>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
}


/* =========================================================
   INITIALIZE SHOP
========================================================= */

function initializeShop() {

    initializeYear();

    initializeFilters();

    initializeSearch();

    initializePriceRange();

    initializeSorting();

    initializeViewToggle();

    initializeMobileFilters();

    initializeClearFilters();

    initializeKeyboardControls();

    updatePriceDisplay();

    updateCartCount();

<<<<<<< HEAD
    /* Products are loaded async via loadProductsFromAPI() */
=======
    renderShop();

    if (
        typeof window.updateWishlistUI === "function"
    ) {
        window.updateWishlistUI();
    }
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

}


/* =========================================================
   CURRENT YEAR
========================================================= */

function initializeYear() {

    if (!currentYear) {
        return;
    }

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   FILTER INITIALIZATION
========================================================= */

function initializeFilters() {

    const categoryInputs =
        document.querySelectorAll(
            ".category-filter"
        );

    categoryInputs.forEach(input => {

        input.addEventListener(
            "change",
            () => {

                state.categories =
                    getCheckedValues(
                        ".category-filter"
                    );

                state.currentPage = 1;

                renderShop();

            }
        );

    });


    const brandInputs =
        document.querySelectorAll(
            ".brand-filter"
        );

    brandInputs.forEach(input => {

        input.addEventListener(
            "change",
            () => {

                state.brands =
                    getCheckedValues(
                        ".brand-filter"
                    );

                state.currentPage = 1;

                renderShop();

            }
        );

    });


    const ratingInputs =
        document.querySelectorAll(
            'input[name="rating"]'
        );

    ratingInputs.forEach(input => {

        input.addEventListener(
            "change",
            () => {

                state.rating =
                    Number(input.value) || 0;

                state.currentPage = 1;

                renderShop();

            }
        );

    });


    if (inStockFilter) {

        inStockFilter.addEventListener(
            "change",
            () => {

                state.inStock =
                    Boolean(
                        inStockFilter.checked
                    );

                state.currentPage = 1;

                renderShop();

            }
        );

    }


    if (outStockFilter) {

        outStockFilter.addEventListener(
            "change",
            () => {

                state.outStock =
                    Boolean(
                        outStockFilter.checked
                    );

                state.currentPage = 1;

                renderShop();

            }
        );

    }

}


/* =========================================================
   GET CHECKED VALUES
========================================================= */

function getCheckedValues(selector) {

    return Array.from(
        document.querySelectorAll(
            `${selector}:checked`
        )
    ).map(
        input =>
            String(input.value)
    );

}


/* =========================================================
   SEARCH
========================================================= */

function initializeSearch() {

    if (!productSearch) {
        return;
    }


    productSearch.addEventListener(
        "input",
        event => {

            state.search =
                String(
                    event.target.value
                )
                    .trim()
                    .toLowerCase();

            state.currentPage = 1;

            renderSearchSuggestions();

            renderShop();

        }
    );


    productSearch.addEventListener(
        "focus",
        () => {

            if (state.search) {
                renderSearchSuggestions();
            }

        }
    );


    productSearch.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                removeSearchSuggestions();

            }

        }
    );

}


/* =========================================================
   SEARCH SUGGESTIONS
========================================================= */

function renderSearchSuggestions() {

    removeSearchSuggestions();


    if (
        !productSearch ||
        !state.search
    ) {
        return;
    }


    const matches =
        products
            .filter(product => {

                const text =
                    [
                        product.name,
                        product.brand,
                        product.category
                    ]
                        .join(" ")
                        .toLowerCase();

                return text.includes(
                    state.search
                );

            })
            .slice(0, 5);


    if (!matches.length) {
        return;
    }


    if (!productSearch.parentElement) {
        return;
    }


    const container =
        document.createElement("div");

    container.className =
        "shop-search-suggestions";


    matches.forEach(product => {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "shop-search-suggestion";

        button.innerHTML = `

            <span class="suggestion-name">
                ${escapeHTML(product.name)}
            </span>

            <small>
                ${escapeHTML(product.brand)}
                ·
                ${escapeHTML(product.category)}
            </small>

        `;


        button.addEventListener(
            "click",
            () => {

                state.search =
                    product.name.toLowerCase();

                productSearch.value =
                    product.name;

                state.currentPage = 1;

                removeSearchSuggestions();

                renderShop();

            }
        );


        container.appendChild(
            button
        );

    });


    productSearch.parentElement.appendChild(
        container
    );

}


/* =========================================================
   REMOVE SEARCH SUGGESTIONS
========================================================= */

function removeSearchSuggestions() {

    document
        .querySelectorAll(
            ".shop-search-suggestions"
        )
        .forEach(
            element =>
                element.remove()
        );

}


/* =========================================================
   CLICK OUTSIDE SEARCH
========================================================= */

document.addEventListener(
    "click",
    event => {

        if (
            !productSearch
        ) {
            return;
        }


        if (
            !productSearch.parentElement
        ) {
            return;
        }


        if (
            !productSearch.parentElement.contains(
                event.target
            )
        ) {

            removeSearchSuggestions();

        }

    }
);


/* =========================================================
   PRICE RANGE
========================================================= */

function initializePriceRange() {

    if (
        !minPrice ||
        !maxPrice
    ) {
        return;
    }


    minPrice.addEventListener(
        "input",
        handleMinPriceChange
    );


    maxPrice.addEventListener(
        "input",
        handleMaxPriceChange
    );

}


/* =========================================================
   MIN PRICE CHANGE
========================================================= */

function handleMinPriceChange() {

    let min =
        Number(minPrice.value) || 0;

    let max =
        Number(maxPrice.value) ||
        MAX_PRICE;


    min =
        Math.max(
            0,
            Math.min(
                min,
                MAX_PRICE
            )
        );


    if (min > max) {

        min = max;

        minPrice.value =
            min;

    }


    state.minPrice =
        min;


    state.maxPrice =
        max;


    updatePriceDisplay();

    state.currentPage = 1;

    renderShop();

}


/* =========================================================
   MAX PRICE CHANGE
========================================================= */

function handleMaxPriceChange() {

    let min =
        Number(minPrice.value) || 0;

    let max =
        Number(maxPrice.value) ||
        MAX_PRICE;


    max =
        Math.max(
            0,
            Math.min(
                max,
                MAX_PRICE
            )
        );


    if (max < min) {

        max = min;

        maxPrice.value =
            max;

    }


    state.minPrice =
        min;


    state.maxPrice =
        max;


    updatePriceDisplay();

    state.currentPage = 1;

    renderShop();

}


/* =========================================================
   PRICE DISPLAY
========================================================= */

function updatePriceDisplay() {

    if (minPriceDisplay) {

        minPriceDisplay.textContent =
            formatCurrency(
                state.minPrice
            );

    }


    if (maxPriceDisplay) {

        maxPriceDisplay.textContent =
            formatCurrency(
                state.maxPrice
            );

    }

}


/* =========================================================
   SORTING
========================================================= */

function initializeSorting() {

    if (!sortProducts) {
        return;
    }


    sortProducts.addEventListener(
        "change",
        event => {

            state.sort =
                event.target.value;

            state.currentPage = 1;

            renderShop();

        }
    );

}


/* =========================================================
   VIEW TOGGLE
========================================================= */

function initializeViewToggle() {

    if (gridView) {

        gridView.addEventListener(
            "click",
            () => {

                state.view =
                    "grid";

                applyView();

            }
        );

    }


    if (listView) {

        listView.addEventListener(
            "click",
            () => {

                state.view =
                    "list";

                applyView();

            }
        );

    }

}


/* =========================================================
   APPLY VIEW
========================================================= */

function applyView() {

    if (!productsGrid) {
        return;
    }


    productsGrid.classList.toggle(
        "list-view",
        state.view === "list"
    );


    if (gridView) {

        gridView.classList.toggle(
            "active",
            state.view === "grid"
        );

    }


    if (listView) {

        listView.classList.toggle(
            "active",
            state.view === "list"
        );

    }

}


/* =========================================================
   MOBILE FILTERS
========================================================= */

function initializeMobileFilters() {

    if (openFilterButton) {

        openFilterButton.addEventListener(
            "click",
            openFilters
        );

    }


    if (closeFilterButton) {

        closeFilterButton.addEventListener(
            "click",
            closeFilters
        );

    }


    if (filterOverlay) {

        filterOverlay.addEventListener(
            "click",
            closeFilters
        );

    }

}


/* =========================================================
   OPEN FILTERS
========================================================= */

function openFilters() {

    if (shopSidebar) {

        shopSidebar.classList.add(
            "open"
        );

    }


    if (filterOverlay) {

        filterOverlay.classList.add(
            "show"
        );

    }


    document.body.classList.add(
        "filter-open"
    );

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE FILTERS
========================================================= */

function closeFilters() {

    if (shopSidebar) {

        shopSidebar.classList.remove(
            "open"
        );

    }


    if (filterOverlay) {

        filterOverlay.classList.remove(
            "show"
        );

    }


    document.body.classList.remove(
        "filter-open"
    );

    document.body.style.overflow =
        "";

}


/* =========================================================
   KEYBOARD CONTROLS
========================================================= */

function initializeKeyboardControls() {

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                removeSearchSuggestions();

                closeFilters();

            }

        }
    );

}


/* =========================================================
   CLEAR FILTERS
========================================================= */

function initializeClearFilters() {

    if (clearAllFilters) {

        clearAllFilters.addEventListener(
            "click",
            resetAllFilters
        );

    }


    if (emptyClearButton) {

        emptyClearButton.addEventListener(
            "click",
            resetAllFilters
        );

    }


    document
        .querySelectorAll(
            ".clear-filter"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    clearSingleFilter(
                        button.dataset.clear
                    );

                }
            );

        });

}


/* =========================================================
   CLEAR SINGLE FILTER
========================================================= */

function clearSingleFilter(type) {

    switch (type) {

        case "category":

            document
                .querySelectorAll(
                    ".category-filter"
                )
                .forEach(
                    input =>
                        input.checked = false
                );

            state.categories = [];

            break;


        case "brand":

            document
                .querySelectorAll(
                    ".brand-filter"
                )
                .forEach(
                    input =>
                        input.checked = false
                );

            state.brands = [];

            break;


        case "price":

            state.minPrice = 0;

            state.maxPrice =
                MAX_PRICE;


            if (minPrice) {
                minPrice.value = 0;
            }


            if (maxPrice) {
                maxPrice.value =
                    MAX_PRICE;
            }


            updatePriceDisplay();

            break;


        case "rating":

            document
                .querySelectorAll(
                    'input[name="rating"]'
                )
                .forEach(
                    input =>
                        input.checked = false
                );

            state.rating = 0;

            break;


        case "availability":

            if (inStockFilter) {
                inStockFilter.checked = false;
            }


            if (outStockFilter) {
                outStockFilter.checked = false;
            }


            state.inStock = false;

            state.outStock = false;

            break;

    }


    state.currentPage = 1;

    renderShop();

}


/* =========================================================
   RESET ALL FILTERS
========================================================= */

function resetAllFilters() {

    state.search = "";

    state.categories = [];

    state.brands = [];

    state.minPrice = 0;

    state.maxPrice =
        MAX_PRICE;

    state.rating = 0;

    state.inStock = false;

    state.outStock = false;

    state.sort = "default";

    state.currentPage = 1;


    if (productSearch) {
        productSearch.value = "";
    }


    if (sortProducts) {
        sortProducts.value =
            "default";
    }


    if (minPrice) {
        minPrice.value = 0;
    }


    if (maxPrice) {
        maxPrice.value =
            MAX_PRICE;
    }


    if (inStockFilter) {
        inStockFilter.checked = false;
    }


    if (outStockFilter) {
        outStockFilter.checked = false;
    }


    document
        .querySelectorAll(
            ".category-filter"
        )
        .forEach(
            input =>
                input.checked = false
        );


    document
        .querySelectorAll(
            ".brand-filter"
        )
        .forEach(
            input =>
                input.checked = false
        );


    document
        .querySelectorAll(
            'input[name="rating"]'
        )
        .forEach(
            input =>
                input.checked = false
        );


    updatePriceDisplay();

    removeSearchSuggestions();

    renderShop();

}


/* =========================================================
   FILTER PRODUCTS
========================================================= */

function getFilteredProducts() {

    let filtered =
        [...products];


    /* =====================================================
       SEARCH
    ===================================================== */

    if (state.search) {

        filtered =
            filtered.filter(
                product => {

                    const searchableText =
                        [
                            product.name,
                            product.brand,
                            product.category
                        ]
                            .join(" ")
                            .toLowerCase();

                    return searchableText.includes(
                        state.search
                    );

                }
            );

    }


    /* =====================================================
       CATEGORY
    ===================================================== */

    if (
        state.categories.length > 0
    ) {

        filtered =
            filtered.filter(
                product =>
                    state.categories.includes(
                        product.category
                    )
            );

    }


    /* =====================================================
       BRAND
    ===================================================== */

    if (
        state.brands.length > 0
    ) {

        filtered =
            filtered.filter(
                product =>
                    state.brands.includes(
                        product.brand
                    )
            );

    }


    /* =====================================================
       PRICE
    ===================================================== */

    filtered =
        filtered.filter(
            product => {

                return (
                    product.price >=
                        state.minPrice &&
                    product.price <=
                        state.maxPrice
                );

            }
        );


    /* =====================================================
       RATING
    ===================================================== */

    if (
        state.rating > 0
    ) {

        filtered =
            filtered.filter(
                product =>
                    product.rating >=
                    state.rating
            );

    }


    /* =====================================================
       AVAILABILITY
    ===================================================== */

    if (
        state.inStock &&
        !state.outStock
    ) {

        filtered =
            filtered.filter(
                product =>
                    product.stock > 0
            );

    }

    else if (
        state.outStock &&
        !state.inStock
    ) {

        filtered =
            filtered.filter(
                product =>
                    product.stock === 0
            );

    }

    /*
       Both selected = show all products.
    */


    /* =====================================================
       SORTING
    ===================================================== */

    switch (state.sort) {

        case "price-low":

            filtered.sort(
                (a, b) =>
                    a.price - b.price
            );

            break;


        case "price-high":

            filtered.sort(
                (a, b) =>
                    b.price - a.price
            );

            break;


        case "rating":

            filtered.sort(
                (a, b) =>
                    b.rating - a.rating
            );

            break;


        case "name":

            filtered.sort(
                (a, b) =>
                    a.name.localeCompare(
                        b.name
                    )
            );

            break;


        default:

            break;

    }


    return filtered;

}


/* =========================================================
   RENDER SHOP
========================================================= */

function renderShop() {

    const filteredProducts =
        getFilteredProducts();


    if (resultCount) {

        resultCount.textContent =
            filteredProducts.length;

    }


    renderActiveFilters();

    renderProducts(
        filteredProducts
    );

    renderPagination(
        filteredProducts
    );

    applyView();

}


/* =========================================================
   RENDER PRODUCTS
========================================================= */

function renderProducts(
    filteredProducts
) {

    if (!productsGrid) {
        return;
    }


    if (
        filteredProducts.length === 0
    ) {

        productsGrid.innerHTML = "";


        if (emptyState) {

            emptyState.classList.add(
                "show"
            );

        }


        if (pagination) {
            pagination.innerHTML = "";
        }


        return;

    }


    if (emptyState) {

        emptyState.classList.remove(
            "show"
        );

    }


    const totalPages =
        Math.ceil(
            filteredProducts.length /
            state.productsPerPage
        );


    if (
        state.currentPage > totalPages
    ) {

        state.currentPage =
            totalPages;

    }


    if (
        state.currentPage < 1
    ) {

        state.currentPage = 1;

    }


    const start =
        (
            state.currentPage - 1
        ) *
        state.productsPerPage;


    const end =
        start +
        state.productsPerPage;


    const visibleProducts =
        filteredProducts.slice(
            start,
            end
        );


    productsGrid.innerHTML =
        visibleProducts
            .map(
                createProductCard
            )
            .join("");


    initializeProductButtons();

}


/* =========================================================
   PRODUCT CARD
========================================================= */

function createProductCard(
    product
) {

    const discount =
        product.oldPrice > product.price
            ? Math.round(
                (
                    (
                        product.oldPrice -
                        product.price
                    ) /
                    product.oldPrice
                ) * 100
            )
            : 0;


    const stockClass =
        product.stock === 0
            ? "out-stock"
            : product.stock <= 5
                ? "low-stock"
                : "in-stock";


    const stockText =
        product.stock === 0
            ? "Out of Stock"
            : product.stock <= 5
                ? `Only ${product.stock} left`
                : "In Stock";


    const stars =
        generateStars(
            product.rating
        );


    const isWishlisted =
        typeof window.isInWishlist === "function"
            ? window.isInWishlist(product.id)
            : (() => {
                try {
                    const saved =
                        JSON.parse(
                            localStorage.getItem(
                                WISHLIST_STORAGE_KEY
                            )
                        );

                    return Array.isArray(saved) &&
                        saved.some(
                            item =>
                                Number(
                                    typeof item === "object"
                                        ? item.id
                                        : item
                                ) === product.id
                        );
                } catch (error) {
                    return false;
                }
            })();


    return `

        <article
            class="product-card"
            data-id="${product.id}"
        >

            <div class="product-image">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://via.placeholder.com/600x500/11141a/ffffff?text=Product';"
                >

                <span class="product-badge">
                    ${escapeHTML(product.badge)}
                </span>

                ${
                    discount > 0
                        ? `
                            <span class="product-discount">
                                -${discount}%
                            </span>
                        `
                        : ""
                }

                <button
                    type="button"
                    class="product-wishlist ${
                        isWishlisted
                            ? "active"
                            : ""
                    }"
                    data-wishlist="${product.id}"
                    aria-label="${
                        isWishlisted
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                    }"
                    aria-pressed="${
                        isWishlisted
                            ? "true"
                            : "false"
                    }"
                >
                    ${
                        isWishlisted
                            ? "♥"
                            : "♡"
                    }
                </button>

            </div>


            <div class="product-content">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3 class="product-title">
                    ${escapeHTML(product.name)}
                </h3>

                <div class="product-brand">

                    Brand:

                    <strong>
                        ${escapeHTML(product.brand)}
                    </strong>

                </div>


                <div class="product-rating">

                    <span class="rating-stars">
                        ${stars}
                    </span>

                    <span class="rating-number">
                        ${product.rating}
                    </span>

                </div>


                <div class="product-price">

                    <span class="sale-price">
                        ${formatCurrency(product.price)}
                    </span>

                    ${
                        product.oldPrice > product.price
                            ? `
                                <span class="old-price">
                                    ${formatCurrency(product.oldPrice)}
                                </span>
                            `
                            : ""
                    }

                </div>


                <div
                    class="product-stock ${stockClass}"
                >
                    ${stockText}
                </div>


                <button
                    type="button"
                    class="add-cart-button"
                    data-cart="${product.id}"
                    ${
                        product.stock === 0
                            ? "disabled"
                            : ""
                    }
                >

                    ${
                        product.stock === 0
                            ? "Out of Stock"
                            : "Add to Cart"
                    }

                </button>

            </div>

        </article>

    `;

}


/* =========================================================
   STAR GENERATOR
========================================================= */

function generateStars(
    rating
) {

    let output = "";

    const roundedRating =
        Math.round(
            Number(rating) || 0
        );


    for (
        let i = 1;
        i <= 5;
        i++
    ) {

        output +=
            i <= roundedRating
                ? "★"
                : "☆";

    }


    return output;

}


/* =========================================================
   PRODUCT BUTTONS
========================================================= */

function initializeProductButtons() {

    document
        .querySelectorAll(
            "[data-cart]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const productId =
                        Number(
                            button.dataset.cart
                        );

                    addToCart(
                        productId
                    );

                }
            );

        });

}

/* =========================================================
   ADD TO CART
========================================================= */

function addToCart(
    productId
) {

    const product =
        products.find(
            item =>
                item.id === productId
        );

    if (!product) {
        return false;
    }

    if (
        typeof window.Cart === "object" &&
        typeof window.Cart.add === "function"
    ) {

        const added =
            window.Cart.add(
                product,
                1
            );

        if (added) {
            updateCartCount();
        }

        return added;

    }

    /* Safe fallback for pages where Cart has not loaded yet. */

    if (product.stock <= 0) {

        showCartToast(
            "This product is out of stock"
        );

        return false;

    }

    const existingItem =
        cartItems.find(
            item =>
                item.productId === productId
        );

    if (existingItem) {

        if (
            existingItem.quantity >=
            product.stock
        ) {

            showCartToast(
                `Only ${product.stock} available`
            );

            return false;

        }

        existingItem.quantity += 1;

    } else {

        cartItems.push({

            productId: productId,
            quantity: 1

        });

    }

    saveCart();

    updateCartCount();

    showCartToast(
        `${product.name} added to cart`
    );

    return true;

}

/* =========================================================
   SAVE CART
========================================================= */

function saveCart() {

    try {

        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(
                cartItems
            )
        );

    }

    catch (error) {

        console.error(
            "Unable to save cart:",
            error
        );

    }

}


/* =========================================================
   LOAD CART
========================================================= */

function loadCart() {

    try {

        const saved =
            localStorage.getItem(
                CART_STORAGE_KEY
            );


        if (!saved) {
            return [];
        }


        const parsed =
            JSON.parse(saved);


        /*
           Backward compatibility:
           Previous version stored only
           a number.
        */

        if (
            typeof parsed === "number"
        ) {

            return [];

        }


        if (
            !Array.isArray(parsed)
        ) {

            return [];

        }


        return parsed
            .filter(item => {

                return (
                    item &&
                    Number.isInteger(
                        Number(item.productId)
                    ) &&
                    Number(item.quantity) > 0
                );

            })
            .map(item => ({

                productId:
                    Number(
                        item.productId
                    ),

                quantity:
                    Number(
                        item.quantity
                    )

            }));

    }

    catch (error) {

        console.error(
            "Unable to load cart:",
            error
        );

        return [];

    }

}


/* =========================================================
   UPDATE CART COUNT
========================================================= */

function updateCartCount() {

    if (typeof window.Cart === "object" &&
        typeof window.Cart.getItemCount === "function") {

        const count =
            window.Cart.getItemCount();

        document
            .querySelectorAll(
                "#cartCount, [data-cart-count]"
            )
            .forEach(element => {

                element.textContent = count;

                element.setAttribute(
                    "aria-label",
                    `${count} items in cart`
                );

            });

        return;

    }

    const totalQuantity =
        cartItems.reduce(
            (
                total,
                item
            ) =>
                total +
                Number(
                    item.quantity
                ),
            0
        );

    document
        .querySelectorAll(
            "#cartCount, [data-cart-count]"
        )
        .forEach(element => {

            element.textContent =
                totalQuantity;

            element.setAttribute(
                "aria-label",
                `${totalQuantity} items in cart`
            );

        });

}

/* =========================================================
   CART TOAST
========================================================= */

let toastTimeout = null;


function showCartToast(
    message
) {

    if (!cartToast) {
        return;
    }


    cartToast.innerHTML = `

        <span aria-hidden="true">
            ✓
        </span>

        ${escapeHTML(message)}

    `;


    cartToast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimeout
    );


    toastTimeout =
        setTimeout(
            () => {

                cartToast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =========================================================
   WISHLIST UI SYNC
========================================================= */

document.addEventListener(
    "wishlistUpdated",
    () => {

        if (
            typeof window.updateWishlistButtons === "function"
        ) {
            window.updateWishlistButtons();
        }

    }
);


/* =========================================================
   ACTIVE FILTERS
========================================================= */

function renderActiveFilters() {

    if (!activeFilters) {
        return;
    }


    const tags = [];


    /* =====================================================
       CATEGORIES
    ===================================================== */

    state.categories.forEach(
        category => {

            tags.push(`

                <span class="filter-tag">

                    ${escapeHTML(category)}

                    <button
                        type="button"
                        aria-label="Remove ${escapeHTML(category)} filter"
                        data-remove-category="${escapeHTML(category)}"
                    >
                        ×
                    </button>

                </span>

            `);

        }
    );


    /* =====================================================
       BRANDS
    ===================================================== */

    state.brands.forEach(
        brand => {

            tags.push(`

                <span class="filter-tag">

                    ${escapeHTML(brand)}

                    <button
                        type="button"
                        aria-label="Remove ${escapeHTML(brand)} filter"
                        data-remove-brand="${escapeHTML(brand)}"
                    >
                        ×
                    </button>

                </span>

            `);

        }
    );


    /* =====================================================
       PRICE
    ===================================================== */

    if (
        state.minPrice > 0 ||
        state.maxPrice < MAX_PRICE
    ) {

        tags.push(`

            <span class="filter-tag">

                ${formatCurrency(
                    state.minPrice
                )}

                -

                ${formatCurrency(
                    state.maxPrice
                )}

                <button
                    type="button"
                    aria-label="Remove price filter"
                    data-remove-price
                >
                    ×
                </button>

            </span>

        `);

    }


    /* =====================================================
       RATING
    ===================================================== */

    if (
        state.rating > 0
    ) {

        tags.push(`

            <span class="filter-tag">

                ${state.rating}★ & Up

                <button
                    type="button"
                    aria-label="Remove rating filter"
                    data-remove-rating
                >
                    ×
                </button>

            </span>

        `);

    }


    /* =====================================================
       IN STOCK
    ===================================================== */

    if (state.inStock) {

        tags.push(`

            <span class="filter-tag">

                In Stock

                <button
                    type="button"
                    aria-label="Remove in stock filter"
                    data-remove-instock
                >
                    ×
                </button>

            </span>

        `);

    }


    /* =====================================================
       OUT OF STOCK
    ===================================================== */

    if (state.outStock) {

        tags.push(`

            <span class="filter-tag">

                Out of Stock

                <button
                    type="button"
                    aria-label="Remove out of stock filter"
                    data-remove-outstock
                >
                    ×
                </button>

            </span>

        `);

    }


    activeFilters.innerHTML =
        tags.join("");


    initializeActiveFilterButtons();

}


/* =========================================================
   ACTIVE FILTER BUTTONS
========================================================= */

function initializeActiveFilterButtons() {

    document
        .querySelectorAll(
            "[data-remove-category]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const value =
                        button.dataset.removeCategory;


                    document
                        .querySelectorAll(
                            ".category-filter"
                        )
                        .forEach(input => {

                            if (
                                input.value === value
                            ) {

                                input.checked =
                                    false;

                            }

                        });


                    state.categories =
                        state.categories.filter(
                            item =>
                                item !== value
                        );


                    state.currentPage = 1;

                    renderShop();

                }
            );

        });


    document
        .querySelectorAll(
            "[data-remove-brand]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const value =
                        button.dataset.removeBrand;


                    document
                        .querySelectorAll(
                            ".brand-filter"
                        )
                        .forEach(input => {

                            if (
                                input.value === value
                            ) {

                                input.checked =
                                    false;

                            }

                        });


                    state.brands =
                        state.brands.filter(
                            item =>
                                item !== value
                        );


                    state.currentPage = 1;

                    renderShop();

                }
            );

        });


    const priceButton =
        document.querySelector(
            "[data-remove-price]"
        );


    if (priceButton) {

        priceButton.addEventListener(
            "click",
            () =>
                clearSingleFilter(
                    "price"
                )
        );

    }


    const ratingButton =
        document.querySelector(
            "[data-remove-rating]"
        );


    if (ratingButton) {

        ratingButton.addEventListener(
            "click",
            () =>
                clearSingleFilter(
                    "rating"
                )
        );

    }


    const inStockButton =
        document.querySelector(
            "[data-remove-instock]"
        );


    if (inStockButton) {

        inStockButton.addEventListener(
            "click",
            () => {

                if (inStockFilter) {
                    inStockFilter.checked =
                        false;
                }


                state.inStock =
                    false;


                state.currentPage =
                    1;


                renderShop();

            }
        );

    }


    const outStockButton =
        document.querySelector(
            "[data-remove-outstock]"
        );


    if (outStockButton) {

        outStockButton.addEventListener(
            "click",
            () => {

                if (outStockFilter) {
                    outStockFilter.checked =
                        false;
                }


                state.outStock =
                    false;


                state.currentPage =
                    1;


                renderShop();

            }
        );

    }

}


/* =========================================================
   PAGINATION
========================================================= */

function renderPagination(
    filteredProducts
) {

    if (!pagination) {
        return;
    }


    const totalPages =
        Math.ceil(
            filteredProducts.length /
            state.productsPerPage
        );


    if (
        totalPages <= 1
    ) {

        pagination.innerHTML =
            "";

        return;

    }


    if (
        state.currentPage > totalPages
    ) {

        state.currentPage =
            totalPages;

    }


    let html = `

        <button
            type="button"
            class="page-button"
            data-page="${state.currentPage - 1}"
            aria-label="Previous page"
            ${
                state.currentPage === 1
                    ? "disabled"
                    : ""
            }
        >
            ←
        </button>

    `;


    const pages =
        getPaginationPages(
            totalPages
        );


    pages.forEach(page => {

        if (page === "...") {

            html += `

                <span
                    class="pagination-dots"
                    aria-hidden="true"
                >
                    …
                </span>

            `;

            return;

        }


        html += `

            <button
                type="button"
                class="page-button ${
                    page === state.currentPage
                        ? "active"
                        : ""
                }"
                data-page="${page}"
                aria-label="Page ${page}"
                ${
                    page === state.currentPage
                        ? 'aria-current="page"'
                        : ""
                }
            >
                ${page}
            </button>

        `;

    });


    html += `

        <button
            type="button"
            class="page-button"
            data-page="${state.currentPage + 1}"
            aria-label="Next page"
            ${
                state.currentPage === totalPages
                    ? "disabled"
                    : ""
            }
        >
            →
        </button>

    `;


    pagination.innerHTML =
        html;


    pagination
        .querySelectorAll(
            "[data-page]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const page =
                        Number(
                            button.dataset.page
                        );


                    if (
                        !Number.isInteger(page)
                    ) {
                        return;
                    }


                    if (
                        page < 1 ||
                        page > totalPages
                    ) {
                        return;
                    }


                    state.currentPage =
                        page;


                    renderShop();


                    scrollToProducts();

                }
            );

        });

}


/* =========================================================
   PAGINATION RANGE
========================================================= */

function getPaginationPages(
    totalPages
) {

    if (
        totalPages <= 7
    ) {

        return Array.from(
            {
                length: totalPages
            },
            (_, index) =>
                index + 1
        );

    }


    const pages = [
        1
    ];


    if (
        state.currentPage > 4
    ) {

        pages.push(
            "..."
        );

    }


    const start =
        Math.max(
            2,
            state.currentPage - 1
        );


    const end =
        Math.min(
            totalPages - 1,
            state.currentPage + 1
        );


    for (
        let page = start;
        page <= end;
        page++
    ) {

        pages.push(
            page
        );

    }


    if (
        state.currentPage <
        totalPages - 3
    ) {

        pages.push(
            "..."
        );

    }


    pages.push(
        totalPages
    );


    return [
        ...new Set(
            pages
        )
    ];

}


/* =========================================================
   SCROLL TO PRODUCTS
========================================================= */

function scrollToProducts() {

    const productsArea =
        document.querySelector(
            ".products-area"
        );


    if (!productsArea) {
        return;
    }


    const top =
        productsArea.getBoundingClientRect()
            .top +
        window.scrollY -
        100;


    window.scrollTo({

        top: Math.max(
            0,
            top
        ),

        behavior:
            "smooth"

    });

}


/* =========================================================
   FORMAT CURRENCY
========================================================= */

function formatCurrency(
    value
) {

    const numericValue =
        Number(value) || 0;


    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(
        numericValue
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(
    value
) {

    return String(
        value ?? ""
    )
        .replace(
            /[&<>"']/g,
            character => {

                const entities = {

                    "&": "&amp;",

                    "<": "&lt;",

                    ">": "&gt;",

                    '"': "&quot;",

                    "'": "&#039;"

                };


                return entities[
                    character
                ];

            }
        );

}

/* =========================================================
   ADD TO CART BUTTON SYSTEM
========================================================= */

document.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "[data-add-to-cart]"
            );


        if (!button) {
            return;
        }


        const productId =
            button.dataset.productId;


        if (!productId) {

            console.error(
                "Product ID missing from Add to Cart button."
            );

            return;

        }


        const product =
            products.find(
                item =>
                    String(item.id) ===
                    String(productId)
            );


        if (!product) {

            console.error(
                "Product not found:",
                productId
            );

            return;

        }


        Cart.add(
            product,
            1
        );

    }
);