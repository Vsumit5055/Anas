/* =========================================================
   SMART COMPUTER & NETWORK
   CHECKOUT PAGE
   VANILLA JAVASCRIPT

   FRONTEND ONLY
========================================================= */

"use strict";


/* =========================================================
   CONFIGURATION
========================================================= */

const CHECKOUT_CONFIG = {

    TAX_RATE: 0.18,

    FREE_SHIPPING_LIMIT: 999,

    DEFAULT_SHIPPING: 0,

    EXPRESS_SHIPPING: 149,

    PRIORITY_SHIPPING: 299,

    CART_KEYS: [
        "cart",
        "shoppingCart",
        "smartComputerCart"
    ],

    DISCOUNT_KEYS: [
        "discount",
        "cartDiscount",
        "couponDiscount"
    ]

};


/* =========================================================
   DOM ELEMENTS
========================================================= */

const checkoutForm =
    document.getElementById("checkoutForm");

const summaryItems =
    document.getElementById("summaryItems");

const summaryCartCount =
    document.getElementById("summaryCartCount");

const subtotalElement =
    document.getElementById("subtotal");

const shippingElement =
    document.getElementById("shipping");

const taxElement =
    document.getElementById("tax");

const discountElement =
    document.getElementById("discount");

const discountRow =
    document.getElementById("discountRow");

const grandTotalElement =
    document.getElementById("grandTotal");

const mobileOrderTotal =
    document.getElementById("mobileOrderTotal");

const sidebarOrderTotal =
    document.getElementById("sidebarOrderTotal");

const sidebarPlaceOrder =
    document.getElementById("sidebarPlaceOrder");

const successModal =
    document.getElementById("successModal");

const closeSuccessModal =
    document.getElementById("closeSuccessModal");

const generatedOrderNumber =
    document.getElementById("generatedOrderNumber");


/* =========================================================
   STATE
========================================================= */

let cartItems = [];

let currentDiscount = 0;

let currentShipping = 0;

let currentSubtotal = 0;

let currentTax = 0;

let currentGrandTotal = 0;


/* =========================================================
   FORMAT CURRENCY
========================================================= */

function formatCurrency(amount) {

    const numericAmount =
        Number(amount) || 0;

    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(numericAmount);

}


/* =========================================================
   GET CART FROM LOCAL STORAGE
========================================================= */

function getCartFromStorage() {

    for (
        const key of CHECKOUT_CONFIG.CART_KEYS
    ) {

        const storedCart =
            localStorage.getItem(key);

        if (!storedCart) {
            continue;
        }

        try {

            const parsedCart =
                JSON.parse(storedCart);

            if (Array.isArray(parsedCart)) {
                return normalizeCart(parsedCart);
            }

            if (
                parsedCart &&
                Array.isArray(parsedCart.items)
            ) {
                return normalizeCart(
                    parsedCart.items
                );
            }

        } catch (error) {

            console.warn(
                `Unable to parse cart from ${key}`,
                error
            );

        }

    }

    return [];

}


/* =========================================================
   NORMALIZE CART
========================================================= */

function normalizeCart(items) {

    return items
        .map((item) => {

            const price =
                Number(
                    item.price ??
                    item.productPrice ??
                    item.amount ??
                    0
                );

            const quantity =
                Math.max(
                    1,
                    Number(
                        item.quantity ??
                        item.qty ??
                        1
                    )
                );

            return {

                id:
                    item.id ??
                    item.productId ??
                    item._id ??
                    Date.now(),

                name:
                    item.name ??
                    item.title ??
                    item.productName ??
                    "Product",

                price,

                quantity,

                image:
                    item.image ??
                    item.imageUrl ??
                    item.thumbnail ??
                    item.productImage ??
                    "",

                brand:
                    item.brand ??
                    "",

                category:
                    item.category ??
                    ""

            };

        })
        .filter(
            (item) =>
                item.price >= 0 &&
                item.quantity > 0
        );

}


/* =========================================================
   CALCULATE SUBTOTAL
========================================================= */

function calculateSubtotal() {

    return cartItems.reduce(
        (total, item) => {

            return total +
                (item.price * item.quantity);

        },
        0
    );

}


/* =========================================================
   GET STORED DISCOUNT
========================================================= */

function getStoredDiscount() {

    for (
        const key of CHECKOUT_CONFIG.DISCOUNT_KEYS
    ) {

        const storedValue =
            localStorage.getItem(key);

        if (!storedValue) {
            continue;
        }

        try {

            const parsed =
                JSON.parse(storedValue);

            if (
                typeof parsed === "number"
            ) {
                return Math.max(0, parsed);
            }

            if (
                parsed &&
                typeof parsed.amount === "number"
            ) {
                return Math.max(
                    0,
                    parsed.amount
                );
            }

            if (
                parsed &&
                typeof parsed.discount === "number"
            ) {
                return Math.max(
                    0,
                    parsed.discount
                );
            }

        } catch {

            const numericValue =
                Number(storedValue);

            if (!Number.isNaN(numericValue)) {

                return Math.max(
                    0,
                    numericValue
                );

            }

        }

    }

    return 0;

}


/* =========================================================
   GET SELECTED SHIPPING
========================================================= */

function getSelectedShipping() {

    const selectedDelivery =
        document.querySelector(
            'input[name="delivery"]:checked'
        );

    if (!selectedDelivery) {
        return 0;
    }

    const dataPrice =
        Number(
            selectedDelivery.dataset.price
        );

    if (!Number.isNaN(dataPrice)) {
        return dataPrice;
    }

    return 0;

}


/* =========================================================
   CALCULATE TOTALS
========================================================= */

function calculateTotals() {

    currentSubtotal =
        calculateSubtotal();

    currentDiscount =
        Math.min(
            getStoredDiscount(),
            currentSubtotal
        );

    currentShipping =
        getSelectedShipping();

    /*
        Tax is calculated after discount
        and before shipping.
    */

    const taxableAmount =
        Math.max(
            0,
            currentSubtotal -
            currentDiscount
        );

    currentTax =
        taxableAmount *
        CHECKOUT_CONFIG.TAX_RATE;

    currentGrandTotal =
        taxableAmount +
        currentTax +
        currentShipping;

}


/* =========================================================
   RENDER CART ITEMS
========================================================= */

function renderCartItems() {

    if (!summaryItems) {
        return;
    }

    if (!cartItems.length) {

        summaryItems.innerHTML = `

            <div class="empty-summary">

                <div class="empty-summary-icon">
                    🛒
                </div>

                <p>
                    Your cart is empty.
                </p>

                <a href="shop.html">
                    Continue Shopping
                </a>

            </div>

        `;

        return;
    }


    summaryItems.innerHTML =
        cartItems
            .map(
                (item) => {

                    const itemTotal =
                        item.price *
                        item.quantity;

                    const safeName =
                        escapeHTML(item.name);

                    const safeBrand =
                        escapeHTML(item.brand);


                    return `

                        <div
                            class="summary-item"
                            data-product-id="${escapeHTML(
                                String(item.id)
                            )}"
                        >

                            <div class="summary-item-image">

                                ${
                                    item.image
                                        ? `
                                            <img
                                                src="${escapeHTML(
                                                    item.image
                                                )}"
                                                alt="${safeName}"
                                                loading="lazy"
                                                onerror="
                                                    this.style.display='none';
                                                    this.nextElementSibling.style.display='block';
                                                "
                                            >

                                            <span
                                                class="fallback-image"
                                                style="display:none;"
                                            >
                                                🖥️
                                            </span>
                                        `
                                        : `
                                            <span class="fallback-image">
                                                🖥️
                                            </span>
                                        `
                                }

                            </div>


                            <div class="summary-item-info">

                                <div class="summary-item-name">
                                    ${safeName}
                                </div>

                                <div class="summary-item-meta">

                                    ${
                                        safeBrand
                                            ? `${safeBrand} • `
                                            : ""
                                    }

                                    Qty:
                                    ${item.quantity}

                                </div>

                            </div>


                            <div class="summary-item-price">
                                ${formatCurrency(itemTotal)}
                            </div>

                        </div>

                    `;

                }
            )
            .join("");

}


/* =========================================================
   UPDATE SUMMARY
========================================================= */

function updateSummary() {

    calculateTotals();

    renderCartItems();


    const totalQuantity =
        cartItems.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    if (summaryCartCount) {

        summaryCartCount.textContent =
            totalQuantity;

    }


    if (subtotalElement) {

        subtotalElement.textContent =
            formatCurrency(
                currentSubtotal
            );

    }


    if (shippingElement) {

        shippingElement.textContent =
            currentShipping === 0
                ? "FREE"
                : formatCurrency(
                    currentShipping
                );

    }


    if (taxElement) {

        taxElement.textContent =
            formatCurrency(
                currentTax
            );

    }


    if (discountElement) {

        discountElement.textContent =
            `-${formatCurrency(
                currentDiscount
            )}`;

    }


    if (discountRow) {

        discountRow.style.display =
            currentDiscount > 0
                ? "flex"
                : "none";

    }


    if (grandTotalElement) {

        grandTotalElement.textContent =
            formatCurrency(
                currentGrandTotal
            );

    }


    if (mobileOrderTotal) {

        mobileOrderTotal.textContent =
            formatCurrency(
                currentGrandTotal
            );

    }


    if (sidebarOrderTotal) {

        sidebarOrderTotal.textContent =
            formatCurrency(
                currentGrandTotal
            );

    }

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   FORM FIELD HELPERS
========================================================= */

function getField(id) {

    return document.getElementById(id);

}


function setFieldError(
    fieldId,
    errorId,
    message
) {

    const field =
        getField(fieldId);

    const error =
        getField(errorId);

    if (field) {

        const formGroup =
            field.closest(".form-group");

        if (formGroup) {
            formGroup.classList.add("error");
            formGroup.classList.remove("success");
        }

    }

    if (error) {
        error.textContent = message;
    }

}


function clearFieldError(
    fieldId,
    errorId
) {

    const field =
        getField(fieldId);

    const error =
        getField(errorId);

    if (field) {

        const formGroup =
            field.closest(".form-group");

        if (formGroup) {

            formGroup.classList.remove("error");

            if (field.value.trim()) {
                formGroup.classList.add("success");
            }

        }

    }

    if (error) {
        error.textContent = "";
    }

}


/* =========================================================
   VALIDATION HELPERS
========================================================= */

function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


function isValidPhone(phone) {

    return /^[6-9]\d{9}$/
        .test(phone);

}


function isValidPincode(pincode) {

    return /^[1-9][0-9]{5}$/
        .test(pincode);

}


/* =========================================================
   VALIDATE FIRST NAME
========================================================= */

function validateFirstName() {

    const field =
        getField("firstName");

    if (!field) {
        return false;
    }

    const value =
        field.value.trim();

    if (!value) {

        setFieldError(
            "firstName",
            "firstNameError",
            "First name is required."
        );

        return false;
    }


    if (value.length < 2) {

        setFieldError(
            "firstName",
            "firstNameError",
            "Enter a valid first name."
        );

        return false;
    }


    clearFieldError(
        "firstName",
        "firstNameError"
    );

    return true;

}


/* =========================================================
   VALIDATE LAST NAME
========================================================= */

function validateLastName() {

    const field =
        getField("lastName");

    if (!field) {
        return false;
    }

    const value =
        field.value.trim();

    if (!value) {

        setFieldError(
            "lastName",
            "lastNameError",
            "Last name is required."
        );

        return false;
    }


    if (value.length < 2) {

        setFieldError(
            "lastName",
            "lastNameError",
            "Enter a valid last name."
        );

        return false;
    }


    clearFieldError(
        "lastName",
        "lastNameError"
    );

    return true;

}


/* =========================================================
   VALIDATE EMAIL
========================================================= */

function validateEmail() {

    const field =
        getField("email");

    if (!field) {
        return false;
    }

    const value =
        field.value.trim();

    if (!value) {

        setFieldError(
            "email",
            "emailError",
            "Email address is required."
        );

        return false;
    }


    if (!isValidEmail(value)) {

        setFieldError(
            "email",
            "emailError",
            "Enter a valid email address."
        );

        return false;
    }


    clearFieldError(
        "email",
        "emailError"
    );

    return true;

}


/* =========================================================
   VALIDATE PHONE
========================================================= */

function validatePhone() {

    const field =
        getField("phone");

    if (!field) {
        return false;
    }

    const value =
        field.value.trim();

    if (!value) {

        setFieldError(
            "phone",
            "phoneError",
            "Phone number is required."
        );

        return false;
    }


    if (!isValidPhone(value)) {

        setFieldError(
            "phone",
            "phoneError",
            "Enter a valid 10-digit mobile number."
        );

        return false;
    }


    clearFieldError(
        "phone",
        "phoneError"
    );

    return true;

}


/* =========================================================
   VALIDATE ADDRESS
========================================================= */

function validateAddress() {

    const field =
        getField("address");

    if (!field) {
        return false;
    }

    const value =
        field.value.trim();

    if (!value) {

        setFieldError(
            "address",
            "addressError",
            "Delivery address is required."
        );

        return false;
    }


    if (value.length < 10) {

        setFieldError(
            "address",
            "addressError",
            "Please enter a complete address."
        );

        return false;
    }


    clearFieldError(
        "address",
        "addressError"
    );

    return true;

}


/* =========================================================
   VALIDATE CITY
========================================================= */

function validateCity() {

    const field =
        getField("city");

    if (!field) {
        return false;
    }

    const value =
        field.value.trim();

    if (!value) {

        setFieldError(
            "city",
            "cityError",
            "City is required."
        );

        return false;
    }


    if (value.length < 2) {

        setFieldError(
            "city",
            "cityError",
            "Enter a valid city."
        );

        return false;
    }


    clearFieldError(
        "city",
        "cityError"
    );

    return true;

}


/* =========================================================
   VALIDATE STATE
========================================================= */

function validateState() {

    const field =
        getField("state");

    if (!field) {
        return false;
    }

    if (!field.value) {

        setFieldError(
            "state",
            "stateError",
            "Please select your state."
        );

        return false;
    }


    clearFieldError(
        "state",
        "stateError"
    );

    return true;

}


/* =========================================================
   VALIDATE PINCODE
========================================================= */

function validatePincode() {

    const field =
        getField("pincode");

    if (!field) {
        return false;
    }

    const value =
        field.value.trim();

    if (!value) {

        setFieldError(
            "pincode",
            "pincodeError",
            "PIN code is required."
        );

        return false;
    }


    if (!isValidPincode(value)) {

        setFieldError(
            "pincode",
            "pincodeError",
            "Enter a valid 6-digit PIN code."
        );

        return false;
    }


    clearFieldError(
        "pincode",
        "pincodeError"
    );

    return true;

}


/* =========================================================
   VALIDATE TERMS
========================================================= */

function validateTerms() {

    const terms =
        getField("terms");

    const error =
        getField("termsError");

    if (!terms) {
        return false;
    }


    if (!terms.checked) {

        if (error) {

            error.textContent =
                "You must accept the Terms & Conditions.";

        }

        return false;
    }


    if (error) {
        error.textContent = "";
    }

    return true;

}


/* =========================================================
   VALIDATE COMPLETE FORM
========================================================= */

function validateForm() {

    const results = [

        validateFirstName(),

        validateLastName(),

        validateEmail(),

        validatePhone(),

        validateAddress(),

        validateCity(),

        validateState(),

        validatePincode(),

        validateTerms()

    ];


    if (!cartItems.length) {

        showToast(
            "Your cart is empty."
        );

        return false;

    }


    const isValid =
        results.every(Boolean);


    if (!isValid) {

        const firstError =
            document.querySelector(
                ".form-group.error input, " +
                ".form-group.error textarea, " +
                ".form-group.error select"
            );


        if (firstError) {

            firstError.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            setTimeout(
                () => firstError.focus(),
                300
            );

        }

    }


    return isValid;

}


/* =========================================================
   PAYMENT UI
========================================================= */

function setupPaymentMethods() {

    const paymentOptions =
        document.querySelectorAll(
            ".payment-option"
        );


    paymentOptions.forEach(
        (option) => {

            const input =
                option.querySelector(
                    'input[type="radio"]'
                );


            input.addEventListener(
                "change",
                () => {

                    paymentOptions.forEach(
                        (item) =>
                            item.classList.remove(
                                "selected"
                            )
                    );

                    option.classList.add(
                        "selected"
                    );

                }
            );

        }
    );

}


/* =========================================================
   DELIVERY UI
========================================================= */

function setupDeliveryMethods() {

    const deliveryOptions =
        document.querySelectorAll(
            ".delivery-option"
        );


    deliveryOptions.forEach(
        (option) => {

            const input =
                option.querySelector(
                    'input[type="radio"]'
                );


            input.addEventListener(
                "change",
                () => {

                    deliveryOptions.forEach(
                        (item) =>
                            item.classList.remove(
                                "selected"
                            )
                    );

                    option.classList.add(
                        "selected"
                    );

                    updateSummary();

                }
            );

        }
    );

}


/* =========================================================
   INPUT RESTRICTIONS
========================================================= */

function setupInputRestrictions() {

    const phone =
        getField("phone");

    const pincode =
        getField("pincode");


    if (phone) {

        phone.addEventListener(
            "input",
            () => {

                phone.value =
                    phone.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

            }
        );

    }


    if (pincode) {

        pincode.addEventListener(
            "input",
            () => {

                pincode.value =
                    pincode.value
                        .replace(/\D/g, "")
                        .slice(0, 6);

            }
        );

    }

}


/* =========================================================
   LIVE VALIDATION
========================================================= */

function setupLiveValidation() {

    const fields = [

        [
            "firstName",
            validateFirstName
        ],

        [
            "lastName",
            validateLastName
        ],

        [
            "email",
            validateEmail
        ],

        [
            "phone",
            validatePhone
        ],

        [
            "address",
            validateAddress
        ],

        [
            "city",
            validateCity
        ],

        [
            "state",
            validateState
        ],

        [
            "pincode",
            validatePincode
        ]

    ];


    fields.forEach(
        ([id, validator]) => {

            const field =
                getField(id);

            if (!field) {
                return;
            }


            field.addEventListener(
                "blur",
                validator
            );

        }
    );

}


/* =========================================================
   CREATE ORDER NUMBER
========================================================= */

function generateOrderNumber() {

    const timestamp =
        Date.now()
            .toString()
            .slice(-6);

    const random =
        Math.floor(
            100 +
            Math.random() * 900
        );


    return `SCN-${timestamp}${random}`;

}


/* =========================================================
   COLLECT ORDER DATA
========================================================= */

function collectOrderData() {

    const firstName =
        getField("firstName").value.trim();

    const lastName =
        getField("lastName").value.trim();

    const email =
        getField("email").value.trim();

    const phone =
        getField("phone").value.trim();

    const address =
        getField("address").value.trim();

    const city =
        getField("city").value.trim();

    const state =
        getField("state").value;

    const pincode =
        getField("pincode").value.trim();

    const saveAddress =
        getField("saveAddress").checked;

    const terms =
        getField("terms").checked;


    const delivery =
        document.querySelector(
            'input[name="delivery"]:checked'
        );


    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    return {

        orderNumber:
            generateOrderNumber(),

        createdAt:
            new Date().toISOString(),

        customer: {

            firstName,

            lastName,

            fullName:
                `${firstName} ${lastName}`,

            email,

            phone

        },

        shippingAddress: {

            address,

            city,

            state,

            pincode

        },

        deliveryMethod:
            delivery
                ? delivery.value
                : "standard",

        paymentMethod:
            payment
                ? payment.value
                : "cod",

        items:
            cartItems.map(
                (item) => ({
                    ...item
                })
            ),

        pricing: {

            subtotal:
                currentSubtotal,

            shipping:
                currentShipping,

            tax:
                currentTax,

            discount:
                currentDiscount,

            grandTotal:
                currentGrandTotal

        },

        saveAddress,

        termsAccepted:
            terms

    };

}


/* =========================================================
   SAVE ADDRESS
========================================================= */

function saveCustomerAddress(order) {

    if (!order.saveAddress) {
        return;
    }


    const addressData = {

        firstName:
            order.customer.firstName,

        lastName:
            order.customer.lastName,

        phone:
            order.customer.phone,

        address:
            order.shippingAddress.address,

        city:
            order.shippingAddress.city,

        state:
            order.shippingAddress.state,

        pincode:
            order.shippingAddress.pincode

    };


    localStorage.setItem(
        "savedCheckoutAddress",
        JSON.stringify(addressData)
    );

}


/* =========================================================
   LOAD SAVED ADDRESS
========================================================= */

function loadSavedAddress() {

    const stored =
        localStorage.getItem(
            "savedCheckoutAddress"
        );


    if (!stored) {
        return;
    }


    try {

        const address =
            JSON.parse(stored);


        const fields = {

            firstName:
                address.firstName,

            lastName:
                address.lastName,

            phone:
                address.phone,

            address:
                address.address,

            city:
                address.city,

            state:
                address.state,

            pincode:
                address.pincode

        };


        Object.entries(fields)
            .forEach(
                ([id, value]) => {

                    const field =
                        getField(id);

                    if (
                        field &&
                        value !== undefined
                    ) {
                        field.value = value;
                    }

                }
            );


        const saveAddress =
            getField("saveAddress");

        if (saveAddress) {
            saveAddress.checked = true;
        }


    } catch (error) {

        console.warn(
            "Unable to load saved address.",
            error
        );

    }

}


/* =========================================================
   SHOW SUCCESS MODAL
========================================================= */

function showSuccessModal(orderNumber) {

    if (!successModal) {
        return;
    }


    if (generatedOrderNumber) {

        generatedOrderNumber.textContent =
            orderNumber;

    }


    successModal.classList.add(
        "active"
    );

    successModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE SUCCESS MODAL
========================================================= */

function closeModal() {

    if (!successModal) {
        return;
    }


    successModal.classList.remove(
        "active"
    );

    successModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";

}


/* =========================================================
   CLEAR CART
========================================================= */

function clearCartStorage() {

    CHECKOUT_CONFIG.CART_KEYS.forEach(
        (key) => {

            localStorage.removeItem(key);

        }
    );

}


/* =========================================================
   SAVE ORDER FRONTEND ONLY
========================================================= */

function saveFrontendOrder(order) {

    const existingOrders =
        JSON.parse(
            localStorage.getItem(
                "smartComputerOrders"
            ) || "[]"
        );


    existingOrders.unshift(order);


    /*
        Keep only latest 20 orders
        for frontend demo storage.
    */

    const limitedOrders =
        existingOrders.slice(0, 20);


    localStorage.setItem(
        "smartComputerOrders",
        JSON.stringify(
            limitedOrders
        )
    );

}


/* =========================================================
<<<<<<< HEAD
   PLACE ORDER — BACKEND CONNECTED
========================================================= */

async function placeOrder() {
=======
   PLACE ORDER
========================================================= */

function placeOrder() {
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

    if (!validateForm()) {
        return;
    }

<<<<<<< HEAD
    const order = collectOrderData();

    saveCustomerAddress(order);

    /* Try backend first if user is logged in */
    if (window.SCN && window.SCN.isLoggedIn()) {

        const submitBtn = document.querySelector(".checkout-submit, #sidebarPlaceOrder, [type='submit']");
        if (submitBtn) submitBtn.disabled = true;

        try {
            const payload = {
                items: order.items.map(item => ({
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price
                })),
                shippingAddress: {
                    name: order.customer.fullName,
                    phone: order.customer.phone,
                    email: order.customer.email,
                    address: order.shippingAddress.address,
                    city: order.shippingAddress.city,
                    state: order.shippingAddress.state,
                    pincode: order.shippingAddress.pincode
                },
                paymentMethod: order.paymentMethod,
                deliveryMethod: order.deliveryMethod,
                subtotal: order.pricing.subtotal,
                tax: order.pricing.tax,
                shipping: order.pricing.shipping,
                discount: order.pricing.discount,
                total: order.pricing.grandTotal
            };

            const { ok, data } = await window.SCN.apiCreateOrder(payload);

            if (ok) {
                /* Clear backend cart too */
                if (window.SCN) await window.SCN.apiClearCart().catch(() => {});
                clearCartStorage();
                const orderNum = (data.order && data.order.id)
                    ? `SCN-${data.order.id}`
                    : order.orderNumber;
                showSuccessModal(orderNum);
                return;
            }

            /* Backend returned error — fall through to frontend save */
            showToast(data.message || "Order could not be saved to server. Saved locally.");

        } catch {
            showToast("Server unavailable. Order saved locally.");
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    }

    /* Fallback: save locally */
    saveFrontendOrder(order);
    clearCartStorage();
    showSuccessModal(order.orderNumber);
=======

    const order =
        collectOrderData();


    saveCustomerAddress(
        order
    );


    saveFrontendOrder(
        order
    );


    /*
        FRONTEND ONLY:
        No backend request.
        No real payment.
    */


    clearCartStorage();


    showSuccessModal(
        order.orderNumber
    );

>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
}


/* =========================================================
   TOAST
========================================================= */

function showToast(message) {

    let toast =
        document.getElementById(
            "checkoutToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.id =
            "checkoutToast";


        toast.style.position =
            "fixed";

        toast.style.left =
            "50%";

        toast.style.bottom =
            "25px";

        toast.style.transform =
            "translateX(-50%)";

        toast.style.zIndex =
            "2000";

        toast.style.padding =
            "12px 18px";

        toast.style.borderRadius =
            "10px";

        toast.style.background =
            "#ffffff";

        toast.style.color =
            "#080a0f";

        toast.style.fontSize =
            "12px";

        toast.style.fontWeight =
            "800";

        toast.style.boxShadow =
            "0 15px 40px rgba(0,0,0,.4)";


        document.body.appendChild(
            toast
        );

    }


    toast.textContent =
        message;


    toast.style.opacity =
        "1";


    clearTimeout(
        toast.hideTimer
    );


    toast.hideTimer =
        setTimeout(
            () => {

                toast.style.opacity =
                    "0";

            },
            2500
        );

}


/* =========================================================
   SUBMIT
========================================================= */

function handleFormSubmit(event) {

    event.preventDefault();

    placeOrder();

}


/* =========================================================
   SIDEBAR BUTTON
========================================================= */

function setupSidebarButton() {

    if (!sidebarPlaceOrder) {
        return;
    }


    sidebarPlaceOrder.addEventListener(
        "click",
        () => {

            if (checkoutForm) {

                checkoutForm.requestSubmit();

            }

        }
    );

}


/* =========================================================
   MODAL EVENTS
========================================================= */

function setupModalEvents() {

    if (closeSuccessModal) {

        closeSuccessModal.addEventListener(
            "click",
            closeModal
        );

    }


    if (successModal) {

        successModal.addEventListener(
            "click",
            (event) => {

                if (
                    event.target.classList.contains(
                        "success-overlay"
                    )
                ) {

                    closeModal();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                successModal &&
                successModal.classList.contains(
                    "active"
                )
            ) {

                closeModal();

            }

        }
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

function initializeCheckout() {

    cartItems =
        getCartFromStorage();


    loadSavedAddress();


    setupPaymentMethods();

    setupDeliveryMethods();

    setupInputRestrictions();

    setupLiveValidation();

    setupSidebarButton();

    setupModalEvents();


    if (checkoutForm) {

        checkoutForm.addEventListener(
            "submit",
            handleFormSubmit
        );

    }


    updateSummary();

}


/* =========================================================
   START
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeCheckout
);