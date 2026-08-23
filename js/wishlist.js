/* =========================================================
   SMART COMPUTER & NETWORK
   WISHLIST SYSTEM
   Vanilla JavaScript
   ========================================================= */

"use strict";

const WISHLIST_STORAGE_KEY = "smartComputerWishlist";
const LEGACY_WISHLIST_KEYS = ["wishlist"];

function getAllProducts() {

    if (Array.isArray(window.products)) {
        return window.products;
    }

    if (Array.isArray(window.productData)) {
        return window.productData;
    }

    return [];
}

function findProduct(productId) {

    const products = getAllProducts();

    return products.find(
        product =>
            String(product.id) === String(productId)
    ) || null;
}

function normalizeWishlistId(value) {

    const rawId =
        value &&
        typeof value === "object"
            ? value.id
            : value;

    const id = Number(rawId);

    return Number.isInteger(id) && id > 0
        ? id
        : null;
}

function readStorageArray(key) {

    try {

        const raw =
            localStorage.getItem(key);

        if (!raw) {
            return null;
        }

        const parsed =
            JSON.parse(raw);

        return Array.isArray(parsed)
            ? parsed
            : null;

    } catch (error) {

        console.error(
            `Unable to read wishlist storage "${key}":`,
            error
        );

        return null;

    }
}

function sanitizeWishlist(values) {

    const uniqueIds = [];
    const seen = new Set();

    const products =
        getAllProducts();

    const canValidateProducts =
        window.smartComputerWishlistProductSource === true &&
        products.length > 0;

    values.forEach(value => {

        const id =
            normalizeWishlistId(value);

        if (!id || seen.has(id)) {
            return;
        }

        if (
            canValidateProducts &&
            !products.some(
                product =>
                    Number(product.id) === id
            )
        ) {
            return;
        }

        seen.add(id);
        uniqueIds.push(id);

    });

    return uniqueIds;
}

function persistWishlist(ids) {

    try {

        localStorage.setItem(
            WISHLIST_STORAGE_KEY,
            JSON.stringify(ids)
        );

        LEGACY_WISHLIST_KEYS.forEach(key => {

            if (key !== WISHLIST_STORAGE_KEY) {
                localStorage.removeItem(key);
            }

        });

        document.dispatchEvent(
            new CustomEvent("wishlistUpdated", {
                detail: {
                    ids: [...ids]
                }
            })
        );

        return true;

    } catch (error) {

        console.error(
            "Unable to save wishlist:",
            error
        );

        showWishlistToast(
            "Unable to save wishlist.",
            "error"
        );

        return false;

    }
}

/* =========================================================
   GET WISHLIST
========================================================= */

function getWishlist() {

    try {

        const canonical =
            readStorageArray(
                WISHLIST_STORAGE_KEY
            );

        let source = canonical;
        let shouldMigrate = false;

        if (!source) {

            for (
                const legacyKey
                of LEGACY_WISHLIST_KEYS
            ) {

                const legacy =
                    readStorageArray(
                        legacyKey
                    );

                if (legacy) {

                    source = legacy;
                    shouldMigrate = true;
                    break;

                }

            }

        }

        if (!source) {
            return [];
        }

        const sanitized =
            sanitizeWishlist(source);

        const originalIds =
            source
                .map(normalizeWishlistId)
                .filter(Boolean);

        const changed =
            shouldMigrate ||
            originalIds.length !== sanitized.length ||
            originalIds.some(
                (id, index) =>
                    id !== sanitized[index]
            );

        if (changed) {
            persistWishlist(sanitized);
        }

        return sanitized;

    } catch (error) {

        console.error(
            "Wishlist read error:",
            error
        );

        return [];

    }
}

/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveWishlist(wishlist) {

    const sanitized =
        sanitizeWishlist(
            Array.isArray(wishlist)
                ? wishlist
                : []
        );

    return persistWishlist(
        sanitized
    );
}

/* =========================================================
   ADD
========================================================= */

function addToWishlist(productId) {

    const product =
        findProduct(productId);

    if (!product) {

        showWishlistToast(
            "Product not found.",
            "error"
        );

        return false;

    }

    const wishlist =
        getWishlist();

    const normalizedId =
        Number(product.id);

    if (
        wishlist.includes(
            normalizedId
        )
    ) {

        updateWishlistUI();

        showWishlistToast(
            `${product.name} is already in your wishlist.`,
            "info"
        );

        return false;

    }

    wishlist.push(
        normalizedId
    );

    if (
        !saveWishlist(
            wishlist
        )
    ) {
        return false;
    }

    showWishlistToast(
        `${product.name} added to wishlist`,
        "success"
    );

    return true;
}

/* =========================================================
   REMOVE
========================================================= */

function removeFromWishlist(productId) {

    const id =
        normalizeWishlistId(
            productId
        );

    if (!id) {
        return false;
    }

    const wishlist =
        getWishlist();

    if (
        !wishlist.includes(id)
    ) {

        showWishlistToast(
            "Product is not in wishlist.",
            "info"
        );

        return false;

    }

    const product =
        findProduct(id);

    const updated =
        wishlist.filter(
            wishlistId =>
                wishlistId !== id
        );

    if (
        !saveWishlist(
            updated
        )
    ) {
        return false;
    }

    showWishlistToast(
        product
            ? `${product.name} removed from wishlist`
            : "Product removed from wishlist",
        "success"
    );

    return true;
}

/* =========================================================
   TOGGLE
========================================================= */

function toggleWishlist(productId) {

    const id =
        normalizeWishlistId(
            productId
        );

    if (!id) {
        return false;
    }

    return isInWishlist(id)
        ? removeFromWishlist(id)
        : addToWishlist(id);
}

/* =========================================================
   CHECK
========================================================= */

function isInWishlist(productId) {

    const id =
        normalizeWishlistId(
            productId
        );

    if (!id) {
        return false;
    }

    return getWishlist().includes(id);
}

/* =========================================================
   COUNTERS
========================================================= */

function updateWishlistCounter() {

    const count =
        getWishlist().length;

    document
        .querySelectorAll(
            ".wishlist-count, [data-wishlist-count], #wishlistCount, #wishlist-count"
        )
        .forEach(counter => {

            counter.textContent =
                count;

            counter.setAttribute(
                "aria-label",
                `${count} items in wishlist`
            );

            counter.classList.toggle(
                "has-items",
                count > 0
            );

        });
}

/* =========================================================
   BUTTON STATE
========================================================= */

function updateWishlistButtons() {

    document
        .querySelectorAll(
            ".wishlist-btn, .product-wishlist, [data-wishlist-id], [data-wishlist]"
        )
        .forEach(button => {

            const productId =
                button.dataset.productId ||
                button.dataset.wishlistId ||
                button.dataset.wishlist;

            if (!productId) {
                return;
            }

            const active =
                isInWishlist(
                    productId
                );

            button.classList.toggle(
                "active",
                active
            );

            button.classList.toggle(
                "is-wishlisted",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            button.setAttribute(
                "aria-label",
                active
                    ? "Remove from wishlist"
                    : "Add to wishlist"
            );

            const icon =
                button.querySelector(
                    ".wishlist-icon, .heart-icon, i"
                );

            if (icon) {

                if (
                    icon.classList.contains(
                        "fa-heart"
                    )
                ) {

                    icon.classList.toggle(
                        "fa-solid",
                        active
                    );

                    icon.classList.toggle(
                        "fa-regular",
                        !active
                    );

                } else {

                    icon.textContent =
                        active
                            ? "♥"
                            : "♡";

                }

            } else if (
                button.children.length === 0
            ) {

                button.textContent =
                    active
                        ? "♥"
                        : "♡";

            }

        });
}

/* =========================================================
   GLOBAL UI
========================================================= */

function updateWishlistUI() {

    updateWishlistCounter();
    updateWishlistButtons();

    if (
        document.body &&
        document.body.dataset.page === "wishlist"
    ) {
        renderWishlistPage();
    }
}

/* =========================================================
   NOTIFICATION
   Uses the existing Cart notification system.
========================================================= */

function showWishlistToast(
    message,
    type = "success"
) {

    if (
        window.Cart &&
        typeof window.Cart.showNotification === "function"
    ) {

        window.Cart.showNotification(
            message
        );

        return;

    }

    /* Safe fallback only if Cart is unavailable. */

    let container =
        document.querySelector(
            "#wishlist-toast-container"
        );

    if (!container) {

        container =
            document.createElement(
                "div"
            );

        container.id =
            "wishlist-toast-container";

        container.className =
            "wishlist-toast-container";

        document.body.appendChild(
            container
        );

    }

    const toast =
        document.createElement(
            "div"
        );

    toast.className =
        `wishlist-toast wishlist-toast-${type}`;

    toast.textContent =
        message;

    container.appendChild(
        toast
    );

    requestAnimationFrame(
        () => {
            toast.classList.add(
                "show"
            );
        }
    );

    window.setTimeout(
        () => {
            toast.classList.remove(
                "show"
            );

            window.setTimeout(
                () => toast.remove(),
                300
            );
        },
        3000
    );
}

/* =========================================================
   HELPERS
========================================================= */

function escapeHTML(value) {

    return String(
        value ?? ""
    )
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}

function formatWishlistPrice(price) {

    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(
        Number(price) || 0
    );
}

function getStockStatus(stock) {

    const numericStock =
        Number(stock);

    if (
        !Number.isFinite(
            numericStock
        ) ||
        numericStock <= 0
    ) {

        return {
            text: "Out of Stock",
            className: "out-of-stock"
        };

    }

    if (
        numericStock <= 5
    ) {

        return {
            text: `Only ${numericStock} left`,
            className: "low-stock"
        };

    }

    return {
        text: "In Stock",
        className: "in-stock"
    };
}

function createStars(rating) {

    const value =
        Math.max(
            0,
            Math.min(
                5,
                Math.round(
                    Number(rating) || 0
                )
            )
        );

    return Array.from(
        {
            length: 5
        },
        (_, index) =>
            index < value
                ? "★"
                : "☆"
    ).join("");
}

/* =========================================================
   MOVE TO CART
========================================================= */

function moveWishlistProductToCart(
    product
) {

    if (!product) {

        showWishlistToast(
            "Product not found.",
            "error"
        );

        return false;

    }

    const stock =
        Number(product.stock);

    if (
        !Number.isFinite(stock) ||
        stock <= 0
    ) {

        showWishlistToast(
            `${product.name} is out of stock.`,
            "error"
        );

        return false;

    }

    if (
        window.Cart &&
        typeof window.Cart.add === "function"
    ) {

        const added =
            window.Cart.add(
                product,
                1,
                {
                    notify: false
                }
            );

        if (!added) {

            showWishlistToast(
                `Unable to add ${product.name} to cart.`,
                "error"
            );

            return false;

        }

        if (
            !removeFromWishlistSilently(
                product.id
            )
        ) {

            showWishlistToast(
                "Product was added to cart, but could not be removed from wishlist.",
                "error"
            );

            return false;

        }

        showWishlistToast(
            "Product moved to cart",
            "success"
        );

        updateWishlistUI();

        return true;

    }

    /* Defensive fallback if Cart is not loaded. */

    try {

        const raw =
            localStorage.getItem(
                "smartComputerCart"
            );

        const cart =
            Array.isArray(
                JSON.parse(
                    raw || "[]"
                )
            )
                ? JSON.parse(
                    raw || "[]"
                )
                : [];

        const existing =
            cart.find(
                item =>
                    Number(
                        item.id ??
                        item.productId
                    ) ===
                    Number(product.id)
            );

        const currentQuantity =
            existing
                ? Number(
                    existing.quantity
                ) || 0
                : 0;

        const maxQuantity =
            Math.min(
                stock,
                10
            );

        if (
            currentQuantity >=
            maxQuantity
        ) {

            showWishlistToast(
                `Maximum available quantity is ${maxQuantity}.`,
                "error"
            );

            return false;

        }

        if (existing) {

            existing.quantity =
                currentQuantity + 1;

        } else {

            cart.push({
                id: product.id,
                name: product.name,
                brand: product.brand || "",
                price: Number(product.price) || 0,
                image:
                    product.image ||
                    (
                        Array.isArray(product.images)
                            ? product.images[0]
                            : ""
                    ) ||
                    "",
                stock,
                quantity: 1
            });

        }

        localStorage.setItem(
            "smartComputerCart",
            JSON.stringify(cart)
        );

        removeFromWishlistSilently(
            product.id
        );

        document.dispatchEvent(
            new CustomEvent(
                "cartUpdated"
            )
        );

        showWishlistToast(
            "Product moved to cart",
            "success"
        );

        updateWishlistUI();

        return true;

    } catch (error) {

        console.error(
            "Unable to move wishlist product to cart:",
            error
        );

        showWishlistToast(
            "Unable to move product to cart.",
            "error"
        );

        return false;

    }
}

function removeFromWishlistSilently(
    productId
) {

    const id =
        normalizeWishlistId(
            productId
        );

    if (!id) {
        return false;
    }

    const wishlist =
        getWishlist();

    const updated =
        wishlist.filter(
            wishlistId =>
                wishlistId !== id
        );

    if (
        updated.length ===
        wishlist.length
    ) {
        return false;
    }

    return persistWishlist(
        updated
    );
}

/* =========================================================
   WISHLIST PAGE
========================================================= */

function renderWishlistPage() {

    const container =
        document.getElementById(
            "wishlist-container"
        );

    if (!container) {
        return;
    }

    const wishlistIds =
        getWishlist();

    const products =
        getAllProducts();

    const validProducts =
        wishlistIds
            .map(
                id =>
                    products.find(
                        product =>
                            Number(product.id) === id
                    )
            )
            .filter(Boolean);

    if (
        validProducts.length !==
        wishlistIds.length
    ) {

        const validIds =
            validProducts.map(
                product =>
                    Number(product.id)
            );

        persistWishlist(
            validIds
        );

    }

    const emptyState =
        document.getElementById(
            "wishlist-empty"
        );

    const countElement =
        document.getElementById(
            "wishlist-page-count"
        );

    if (countElement) {

        countElement.textContent =
            `${validProducts.length} ${
                validProducts.length === 1
                    ? "item"
                    : "items"
            }`;

    }

    if (
        validProducts.length === 0
    ) {

        container.innerHTML = "";

        if (emptyState) {
            emptyState.hidden = false;
        }

        return;

    }

    if (emptyState) {
        emptyState.hidden = true;
    }

    container.innerHTML =
        validProducts
            .map(
                createWishlistCard
            )
            .join("");

}

/* =========================================================
   CARD
========================================================= */

function createWishlistCard(
    product
) {

    const price =
        Number(product.price) || 0;

    const oldPrice =
        Number(product.oldPrice) || 0;

    const discount =
        oldPrice > price
            ? Math.round(
                (
                    (oldPrice - price) /
                    oldPrice
                ) * 100
            )
            : Number(
                product.discount
            ) || 0;

    const stock =
        getStockStatus(
            product.stock
        );

    const image =
        product.image ||
        (
            Array.isArray(product.images)
                ? product.images[0]
                : ""
        ) ||
        "assets/products/product-placeholder.svg";

    return `
        <article
            class="wishlist-card"
            data-product-id="${escapeHTML(product.id)}"
        >

            <div class="wishlist-card-image">

                ${
                    discount > 0
                        ? `
                            <span class="wishlist-discount">
                                -${discount}%
                            </span>
                        `
                        : ""
                }

                <img
                    src="${escapeHTML(image)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    onerror="
                        this.onerror=null;
                        this.src='assets/products/product-placeholder.svg';
                    "
                >

                <button
                    type="button"
                    class="wishlist-remove-btn"
                    data-remove-wishlist="${escapeHTML(product.id)}"
                    aria-label="Remove ${escapeHTML(product.name)} from wishlist"
                    title="Remove from wishlist"
                >
                    <span aria-hidden="true">♥</span>
                </button>

            </div>

            <div class="wishlist-card-content">

                <span class="wishlist-brand">
                    ${escapeHTML(product.brand || "Brand")}
                </span>

                <span class="wishlist-category">
                    ${escapeHTML(product.category || "Computer Accessories")}
                </span>

                <h2 class="wishlist-product-title">
                    ${escapeHTML(product.name)}
                </h2>

                <div
                    class="wishlist-rating"
                    aria-label="${Number(product.rating || 0).toFixed(1)} out of 5 stars"
                >

                    <span class="stars" aria-hidden="true">
                        ${createStars(product.rating)}
                    </span>

                    <span class="rating-value">
                        ${Number(product.rating || 0).toFixed(1)}
                    </span>

                </div>

                <div class="wishlist-price-row">

                    <strong class="wishlist-price">
                        ${formatWishlistPrice(price)}
                    </strong>

                    ${
                        oldPrice > price
                            ? `
                                <span class="wishlist-old-price">
                                    ${formatWishlistPrice(oldPrice)}
                                </span>
                            `
                            : ""
                    }

                </div>

                <span
                    class="wishlist-stock ${stock.className}"
                >
                    ${stock.text}
                </span>

                <div class="wishlist-card-actions">

                    <button
                        type="button"
                        class="wishlist-cart-btn"
                        data-move-cart="${escapeHTML(product.id)}"
                        ${
                            stock.className ===
                            "out-of-stock"
                                ? "disabled"
                                : ""
                        }
                        aria-label="Move ${escapeHTML(product.name)} to cart"
                    >
                        <span aria-hidden="true">🛒</span>
                        Move to Cart
                    </button>

                    <a
                        href="product-details.html?id=${encodeURIComponent(product.id)}"
                        class="wishlist-view-btn"
                        aria-label="View ${escapeHTML(product.name)}"
                    >
                        View
                    </a>

                </div>

            </div>

        </article>
    `;

}

/* =========================================================
   EVENTS
========================================================= */

document.addEventListener(
    "click",
    event => {

        const wishlistButton =
            event.target.closest(
                ".wishlist-btn, .product-wishlist, [data-wishlist-id], [data-wishlist]"
            );

        if (wishlistButton) {

            event.preventDefault();
            event.stopPropagation();

            const productId =
                wishlistButton.dataset.productId ||
                wishlistButton.dataset.wishlistId ||
                wishlistButton.dataset.wishlist;

            if (productId) {
                toggleWishlist(
                    productId
                );
            }

            return;

        }

        const removeButton =
            event.target.closest(
                "[data-remove-wishlist]"
            );

        if (removeButton) {

            event.preventDefault();

            removeFromWishlist(
                removeButton.dataset.removeWishlist
            );

            return;

        }

        const moveButton =
            event.target.closest(
                "[data-move-cart]"
            );

        if (moveButton) {

            event.preventDefault();

            const product =
                findProduct(
                    moveButton.dataset.moveCart
                );

            if (product) {

                moveWishlistProductToCart(
                    product
                );

            }

            return;

        }

        const clearButton =
            event.target.closest(
                "#clear-wishlist"
            );

        if (clearButton) {

            event.preventDefault();

            clearWishlist();

        }

    }
);

/* =========================================================
   CLEAR
========================================================= */

function clearWishlist() {

    const wishlist =
        getWishlist();

    if (
        wishlist.length === 0
    ) {

        showWishlistToast(
            "Wishlist is already empty.",
            "info"
        );

        return false;

    }

    if (
        !persistWishlist([])
    ) {
        return false;
    }

    showWishlistToast(
        "Wishlist cleared.",
        "success"
    );

    updateWishlistUI();

    return true;
}

/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "wishlistUpdated",
    () => {
        updateWishlistUI();
    }
);

document.addEventListener(
    "cartUpdated",
    () => {
        updateWishlistUI();
    }
);

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateWishlistUI();

    }
);

/* =========================================================
   PUBLIC API
========================================================= */

<<<<<<< HEAD
/* =========================================================
   BACKEND SYNC
========================================================= */

const WishlistAPI = {

    async loadFromBackend() {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        try {
            const { ok, data } = await window.SCN.apiGetWishlist();
            if (!ok || !data.wishlist) return;
            const ids = data.wishlist
                .map(item => Number(item.productId || item.id))
                .filter(id => id > 0);
            if (ids.length > 0) {
                localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
                updateWishlistUI();
            }
        } catch { /* ignore */ }
    },

    async addItem(productId) {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        await window.SCN.apiAddToWishlist(productId).catch(() => {});
    },

    async removeItem(productId) {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        try {
            const { ok, data } = await window.SCN.apiGetWishlist();
            if (!ok || !data.wishlist) return;
            const item = data.wishlist.find(w => Number(w.productId) === Number(productId));
            if (item) await window.SCN.apiRemoveFromWishlist(item.id).catch(() => {});
        } catch { /* ignore */ }
    },

    async clear() {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        await window.SCN.apiClearWishlist().catch(() => {});
    }
};

document.addEventListener("DOMContentLoaded", () => {
    WishlistAPI.loadFromBackend();
});

/* Patch addToWishlist to also call backend */
const _origAdd = addToWishlist;
window.addToWishlist = function(productId) {
    const result = _origAdd(productId);
    if (result) WishlistAPI.addItem(productId);
    return result;
};

/* Patch removeFromWishlist to also call backend */
const _origRemove = removeFromWishlist;
window.removeFromWishlist = function(productId) {
    const result = _origRemove(productId);
    if (result) WishlistAPI.removeItem(productId);
    return result;
};

/* Patch clearWishlist to also call backend */
const _origClear = clearWishlist;
window.clearWishlist = function() {
    const result = _origClear();
    WishlistAPI.clear();
    return result;
};

window.WishlistAPI = WishlistAPI;
=======
window.getWishlist =
    getWishlist;
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

window.addToWishlist =
    addToWishlist;

window.removeFromWishlist =
    removeFromWishlist;

window.toggleWishlist =
    toggleWishlist;

window.isInWishlist =
    isInWishlist;

window.clearWishlist =
    clearWishlist;

window.updateWishlistUI =
    updateWishlistUI;

window.updateWishlistButtons =
    updateWishlistButtons;

window.moveWishlistProductToCart =
    moveWishlistProductToCart;

window.showWishlistToast =
    showWishlistToast;
