/* =========================================================
   SMART COMPUTER & NETWORK
   SHOPPING CART SYSTEM
   VANILLA JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   CART CONFIGURATION
========================================================= */

const CART_CONFIG = {

    storageKey: "smartComputerCart",

    currency: "₹",

    taxRate: 0.18,

    shippingFee: 80,

    freeShippingMinimum: 2000,

    maxQuantity: 10,

    discountRate: 0.10,

    discountMinimum: 5000

};


/* =========================================================
   CART STORAGE
========================================================= */

const Cart = {

    /* -----------------------------------------------------
       GET CART
    ----------------------------------------------------- */

    get() {

        try {

            const canonicalRaw =
                localStorage.getItem(
                    CART_CONFIG.storageKey
                );

            const legacyKeys = [
                "smartComputerNetworkCart",
                "cart"
            ];

            const sources = [];

            if (canonicalRaw) {
                sources.push({
                    key: CART_CONFIG.storageKey,
                    raw: canonicalRaw
                });
            }

            legacyKeys.forEach(key => {

                if (key === CART_CONFIG.storageKey) {
                    return;
                }

                const raw = localStorage.getItem(key);

                if (raw) {
                    sources.push({
                        key,
                        raw
                    });
                }

            });

            if (sources.length === 0) {
                return [];
            }

            const merged = new Map();

            sources.forEach(source => {

                let parsed;

                try {
                    parsed = JSON.parse(source.raw);
                } catch (error) {
                    console.warn(
                        `Ignoring invalid cart data in ${source.key}.`
                    );
                    return;
                }

                if (!Array.isArray(parsed)) {
                    return;
                }

                parsed.forEach(item => {

                    if (!item || typeof item !== "object") {
                        return;
                    }

                    const rawId =
                        item.id ??
                        item.productId;

                    const id = Number(rawId);

                    if (!Number.isInteger(id) || id <= 0) {
                        return;
                    }

                    let quantity =
                        Number(item.quantity);

                    if (!Number.isFinite(quantity) || quantity <= 0) {
                        quantity = 1;
                    }

                    quantity = Math.floor(quantity);

                    const existing =
                        merged.get(String(id));

                    if (existing) {

                        existing.quantity =
                            Math.min(
                                CART_CONFIG.maxQuantity,
                                existing.quantity + quantity
                            );

                        if (
                            item.name &&
                            item.name !== "Product"
                        ) {
                            existing.name =
                                item.name;
                        }

                        if (item.brand) {
                            existing.brand =
                                item.brand;
                        }

                        if (
                            Number(item.price) > 0
                        ) {
                            existing.price =
                                Number(item.price);
                        }

                        if (
                            item.image ||
                            item.img
                        ) {
                            existing.image =
                                item.image ||
                                item.img;
                        }

                        if (
                            Number(item.stock) > 0
                        ) {
                            existing.stock =
                                Number(item.stock);
                        }

                    } else {

                        merged.set(String(id), {
                            id,
                            name: item.name || "Product",
                            brand: item.brand || "",
                            price: Number(item.price) || 0,
                            image:
                                item.image ||
                                item.img ||
                                "",
                            stock:
                                Number(item.stock) > 0
                                    ? Number(item.stock)
                                    : CART_CONFIG.maxQuantity,
                            quantity: Math.min(
                                CART_CONFIG.maxQuantity,
                                quantity
                            )
                        });

                    }

                });

            });

            const cart = Array.from(merged.values());

            const needsMigration =
                sources.some(
                    source =>
                        source.key !== CART_CONFIG.storageKey
                );

            if (needsMigration) {

                try {

                    localStorage.setItem(
                        CART_CONFIG.storageKey,
                        JSON.stringify(cart)
                    );

                    legacyKeys.forEach(key => {

                        if (key !== CART_CONFIG.storageKey) {
                            localStorage.removeItem(key);
                        }

                    });

                } catch (error) {

                    console.error(
                        "Cart migration error:",
                        error
                    );

                }

            }

            return cart;

        } catch (error) {

            console.error(
                "Cart loading error:",
                error
            );

            return [];

        }

    },


    /* -----------------------------------------------------
       SAVE CART
    ----------------------------------------------------- */

    save(cart) {

        try {

            localStorage.setItem(
                CART_CONFIG.storageKey,
                JSON.stringify(cart)
            );

            this.updateUI();

            document.dispatchEvent(
                new CustomEvent("cartUpdated", {
                    detail: {
                        cart: cart
                    }
                })
            );

        } catch (error) {

            console.error(
                "Cart saving error:",
                error
            );

        }

    },


    /* -----------------------------------------------------
       ADD PRODUCT
    ----------------------------------------------------- */

    add(product, quantity = 1, options = {}) {

        if (!product || !product.id) {

            console.error(
                "Invalid product supplied to cart."
            );

            return false;

        }

        const notify =
            options.notify !== false;

        const cart = this.get();

        const productId = String(product.id);

        const stock =
            Number(product.stock);

        if (Number.isFinite(stock) && stock <= 0) {

            if (notify) {
                this.showNotification(
                    "This product is out of stock."
                );
            }

            return false;

        }

        const maxStock =
            Number.isFinite(stock) && stock > 0
                ? stock
                : CART_CONFIG.maxQuantity;

        const maxAllowed =
            Math.min(
                maxStock,
                CART_CONFIG.maxQuantity
            );

        let normalizedQuantity =
            Number(quantity);

        if (!Number.isFinite(normalizedQuantity)) {
            normalizedQuantity = 1;
        }

        normalizedQuantity =
            Math.max(
                1,
                Math.floor(normalizedQuantity)
            );

        const existingProduct =
            cart.find(
                item =>
                    String(item.id) === productId
            );

        if (existingProduct) {

            const currentQuantity =
                Number(existingProduct.quantity) || 0;

            if (currentQuantity >= maxAllowed) {

                if (notify) {
                    this.showNotification(
                        `Only ${maxAllowed} available.`
                    );
                }

                return false;

            }

            existingProduct.quantity =
                Math.min(
                    currentQuantity + normalizedQuantity,
                    maxAllowed
                );

            existingProduct.stock =
                maxStock;

        } else {

            const finalQuantity =
                Math.min(
                    normalizedQuantity,
                    maxAllowed
                );

            cart.push({

                id: product.id,

                name:
                    product.name || "Product",

                brand:
                    product.brand || "",

                price:
                    Number(product.price) || 0,

                image:
                    product.image ||
                    product.img ||
                    (
                        Array.isArray(product.images)
                            ? product.images[0]
                            : ""
                    ) ||
                    "",

                stock:
                    maxStock,

                quantity:
                    finalQuantity

            });

        }

        this.save(cart);

        if (notify) {
            this.showNotification(
                "Product added to cart."
            );
        }

        return true;

    },


    /* -----------------------------------------------------
       REMOVE PRODUCT
    ----------------------------------------------------- */

    remove(productId) {

        let cart = this.get();

        cart = cart.filter(
            item =>
                String(item.id) !== String(productId)
        );

        this.save(cart);

        this.showNotification(
            "Product removed from cart."
        );

    },


    /* -----------------------------------------------------
       CLEAR CART
    ----------------------------------------------------- */

    clear() {

        localStorage.removeItem(
            CART_CONFIG.storageKey
        );

        this.updateUI();

        this.showNotification(
            "Cart cleared."
        );

    },


    /* -----------------------------------------------------
       INCREASE QUANTITY
    ----------------------------------------------------- */

    increase(productId) {

        const cart = this.get();

        const product =
            cart.find(
                item =>
                    String(item.id) ===
                    String(productId)
            );


        if (!product) {
            return;
        }


        const stock =
            Number(product.stock) ||
            CART_CONFIG.maxQuantity;


        const maxAllowed =
            Math.min(
                stock,
                CART_CONFIG.maxQuantity
            );


        if (product.quantity >= maxAllowed) {

            this.showNotification(
                `Maximum quantity is ${maxAllowed}.`
            );

            return;

        }


        product.quantity += 1;

        this.save(cart);

    },


    /* -----------------------------------------------------
       DECREASE QUANTITY
    ----------------------------------------------------- */

    decrease(productId) {

        const cart = this.get();

        const product =
            cart.find(
                item =>
                    String(item.id) ===
                    String(productId)
            );


        if (!product) {
            return;
        }


        if (product.quantity <= 1) {

            this.remove(productId);

            return;

        }


        product.quantity -= 1;

        this.save(cart);

    },


    /* -----------------------------------------------------
       SET QUANTITY
    ----------------------------------------------------- */

    setQuantity(productId, quantity) {

        const cart = this.get();

        const product =
            cart.find(
                item =>
                    String(item.id) ===
                    String(productId)
            );


        if (!product) {
            return;
        }


        quantity = Number(quantity);


        if (!Number.isFinite(quantity)) {

            quantity = 1;

        }


        quantity = Math.floor(quantity);


        const stock =
            Number(product.stock) ||
            CART_CONFIG.maxQuantity;


        const maxAllowed =
            Math.min(
                stock,
                CART_CONFIG.maxQuantity
            );


        quantity =
            Math.max(
                1,
                Math.min(
                    quantity,
                    maxAllowed
                )
            );


        product.quantity = quantity;

        this.save(cart);

    },


    /* =====================================================
       CART CALCULATIONS
    ===================================================== */


    /* -----------------------------------------------------
       GET ITEM COUNT
    ----------------------------------------------------- */

    getItemCount() {

        return this.get().reduce(
            (total, item) => {

                return total +
                    Number(item.quantity || 0);

            },
            0
        );

    },


    /* -----------------------------------------------------
       GET SUBTOTAL
    ----------------------------------------------------- */

    getSubtotal() {

        return this.get().reduce(
            (total, item) => {

                return total +
                    (
                        Number(item.price || 0) *
                        Number(item.quantity || 0)
                    );

            },
            0
        );

    },


    /* -----------------------------------------------------
       GET DISCOUNT
    ----------------------------------------------------- */

    getDiscount(subtotal = this.getSubtotal()) {

        if (
            subtotal >=
            CART_CONFIG.discountMinimum
        ) {

            return (
                subtotal *
                CART_CONFIG.discountRate
            );

        }

        return 0;

    },


    /* -----------------------------------------------------
       GET SHIPPING
    ----------------------------------------------------- */

    getShipping(subtotal = this.getSubtotal()) {

        if (subtotal <= 0) {
            return 0;
        }

        if (
            subtotal >=
            CART_CONFIG.freeShippingMinimum
        ) {

            return 0;

        }

        return CART_CONFIG.shippingFee;

    },


    /* -----------------------------------------------------
       GET TAX
    ----------------------------------------------------- */

    getTax(
        subtotal = this.getSubtotal(),
        discount = this.getDiscount(subtotal)
    ) {

        const taxableAmount =
            Math.max(
                0,
                subtotal - discount
            );


        return (
            taxableAmount *
            CART_CONFIG.taxRate
        );

    },


    /* -----------------------------------------------------
       GET TOTAL
    ----------------------------------------------------- */

    getTotal() {

        const subtotal =
            this.getSubtotal();

        const discount =
            this.getDiscount(subtotal);

        const shipping =
            this.getShipping(subtotal);

        const tax =
            this.getTax(
                subtotal,
                discount
            );


        return (
            subtotal -
            discount +
            shipping +
            tax
        );

    },


    /* =====================================================
       UI
    ===================================================== */


    /* -----------------------------------------------------
       FORMAT CURRENCY
    ----------------------------------------------------- */

    formatCurrency(amount) {

        amount = Number(amount) || 0;

        return (
            CART_CONFIG.currency +
            amount.toLocaleString(
                "en-IN",
                {
                    maximumFractionDigits: 2
                }
            )
        );

    },


    /* -----------------------------------------------------
       UPDATE CART COUNT
    ----------------------------------------------------- */

    updateCartCount() {

        const count =
            this.getItemCount();


        document
            .querySelectorAll(
                "[data-cart-count]"
            )
            .forEach(element => {

                element.textContent = count;

            });

    },


    /* -----------------------------------------------------
       RENDER CART PAGE
    ----------------------------------------------------- */

    render() {

        const cartItemsContainer =
            document.getElementById(
                "cartItems"
            );


        if (!cartItemsContainer) {
            return;
        }


        const cart =
            this.get();


        const emptyCart =
            document.getElementById(
                "emptyCart"
            );

        const cartContent =
            document.getElementById(
                "cartContent"
            );


        if (cart.length === 0) {

            if (emptyCart) {
                emptyCart.classList.add(
                    "active"
                );
            }

            if (cartContent) {
                cartContent.style.display =
                    "none";
            }

            cartItemsContainer.innerHTML =
                "";

            this.updateSummary();

            return;

        }


        if (emptyCart) {
            emptyCart.classList.remove(
                "active"
            );
        }


        if (cartContent) {
            cartContent.style.display =
                "grid";
        }


        cartItemsContainer.innerHTML =
            cart.map(
                item => this.createCartItem(item)
            ).join("");


        this.updateSummary();

    },


    /* -----------------------------------------------------
       CREATE CART ITEM
    ----------------------------------------------------- */

    createCartItem(item) {

        const price =
            Number(item.price) || 0;

        const quantity =
            Number(item.quantity) || 1;

        const total =
            price * quantity;


        return `

            <article
                class="cart-item"
                data-product-id="${this.escapeHTML(item.id)}"
            >

                <div class="cart-item-image">

                    <img
                        src="${this.escapeHTML(item.image)}"
                        alt="${this.escapeHTML(item.name)}"
                        loading="lazy"
                        onerror="
                            this.src='assets/images/product-placeholder.png';
                        "
                    >

                </div>


                <div class="cart-item-info">

                    <div class="cart-item-brand">
                        ${this.escapeHTML(item.brand)}
                    </div>


                    <h3 class="cart-item-name">

                        ${this.escapeHTML(item.name)}

                    </h3>


                    <div class="cart-item-price">

                        ${this.formatCurrency(price)}

                    </div>


                    <div class="cart-item-stock in-stock">

                        In Stock

                    </div>


                    <div class="cart-item-controls">

                        <div class="quantity-control">

                            <button
                                type="button"
                                class="quantity-btn"
                                data-action="decrease"
                                data-id="${this.escapeHTML(item.id)}"
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>


                            <span class="quantity-value">

                                ${quantity}

                            </span>


                            <button
                                type="button"
                                class="quantity-btn"
                                data-action="increase"
                                data-id="${this.escapeHTML(item.id)}"
                                aria-label="Increase quantity"
                            >
                                +
                            </button>

                        </div>

                    </div>

                </div>


                <div class="cart-item-right">

                    <strong class="cart-item-total">

                        ${this.formatCurrency(total)}

                    </strong>


                    <button
                        type="button"
                        class="remove-cart-item"
                        data-action="remove"
                        data-id="${this.escapeHTML(item.id)}"
                    >

                        Remove

                    </button>

                </div>

            </article>

        `;

    },


    /* -----------------------------------------------------
       UPDATE SUMMARY
    ----------------------------------------------------- */

    updateSummary() {

        const subtotal =
            this.getSubtotal();

        const discount =
            this.getDiscount(subtotal);

        const shipping =
            this.getShipping(subtotal);

        const tax =
            this.getTax(
                subtotal,
                discount
            );

        const grandTotal =
            subtotal -
            discount +
            shipping +
            tax;


        this.setText(
            "cartSubtotal",
            this.formatCurrency(subtotal)
        );


        this.setText(
            "cartDiscount",
            "- " +
            this.formatCurrency(discount)
        );


        this.setText(
            "cartShipping",
            shipping === 0 && subtotal > 0
                ? "FREE"
                : this.formatCurrency(shipping)
        );


        this.setText(
            "cartTax",
            this.formatCurrency(tax)
        );


        this.setText(
            "cartGrandTotal",
            this.formatCurrency(grandTotal)
        );


        this.setText(
            "cartItemsCount",
            `(${this.getItemCount()})`
        );


        const shippingMessage =
            document.getElementById(
                "freeShippingMessage"
            );


        if (shippingMessage) {

            if (subtotal === 0) {

                shippingMessage.textContent =
                    "Add products to calculate shipping.";

            }

            else if (
                subtotal >=
                CART_CONFIG.freeShippingMinimum
            ) {

                shippingMessage.textContent =
                    "🎉 You unlocked FREE shipping!";

            }

            else {

                const remaining =
                    CART_CONFIG.freeShippingMinimum -
                    subtotal;


                shippingMessage.textContent =
                    `Add ${this.formatCurrency(
                        remaining
                    )} more to get FREE shipping.`;

            }

        }


        const checkoutButton =
            document.getElementById(
                "checkoutBtn"
            );


        if (checkoutButton) {

            checkoutButton.disabled =
                this.get().length === 0;

        }

    },


    /* -----------------------------------------------------
       UPDATE EVERYTHING
    ----------------------------------------------------- */

    updateUI() {

        this.updateCartCount();

        this.render();

    },


    /* -----------------------------------------------------
       SET TEXT
    ----------------------------------------------------- */

    setText(id, value) {

        const element =
            document.getElementById(id);

        if (element) {

            element.textContent =
                value;

        }

    },


    /* =====================================================
       NOTIFICATION
    ===================================================== */


    showNotification(message) {

        let notification =
            document.getElementById(
                "cartNotification"
            );


        if (!notification) {

            notification =
                document.createElement(
                    "div"
                );

            notification.id =
                "cartNotification";

            notification.style.position =
                "fixed";

            notification.style.right =
                "20px";

            notification.style.bottom =
                "20px";

            notification.style.zIndex =
                "99999";

            notification.style.padding =
                "14px 18px";

            notification.style.borderRadius =
                "8px";

            notification.style.background =
                "#111827";

            notification.style.color =
                "#ffffff";

            notification.style.fontSize =
                "14px";

            notification.style.fontWeight =
                "600";

            notification.style.boxShadow =
                "0 10px 30px rgba(0,0,0,0.3)";

            notification.style.transition =
                "opacity 0.25s ease";

            document.body.appendChild(
                notification
            );

        }


        notification.textContent =
            message;

        notification.style.opacity =
            "1";


        clearTimeout(
            notification._timer
        );


        notification._timer =
            setTimeout(
                () => {

                    notification.style.opacity =
                        "0";

                },
                2000
            );

    },


    /* =====================================================
       SECURITY
    ===================================================== */

    escapeHTML(value) {

        return String(value)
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

};


/* =========================================================
   CART EVENT HANDLING
========================================================= */


/* ---------------------------------------------------------
   QUANTITY / REMOVE BUTTONS
--------------------------------------------------------- */

document.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "[data-action]"
            );


        if (!button) {
            return;
        }


        const action =
            button.dataset.action;

        const productId =
            button.dataset.id;


        if (!productId) {
            return;
        }


        switch (action) {

            case "increase":

                Cart.increase(
                    productId
                );

                break;


            case "decrease":

                Cart.decrease(
                    productId
                );

                break;


            case "remove":

                Cart.remove(
                    productId
                );

                break;

        }

    }
);


/* =========================================================
   CLEAR CART
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const clearButton =
            document.getElementById(
                "clearCartBtn"
            );


        if (clearButton) {

            clearButton.addEventListener(
                "click",
                () => {

                    const cart =
                        Cart.get();


                    if (
                        cart.length === 0
                    ) {

                        return;

                    }


                    const confirmed =
                        window.confirm(
                            "Are you sure you want to clear your cart?"
                        );


                    if (confirmed) {

                        Cart.clear();

                    }

                }
            );

        }

    }
);


/* =========================================================
   CHECKOUT
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const checkoutButton =
            document.getElementById(
                "checkoutBtn"
            );


        if (checkoutButton) {

            checkoutButton.addEventListener(
                "click",
                () => {

                    const cart =
                        Cart.get();


                    if (
                        cart.length === 0
                    ) {

                        Cart.showNotification(
                            "Your cart is empty."
                        );

                        return;

                    }


<<<<<<< HEAD
                    window.location.href = "checkout.html";
=======
                    /*
                     * Checkout system will be
                     * implemented in a future section.
                     */

                    Cart.showNotification(
                        "Checkout system coming soon."
                    );
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

                }
            );

        }

    }
);


/* =========================================================
   INITIALIZE CART
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        Cart.updateUI();

    }
);


/* =========================================================
<<<<<<< HEAD
   BACKEND SYNC
   When user is logged in, mirror cart operations to the API.
========================================================= */

const CartAPI = {

    /* Sync local cart to backend on login */
    async syncToBackend() {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        const localCart = Cart.get();
        for (const item of localCart) {
            await window.SCN.apiAddToCart(item.id, item.quantity).catch(() => {});
        }
    },

    /* Load backend cart and merge into localStorage */
    async loadFromBackend() {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        try {
            const { ok, data } = await window.SCN.apiGetCart();
            if (!ok || !data.cart) return;
            const backendCart = data.cart.map(item => ({
                id: item.productId,
                name: item.Product ? item.Product.name : (item.name || "Product"),
                brand: "",
                price: item.Product ? Number(item.Product.price) : 0,
                image: item.Product ? (item.Product.image || "") : "",
                stock: item.Product ? Number(item.Product.stock) : 10,
                quantity: item.quantity,
                _cartItemId: item.id
            }));
            if (backendCart.length > 0) {
                localStorage.setItem(CART_CONFIG.storageKey, JSON.stringify(backendCart));
                Cart.updateUI();
            }
        } catch { /* ignore */ }
    },

    async addItem(productId, quantity) {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        await window.SCN.apiAddToCart(productId, quantity).catch(() => {});
    },

    async removeItem(cartItemId) {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        await window.SCN.apiRemoveCartItem(cartItemId).catch(() => {});
    },

    async clear() {
        if (!window.SCN || !window.SCN.isLoggedIn()) return;
        await window.SCN.apiClearCart().catch(() => {});
    }
};

/* Load backend cart on page load if logged in */
document.addEventListener("DOMContentLoaded", () => {
    CartAPI.loadFromBackend();
});

/* Patch Cart.add to also call backend */
const _originalAdd = Cart.add.bind(Cart);
Cart.add = function(product, quantity, options) {
    const result = _originalAdd(product, quantity, options);
    if (result) CartAPI.addItem(product.id, quantity || 1);
    return result;
};

/* Patch Cart.clear to also call backend */
const _originalClear = Cart.clear.bind(Cart);
Cart.clear = function() {
    _originalClear();
    CartAPI.clear();
};

/* =========================================================
   GLOBAL ACCESS
========================================================= */

window.Cart = Cart;
window.CartAPI = CartAPI;
=======
   GLOBAL ACCESS
========================================================= */

window.Cart = Cart;
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
