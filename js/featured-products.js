/* =========================================================
   SMART COMPUTER & NETWORK
   FEATURED PRODUCTS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const productsGrid = document.getElementById("featuredProductsGrid");

    if (!productsGrid) {
        return;
    }


    /* =====================================================
       PRODUCT DATA
    ===================================================== */

    const featuredProducts = [

        {
            id: 1,
            name: "ASUS TUF Gaming GeForce RTX 4060 OC",
            brand: "ASUS",
            category: "Graphics Card",
            image: "assets/products/rtx-4060.svg",
            rating: 4.8,
            reviews: 126,
            originalPrice: 39999,
            salePrice: 33999,
            discount: 15,
            stock: 12
        },

        {
            id: 2,
            name: "Logitech G502 HERO High Performance Gaming Mouse",
            brand: "Logitech",
            category: "Gaming Mouse",
            image: "assets/products/logitech-g502.svg",
            rating: 4.7,
            reviews: 214,
            originalPrice: 7999,
            salePrice: 5499,
            discount: 31,
            stock: 25
        },

        {
            id: 3,
            name: "Corsair Vengeance RGB 16GB DDR5 RAM",
            brand: "Corsair",
            category: "Memory",
            image: "assets/products/corsair-ddr5.svg",
            rating: 4.9,
            reviews: 98,
            originalPrice: 6999,
            salePrice: 5799,
            discount: 17,
            stock: 8
        },

        {
            id: 4,
            name: "TP-Link Archer AX55 Wi-Fi 6 Router",
            brand: "TP-Link",
            category: "Networking",
            image: "assets/products/tp-link-ax55.svg",
            rating: 4.6,
            reviews: 173,
            originalPrice: 9999,
            salePrice: 7499,
            discount: 25,
            stock: 3
        },

        {
            id: 5,
            name: "WD Black SN770 1TB NVMe SSD",
            brand: "Western Digital",
            category: "Storage",
            image: "assets/products/wd-sn770.svg",
            rating: 4.8,
            reviews: 145,
            originalPrice: 8999,
            salePrice: 6799,
            discount: 24,
            stock: 15
        },

        {
            id: 6,
            name: "Redragon K552 Mechanical Gaming Keyboard",
            brand: "Redragon",
            category: "Gaming Keyboard",
            image: "assets/products/redragon-k552.svg",
            rating: 4.5,
            reviews: 189,
            originalPrice: 3999,
            salePrice: 2899,
            discount: 28,
            stock: 20
        },

        {
            id: 7,
            name: "Intel Core i5-13400F Desktop Processor",
            brand: "Intel",
            category: "Processor",
            image: "assets/products/intel-i5-13400f.svg",
            rating: 4.9,
            reviews: 117,
            originalPrice: 21999,
            salePrice: 18999,
            discount: 14,
            stock: 6
        },

        {
            id: 8,
            name: "ASUS ROG Strix 650W 80+ Gold PSU",
            brand: "ASUS ROG",
            category: "Power Supply",
            image: "assets/products/rog-650w.svg",
            rating: 4.7,
            reviews: 72,
            originalPrice: 10999,
            salePrice: 8999,
            discount: 18,
            stock: 0
        }

    ];


    /* =====================================================
       FORMAT PRICE
    ===================================================== */

    function formatPrice(price) {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);

    }


    /* =====================================================
       STAR RATING
    ===================================================== */

    function generateStars(rating) {

        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        let stars = "";

        for (let i = 0; i < fullStars; i++) {
            stars += "★";
        }

        if (hasHalfStar) {
            stars += "½";
        }

        return stars;

    }


    /* =====================================================
       STOCK STATUS
    ===================================================== */

    function getStockStatus(stock) {

        if (stock <= 0) {

            return {
                text: "Out of Stock",
                className: "out-of-stock"
            };

        }

        if (stock <= 5) {

            return {
                text: `Only ${stock} left`,
                className: "low-stock"
            };

        }

        return {
            text: "In Stock",
            className: ""
        };

    }


    /* =====================================================
       SVG ICONS
    ===================================================== */

    const icons = {

        heart: `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
        `,

        eye: `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
        `,

        cart: `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <circle cx="9" cy="20" r="1"/>
                <circle cx="19" cy="20" r="1"/>
                <path d="M3 4h2l2.68 11.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L21 8H6"/>
            </svg>
        `

    };


    /* =====================================================
       PRODUCT CARD
    ===================================================== */

    function createProductCard(product) {

        const stockStatus = getStockStatus(product.stock);

        const isOutOfStock = product.stock <= 0;

        return `

            <article
                class="featured-product-card"
                data-product-id="${product.id}"
            >

                <!-- Discount -->
                <span class="product-discount-badge">
                    -${product.discount}%
                </span>


                <!-- Availability -->
                <span class="product-stock-badge ${stockStatus.className}">
                    ${stockStatus.text}
                </span>


                <!-- Product Image -->
                <div class="product-image-wrapper">

                    <img
                        class="product-image"
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.src='assets/products/product-placeholder.svg'"
                    >


                    <!-- Quick Actions -->
                    <div class="product-quick-actions">

                        <button
                            class="product-action-btn wishlist-btn"
                            type="button"
                            aria-label="Add ${product.name} to wishlist"
                            data-action="wishlist"
                            data-id="${product.id}"
                        >
                            ${icons.heart}
                        </button>

                        <button
                            class="product-action-btn quick-view-btn"
                            type="button"
                            aria-label="Quick view ${product.name}"
                            data-action="quick-view"
                            data-id="${product.id}"
                        >
                            ${icons.eye}
                        </button>

                    </div>

                </div>


                <!-- Product Content -->
                <div class="product-content">

                    <div class="product-brand">
                        ${product.brand}
                    </div>


                    <h3 class="product-name">
                        ${product.name}
                    </h3>


                    <!-- Rating -->
                    <div
                        class="product-rating"
                        aria-label="Rating ${product.rating} out of 5"
                    >

                        <span class="rating-stars">
                            ${generateStars(product.rating)}
                        </span>

                        <span class="rating-value">
                            ${product.rating} (${product.reviews})
                        </span>

                    </div>


                    <!-- Price -->
                    <div class="product-price-area">

                        <span class="product-sale-price">
                            ${formatPrice(product.salePrice)}
                        </span>

                        <span class="product-original-price">
                            ${formatPrice(product.originalPrice)}
                        </span>

                    </div>


                    <!-- Add To Cart -->
                    <button
                        class="product-add-cart"
                        type="button"
                        data-action="add-cart"
                        data-id="${product.id}"
                        ${isOutOfStock ? "disabled" : ""}
                    >

                        ${icons.cart}

                        <span>
                            ${isOutOfStock ? "Out of Stock" : "Add to Cart"}
                        </span>

                    </button>

                </div>

            </article>

        `;

    }


    /* =====================================================
       RENDER PRODUCTS
    ===================================================== */

    function renderProducts() {

        productsGrid.innerHTML = featuredProducts
            .map(createProductCard)
            .join("");

    }


    /* =====================================================
       WISHLIST
    ===================================================== */

    function handleWishlist(productId, button) {

        let wishlist = [];

        try {

            wishlist = JSON.parse(
                localStorage.getItem("wishlist")
            ) || [];

        } catch (error) {

            wishlist = [];

        }


        const index = wishlist.indexOf(productId);

        if (index === -1) {

            wishlist.push(productId);

            button.classList.add("wishlist-active");

            button.setAttribute(
                "aria-label",
                "Remove from wishlist"
            );

        } else {

            wishlist.splice(index, 1);

            button.classList.remove("wishlist-active");

            button.setAttribute(
                "aria-label",
                "Add to wishlist"
            );

        }


        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

    }


    /* =====================================================
       LOAD WISHLIST STATE
    ===================================================== */

    function loadWishlistState() {

        let wishlist = [];

        try {

            wishlist = JSON.parse(
                localStorage.getItem("wishlist")
            ) || [];

        } catch (error) {

            wishlist = [];

        }


        document
            .querySelectorAll(".wishlist-btn")
            .forEach(button => {

                const productId = Number(
                    button.dataset.id
                );

                if (wishlist.includes(productId)) {

                    button.classList.add(
                        "wishlist-active"
                    );

                }

            });

    }


    /* =====================================================
       ADD TO CART
    ===================================================== */

    function handleAddToCart(productId, button) {

        const product = featuredProducts.find(
            item => item.id === productId
        );

        if (!product || product.stock <= 0) {
            return;
        }


        let cart = [];

        try {

            cart = JSON.parse(
                localStorage.getItem("cart")
            ) || [];

        } catch (error) {

            cart = [];

        }


        const existingProduct = cart.find(
            item => item.id === productId
        );


        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({
                id: product.id,
                name: product.name,
                brand: product.brand,
                price: product.salePrice,
                image: product.image,
                quantity: 1
            });

        }


        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );


        const originalText = button.innerHTML;

        button.innerHTML = `
            ${icons.cart}
            <span>Added to Cart ✓</span>
        `;

        button.disabled = true;


        setTimeout(() => {

            button.innerHTML = originalText;
            button.disabled = false;

        }, 1200);

    }


    /* =====================================================
       QUICK VIEW
    ===================================================== */

    function handleQuickView(productId) {

        const product = featuredProducts.find(
            item => item.id === productId
        );

        if (!product) {
            return;
        }


        /*
         * Product details page integration can be added later.
         * For now we navigate to the product details page.
         */

        window.location.href =
            `product-details.html?id=${product.id}`;

    }


    /* =====================================================
       EVENT DELEGATION
    ===================================================== */

    productsGrid.addEventListener("click", event => {

        const actionButton =
            event.target.closest("[data-action]");

        if (!actionButton) {
            return;
        }


        const productId = Number(
            actionButton.dataset.id
        );

        const action =
            actionButton.dataset.action;


        if (action === "wishlist") {

            handleWishlist(
                productId,
                actionButton
            );

        }


        if (action === "add-cart") {

            handleAddToCart(
                productId,
                actionButton
            );

        }


        if (action === "quick-view") {

            handleQuickView(productId);

        }

    });


    /* =====================================================
       INITIALIZE
    ===================================================== */

    renderProducts();

    loadWishlistState();

});