/* =========================================================
   SMART COMPUTER & NETWORK
   PRODUCT DETAILS PAGE
   VANILLA JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   PRODUCT DATABASE
========================================================= */

const products = [

    {
        id: 1,

        name: "ASUS ROG Gaming Laptop",

        brand: "ASUS",

        category: "Laptops",

        price: 84999,

        oldPrice: 99999,

        rating: 4.8,

        reviews: 124,

        stock: 12,

        featured: true,

        description:
            "Experience powerful gaming and professional performance with this ASUS ROG gaming laptop featuring high-performance hardware, immersive display and advanced thermal technology.",

        images: [
            "assets/products/asus-rog-laptop.jpg",
            "assets/products/asus-rog-laptop-2.jpg",
            "assets/products/asus-rog-laptop-3.jpg",
            "assets/products/asus-rog-laptop-4.jpg"
        ],

        specifications: {
            "Processor": "Intel Core i7",
            "Graphics": "NVIDIA GeForce RTX",
            "RAM": "16 GB DDR5",
            "Storage": "1 TB NVMe SSD",
            "Display": "15.6 inch Full HD",
            "Refresh Rate": "144 Hz",
            "Operating System": "Windows 11",
            "Warranty": "1 Year"
        },

        features: [
            "High-performance gaming processor",
            "Dedicated NVIDIA graphics",
            "Fast NVMe SSD storage",
            "High refresh rate display",
            "Advanced cooling system",
            "RGB gaming keyboard",
            "Wi-Fi 6 connectivity",
            "Premium gaming build"
        ],

        delivery:
            "Free delivery available across India. Estimated delivery within 3–7 business days.",

        warranty:
            "1 Year manufacturer warranty included."
    },


    {
        id: 2,

        name: "Logitech G502 HERO Gaming Mouse",

        brand: "Logitech",

        category: "Gaming",

        price: 4499,

        oldPrice: 5999,

        rating: 4.7,

        reviews: 318,

        stock: 28,

        featured: true,

        description:
            "Professional gaming mouse designed for competitive gamers with accurate tracking, programmable buttons and customizable RGB lighting.",

        images: [
            "assets/products/logitech-g502.jpg",
            "assets/products/logitech-g502-2.jpg",
            "assets/products/logitech-g502-3.jpg",
            "assets/products/logitech-g502-4.jpg"
        ],

        specifications: {
            "Sensor": "HERO 25K",
            "DPI": "100 – 25,600 DPI",
            "Buttons": "11 Programmable",
            "Connection": "USB Wired",
            "Lighting": "RGB",
            "Weight": "121g",
            "Compatibility": "Windows / macOS"
        },

        features: [
            "HERO high precision sensor",
            "11 programmable buttons",
            "Adjustable weight system",
            "Customizable RGB lighting",
            "Onboard memory",
            "Durable gaming switches"
        ],

        delivery:
            "Free delivery available. Estimated delivery within 2–5 business days.",

        warranty:
            "2 Years manufacturer warranty included."
    },


    {
        id: 3,

        name: "TP-Link WiFi 6 Router",

        brand: "TP-Link",

        category: "Networking",

        price: 3299,

        oldPrice: 4299,

        rating: 4.6,

        reviews: 186,

        stock: 18,

        featured: true,

        description:
            "High-speed WiFi 6 router designed for modern homes and offices with improved coverage, speed and multiple-device performance.",

        images: [
            "assets/products/tp-link-router.jpg",
            "assets/products/tp-link-router-2.jpg",
            "assets/products/tp-link-router-3.jpg"
        ],

        specifications: {
            "WiFi Standard": "WiFi 6",
            "Speed": "AX3000",
            "Bands": "Dual Band",
            "Ports": "4 × Gigabit LAN",
            "Security": "WPA3",
            "Antennas": "4 External Antennas"
        },

        features: [
            "Next-generation WiFi 6",
            "High-speed dual-band connection",
            "Gigabit Ethernet ports",
            "Improved network coverage",
            "WPA3 security",
            "Multiple device support"
        ],

        delivery:
            "Free delivery available across India.",

        warranty:
            "3 Years manufacturer warranty included."
    },


    {
        id: 4,

        name: "Kingston 1TB NVMe SSD",

        brand: "Kingston",

        category: "Storage",

        price: 6499,

        oldPrice: 7999,

        rating: 4.8,

        reviews: 245,

        stock: 35,

        featured: true,

        description:
            "Fast and reliable NVMe SSD designed to improve system boot times, application loading and overall computing performance.",

        images: [
            "assets/products/kingston-ssd.jpg",
            "assets/products/kingston-ssd-2.jpg",
            "assets/products/kingston-ssd-3.jpg"
        ],

        specifications: {
            "Capacity": "1 TB",
            "Interface": "PCIe NVMe",
            "Form Factor": "M.2 2280",
            "Read Speed": "3500 MB/s",
            "Write Speed": "2100 MB/s",
            "Compatibility": "Desktop / Laptop"
        },

        features: [
            "High-speed NVMe performance",
            "1TB storage capacity",
            "Compact M.2 form factor",
            "Low power consumption",
            "Reliable NAND flash",
            "Easy installation"
        ],

        delivery:
            "Free delivery available. Estimated delivery within 3–6 business days.",

        warranty:
            "5 Years manufacturer warranty included."
    },


    {
        id: 5,

        name: "Corsair Vengeance 16GB DDR5 RAM",

        brand: "Corsair",

        category: "RAM",

        price: 4999,

        oldPrice: 5999,

        rating: 4.7,

        reviews: 152,

        stock: 22,

        featured: false,

        description:
            "High-performance DDR5 memory designed for gaming PCs, content creation and demanding applications.",

        images: [
            "assets/products/corsair-ram.jpg",
            "assets/products/corsair-ram-2.jpg"
        ],

        specifications: {
            "Capacity": "16GB",
            "Memory Type": "DDR5",
            "Speed": "5600MHz",
            "Form Factor": "DIMM",
            "Voltage": "1.25V",
            "Compatibility": "Desktop"
        },

        features: [
            "High-speed DDR5 memory",
            "16GB capacity",
            "Excellent gaming performance",
            "Low power consumption",
            "Premium heat spreader"
        ],

        delivery:
            "Free delivery available across India.",

        warranty:
            "Limited lifetime warranty."
    },


    {
        id: 6,

        name: "Acer 24 Inch Full HD Monitor",

        brand: "Acer",

        category: "Monitors",

        price: 8999,

        oldPrice: 10999,

        rating: 4.5,

        reviews: 97,

        stock: 14,

        featured: false,

        description:
            "Slim Full HD monitor with vibrant colors and smooth performance for gaming, work and entertainment.",

        images: [
            "assets/products/acer-monitor.jpg",
            "assets/products/acer-monitor-2.jpg"
        ],

        specifications: {
            "Size": "24 Inch",
            "Resolution": "1920 × 1080",
            "Panel": "IPS",
            "Refresh Rate": "100 Hz",
            "Response Time": "1ms",
            "Ports": "HDMI / VGA"
        },

        features: [
            "Full HD resolution",
            "IPS panel",
            "100Hz refresh rate",
            "Slim bezels",
            "Eye care technology"
        ],

        delivery:
            "Free delivery available across India.",

        warranty:
            "3 Years manufacturer warranty."
    }

];


/* Public product database for the shared Wishlist system. */
window.productData = products;


/* =========================================================
   DOM ELEMENTS
========================================================= */

const productDetailsContainer =
    document.getElementById("productDetails");

const relatedProductsContainer =
    document.getElementById("relatedProducts");

const breadcrumbProduct =
    document.getElementById("breadcrumbProduct");

const cartCountElement =
    document.getElementById("cartCount");

const wishlistCountElement =
    document.getElementById("wishlistCount");

const toast =
    document.getElementById("toast");

const toastTitle =
    document.getElementById("toastTitle");

const toastMessage =
    document.getElementById("toastMessage");

const toastClose =
    document.getElementById("toastClose");


/* =========================================================
   GET PRODUCT ID
========================================================= */

function getProductId() {

    const params =
        new URLSearchParams(window.location.search);

    const id =
        Number(params.get("id"));

    return id || 1;
}


/* =========================================================
   GET PRODUCT
========================================================= */

function getProduct() {

    const productId =
        getProductId();

    return products.find(
        product => product.id === productId
    ) || products[0];
}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatPrice(price) {

    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(price);
}


/* =========================================================
   DISCOUNT
========================================================= */

function calculateDiscount(product) {

    if (
        !product.oldPrice ||
        product.oldPrice <= product.price
    ) {
        return 0;
    }

    return Math.round(
        (
            (product.oldPrice - product.price)
            /
            product.oldPrice
        ) * 100
    );
}


/* =========================================================
   STAR RATING
========================================================= */

function generateStars(rating) {

    let stars = "";

    for (let i = 1; i <= 5; i++) {

        if (rating >= i) {

            stars +=
                '<i class="fa-solid fa-star"></i>';

        } else if (rating >= i - 0.5) {

            stars +=
                '<i class="fa-solid fa-star-half-stroke"></i>';

        } else {

            stars +=
                '<i class="fa-regular fa-star"></i>';
        }
    }

    return stars;
}


/* =========================================================
   RENDER PRODUCT
========================================================= */

function renderProduct(product) {

    const discount =
        calculateDiscount(product);

    const isOutOfStock =
        product.stock <= 0;

    document.title =
        `${product.name} | Smart Computer & Network`;

    breadcrumbProduct.textContent =
        product.name;


    const thumbnails = product.images
        .map(
            (image, index) => `

                <button
                    class="thumbnail ${index === 0 ? "active" : ""}"
                    data-image="${image}"
                    aria-label="Product image ${index + 1}"
                >

                    <img
                        src="${image}"
                        alt="${product.name} ${index + 1}"
                        onerror="this.src='https://via.placeholder.com/500x500?text=Product+Image'"
                    >

                </button>

            `
        )
        .join("");


    productDetailsContainer.innerHTML = `

        <!-- =================================================
             PRODUCT GALLERY
        ================================================== -->

        <div class="product-gallery">

            <div class="main-image-wrapper">

                ${
                    discount > 0
                        ? `
                            <span class="product-badge">
                                -${discount}%
                            </span>
                        `
                        : ""
                }

                <img
                    id="mainProductImage"
                    class="main-product-image"
                    src="${product.images[0]}"
                    alt="${product.name}"
                    onerror="this.src='https://via.placeholder.com/700x700?text=Product+Image'"
                >

            </div>


            <div class="gallery-thumbnails">

                ${thumbnails}

            </div>

        </div>


        <!-- =================================================
             PRODUCT INFORMATION
        ================================================== -->

        <div class="product-info">

            <span class="product-brand">
                ${product.brand}
            </span>


            <h1 class="product-title">
                ${product.name}
            </h1>


            <div class="rating-row">

                <div class="stars">
                    ${generateStars(product.rating)}
                </div>

                <span class="rating-number">
                    ${product.rating}
                </span>

                <a href="#reviews"
                    class="review-link">

                    ${product.reviews} Reviews

                </a>

            </div>


            <div class="price-box">

                <div class="price-row">

                    <span class="current-price">
                        ${formatPrice(product.price)}
                    </span>

                    ${
                        product.oldPrice
                            ? `
                                <span class="old-price">
                                    ${formatPrice(product.oldPrice)}
                                </span>
                            `
                            : ""
                    }

                    ${
                        discount > 0
                            ? `
                                <span class="discount">
                                    ${discount}% OFF
                                </span>
                            `
                            : ""
                    }

                </div>


                <p class="tax-text">
                    Inclusive of all applicable taxes
                </p>

            </div>


            <div
                class="stock-row ${isOutOfStock ? "out-of-stock" : ""}"
            >

                <span class="stock-dot"></span>

                ${
                    isOutOfStock
                        ? "Out of Stock"
                        : `${product.stock} units available`
                }

            </div>


            <p class="short-description">

                ${product.description}

            </p>


            <!-- Quantity + Cart -->

            <div class="purchase-row">

                <div class="quantity-control">

                    <button
                        class="quantity-btn"
                        id="decreaseQuantity"
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>


                    <span
                        id="quantityValue"
                        class="quantity-value"
                    >
                        1
                    </span>


                    <button
                        class="quantity-btn"
                        id="increaseQuantity"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>

                </div>


                <button
                    id="addToCartBtn"
                    class="btn btn-primary"
                    ${isOutOfStock ? "disabled" : ""}
                >

                    <i class="fa-solid fa-cart-plus"></i>

                    Add to Cart

                </button>


                <button
                    type="button"
                    id="wishlistBtn"
                    class="wishlist-btn"
                    data-wishlist-id="${product.id}"
                    aria-label="Add to wishlist"
                    aria-pressed="false"
                >

                    <i
                        class="fa-regular fa-heart"
                        aria-hidden="true"
                    ></i>

                </button>

            </div>


            <button
                id="buyNowBtn"
                class="btn btn-buy"
                ${isOutOfStock ? "disabled" : ""}
            >

                <i class="fa-solid fa-bolt"></i>

                Buy Now

            </button>


            <!-- Delivery Information -->

            <div class="info-boxes">

                <div class="info-box">

                    <div class="info-box-icon">

                        <i class="fa-solid fa-truck-fast"></i>

                    </div>

                    <div>

                        <strong>
                            Fast Delivery
                        </strong>

                        <span>
                            ${product.delivery}
                        </span>

                    </div>

                </div>


                <div class="info-box">

                    <div class="info-box-icon">

                        <i class="fa-solid fa-shield-halved"></i>

                    </div>

                    <div>

                        <strong>
                            Warranty
                        </strong>

                        <span>
                            ${product.warranty}
                        </span>

                    </div>

                </div>

            </div>


            <!-- =================================================
                 PRODUCT TABS
            ================================================== -->

            <div class="product-tabs-section">

                <div class="tabs-navigation">

                    <button
                        class="tab-button active"
                        data-tab="description"
                    >
                        Description
                    </button>

                    <button
                        class="tab-button"
                        data-tab="specifications"
                    >
                        Specifications
                    </button>

                    <button
                        class="tab-button"
                        data-tab="features"
                    >
                        Features
                    </button>

                    <button
                        class="tab-button"
                        data-tab="delivery"
                    >
                        Delivery & Warranty
                    </button>

                </div>


                <!-- Description -->

                <div
                    id="description"
                    class="tab-content active"
                >

                    <p>
                        ${product.description}
                    </p>

                    <p>
                        Designed for users who demand reliable
                        performance, excellent build quality and
                        long-term usability.
                    </p>

                </div>


                <!-- Specifications -->

                <div
                    id="specifications"
                    class="tab-content"
                >

                    <table class="spec-table">

                        <tbody>

                            ${Object.entries(
                                product.specifications
                            )
                                .map(
                                    ([key, value]) => `

                                    <tr>

                                        <td>
                                            ${key}
                                        </td>

                                        <td>
                                            ${value}
                                        </td>

                                    </tr>

                                `
                                )
                                .join("")}

                        </tbody>

                    </table>

                </div>


                <!-- Features -->

                <div
                    id="features"
                    class="tab-content"
                >

                    <ul class="feature-list">

                        ${product.features
                            .map(
                                feature => `

                                <li>
                                    ${feature}
                                </li>

                            `
                            )
                            .join("")}

                    </ul>

                </div>


                <!-- Delivery -->

                <div
                    id="delivery"
                    class="tab-content"
                >

                    <p>
                        <strong>
                            Delivery:
                        </strong>
                        ${product.delivery}
                    </p>

                    <p>
                        <strong>
                            Warranty:
                        </strong>
                        ${product.warranty}
                    </p>

                    <p>
                        Products are securely packed before
                        dispatch to ensure safe delivery.
                    </p>

                </div>

            </div>

        </div>

    `;


    initializeGallery();

    initializeQuantity(product);

    initializeTabs();

    initializeCart(product);

}


/* =========================================================
   IMAGE GALLERY
========================================================= */

function initializeGallery() {

    const mainImage =
        document.getElementById(
            "mainProductImage"
        );

    const thumbnails =
        document.querySelectorAll(
            ".thumbnail"
        );


    thumbnails.forEach(thumbnail => {

        thumbnail.addEventListener(
            "click",
            () => {

                thumbnails.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });


                thumbnail.classList.add(
                    "active"
                );


                const newImage =
                    thumbnail.dataset.image;


                mainImage.style.opacity = "0";


                setTimeout(() => {

                    mainImage.src =
                        newImage;

                    mainImage.style.opacity =
                        "1";

                }, 120);

            }
        );

    });

}


/* =========================================================
   QUANTITY
========================================================= */

function initializeQuantity(product) {

    const decreaseBtn =
        document.getElementById(
            "decreaseQuantity"
        );

    const increaseBtn =
        document.getElementById(
            "increaseQuantity"
        );

    const quantityValue =
        document.getElementById(
            "quantityValue"
        );


    let quantity = 1;


    decreaseBtn.addEventListener(
        "click",
        () => {

            if (quantity > 1) {

                quantity--;

                quantityValue.textContent =
                    quantity;

            }

        }
    );


    increaseBtn.addEventListener(
        "click",
        () => {

            if (quantity < product.stock) {

                quantity++;

                quantityValue.textContent =
                    quantity;

            } else {

                showToast(
                    "Stock Limit",
                    "Maximum available quantity reached."
                );

            }

        }
    );

}


/* =========================================================
   TABS
========================================================= */

function initializeTabs() {

    const buttons =
        document.querySelectorAll(
            ".tab-button"
        );

    const contents =
        document.querySelectorAll(
            ".tab-content"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const tabId =
                    button.dataset.tab;


                buttons.forEach(btn => {

                    btn.classList.remove(
                        "active"
                    );

                });


                contents.forEach(content => {

                    content.classList.remove(
                        "active"
                    );

                });


                button.classList.add(
                    "active"
                );


                const selectedContent =
                    document.getElementById(
                        tabId
                    );


                if (selectedContent) {

                    selectedContent.classList.add(
                        "active"
                    );

                }

            }
        );

    });

}


/* =========================================================
   CART
========================================================= */

function initializeCart(product) {

    const addToCartBtn =
        document.getElementById(
            "addToCartBtn"
        );

    const buyNowBtn =
        document.getElementById(
            "buyNowBtn"
        );

    if (addToCartBtn) {

        addToCartBtn.addEventListener(
            "click",
            () => {

                const quantity =
                    Number(
                        document.getElementById(
                            "quantityValue"
                        )?.textContent
                    ) || 1;

                addProductToCart(
                    product,
                    quantity
                );

            }
        );

    }

    if (buyNowBtn) {

        buyNowBtn.addEventListener(
            "click",
            () => {

                const quantity =
                    Number(
                        document.getElementById(
                            "quantityValue"
                        )?.textContent
                    ) || 1;

                const added =
                    addProductToCart(
                        product,
                        quantity,
                        true
                    );

                if (added) {
                    window.location.href =
                        "cart.html";
                }

            }
        );

    }

}


/* =========================================================
   ADD PRODUCT TO MAIN CART
========================================================= */

function addProductToCart(
    product,
    quantity = 1,
    silent = false
) {

    if (
        !window.Cart ||
        typeof window.Cart.add !== "function"
    ) {

        showToast(
            "Cart Error",
            "The main cart system is not available."
        );

        return false;

    }

    const added =
        window.Cart.add(
            product,
            quantity,
            {
                notify: false
            }
        );

    if (!added) {

        if (
            Number(product.stock) <= 0
        ) {

            showToast(
                "Out of Stock",
                `${product.name} is currently out of stock.`
            );

        } else {

            showToast(
                "Cart Limit",
                "The requested quantity is not available."
            );

        }

        return false;

    }

    updateCartCount();

    if (!silent) {

        showToast(
            "Added to Cart",
            `${product.name} added to your cart.`
        );

    }

    return true;

}


/* =========================================================
   WISHLIST
   ---------------------------------------------------------
   Wishlist state is handled by js/wishlist.js.
   This page exposes productData and the button uses
   data-wishlist-id so the shared Wishlist system owns
   the interaction.
========================================================= */

/* =========================================================
   HEADER COUNTERS
========================================================= */

function updateCartCount() {

    const count =
        window.Cart &&
        typeof window.Cart.getItemCount === "function"
            ? window.Cart.getItemCount()
            : 0;

    document
        .querySelectorAll(
            "#cartCount, [data-cart-count]"
        )
        .forEach(element => {

            element.textContent =
                count;

            element.setAttribute(
                "aria-label",
                `${count} items in cart`
            );

        });

}

function updateWishlistCount() {

    let count = 0;

    try {

        const raw =
            localStorage.getItem(
                "smartComputerWishlist"
            );

        const parsed =
            JSON.parse(
                raw || "[]"
            );

        count =
            Array.isArray(parsed)
                ? parsed.length
                : 0;

    } catch (error) {

        console.error(
            "Unable to read wishlist count:",
            error
        );

    }

    document
        .querySelectorAll(
            "#wishlistCount, #wishlist-count, [data-wishlist-count]"
        )
        .forEach(element => {

            element.textContent =
                count;

            element.setAttribute(
                "aria-label",
                `${count} items in wishlist`
            );

        });

}


/* =========================================================
   RELATED PRODUCTS
========================================================= */

function renderRelatedProducts(currentProduct) {

    const related =
        products
            .filter(
                product =>
                    product.id !==
                    currentProduct.id
            )
            .filter(
                product =>
                    product.category ===
                    currentProduct.category
            );


    let finalProducts =
        related;


    if (finalProducts.length < 4) {

        const additional =
            products
                .filter(
                    product =>
                        product.id !==
                        currentProduct.id
                )
                .filter(
                    product =>
                        !finalProducts.includes(
                            product
                        )
                );


        finalProducts = [
            ...finalProducts,
            ...additional
        ];

    }


    finalProducts =
        finalProducts.slice(0, 4);


    relatedProductsContainer.innerHTML =
        finalProducts
            .map(
                product => `

                <article class="related-card">

                    <a
                        href="product-details.html?id=${product.id}"
                        class="related-card-link"
                        aria-label="View ${product.name}"
                    ></a>


                    <div class="related-image">

                        <img
                            src="${product.images[0]}"
                            alt="${product.name}"
                            onerror="this.src='https://via.placeholder.com/500x500?text=Product+Image'"
                        >

                    </div>


                    <div class="related-content">

                        <span class="related-brand">
                            ${product.brand}
                        </span>


                        <h3 class="related-title">
                            ${product.name}
                        </h3>


                        <div class="related-rating">

                            ${generateStars(
                                product.rating
                            )}

                            <span>
                                ${product.rating}
                            </span>

                        </div>


                        <div class="related-price">

                            ${formatPrice(
                                product.price
                            )}

                        </div>

                    </div>

                </article>

            `
            )
            .join("");

}


/* =========================================================
   TOAST
========================================================= */

function showToast(
    title,
    message
) {

    toastTitle.textContent =
        title;

    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            3000
        );

}


/* =========================================================
   CLOSE TOAST
========================================================= */

toastClose.addEventListener(
    "click",
    () => {

        toast.classList.remove(
            "show"
        );

    }
);


/* =========================================================
   MOBILE MENU
========================================================= */

const mobileMenuBtn =
    document.getElementById(
        "mobileMenuBtn"
    );

const mobileNav =
    document.getElementById(
        "mobileNav"
    );


mobileMenuBtn.addEventListener(
    "click",
    () => {

        mobileNav.classList.toggle(
            "active"
        );


        const icon =
            mobileMenuBtn.querySelector(
                "i"
            );


        if (
            mobileNav.classList.contains(
                "active"
            )
        ) {

            icon.className =
                "fa-solid fa-xmark";

        } else {

            icon.className =
                "fa-solid fa-bars";

        }

    }
);


/* =========================================================
   SEARCH BUTTON
========================================================= */

const searchBtn =
    document.getElementById(
        "searchBtn"
    );


searchBtn.addEventListener(
    "click",
    () => {

        window.location.href =
            "shop.html";

    }
);


/* =========================================================
   INITIALIZE PAGE
========================================================= */

function initializeProductPage() {

    const product =
        getProduct();


    renderProduct(
        product
    );


    renderRelatedProducts(
        product
    );


    updateCartCount();

    updateWishlistCount();

}


/* =========================================================
   START
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeProductPage
);