/* =========================================================
   SMART COMPUTER & NETWORK
   SHARED API UTILITY
   All backend communication goes through here.
========================================================= */

"use strict";

const API_BASE = "http://localhost:5000";
const TOKEN_KEY = "scn_auth_token";
const USER_KEY  = "scn_auth_user";

/* ── Token helpers ─────────────────────────────────────── */

function getToken() {
    try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

function getUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
}

function isLoggedIn() {
    return Boolean(getToken());
}

function logout() {
    try {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    } catch { /* ignore */ }
}

/* ── Core fetch wrapper ────────────────────────────────── */

async function apiFetch(endpoint, options = {}) {
    const token = getToken();
    const headers = new Headers(options.headers || {});

    if (!(options.body instanceof FormData)) {
        headers.set("Content-Type", "application/json");
    }
    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });

    if (res.status === 401) {
        logout();
    }

    let data = {};
    try { data = await res.json(); } catch { /* empty body */ }

    return { ok: res.ok, status: res.status, data };
}

/* ── Auth ──────────────────────────────────────────────── */

async function apiLogin(email, password) {
    return apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
    });
}

async function apiRegister(name, email, password) {
    return apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password })
    });
}

async function apiGetMe() {
    return apiFetch("/api/auth/me");
}

/* ── Products ──────────────────────────────────────────── */

async function apiGetProducts(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return apiFetch(`/api/products${qs ? "?" + qs : ""}`);
}

async function apiGetProduct(id) {
    return apiFetch(`/api/products/${id}`);
}

/* ── Cart ──────────────────────────────────────────────── */

async function apiGetCart() {
    return apiFetch("/api/cart");
}

async function apiAddToCart(productId, quantity = 1) {
    return apiFetch("/api/cart", {
        method: "POST",
        body: JSON.stringify({ productId, quantity })
    });
}

async function apiUpdateCartItem(cartItemId, quantity) {
    return apiFetch(`/api/cart/${cartItemId}`, {
        method: "PUT",
        body: JSON.stringify({ quantity })
    });
}

async function apiRemoveCartItem(cartItemId) {
    return apiFetch(`/api/cart/${cartItemId}`, { method: "DELETE" });
}

async function apiClearCart() {
    return apiFetch("/api/cart", { method: "DELETE" });
}

/* ── Wishlist ──────────────────────────────────────────── */

async function apiGetWishlist() {
    return apiFetch("/api/wishlist");
}

async function apiAddToWishlist(productId) {
    return apiFetch("/api/wishlist", {
        method: "POST",
        body: JSON.stringify({ productId })
    });
}

async function apiRemoveFromWishlist(wishlistItemId) {
    return apiFetch(`/api/wishlist/${wishlistItemId}`, { method: "DELETE" });
}

async function apiClearWishlist() {
    return apiFetch("/api/wishlist", { method: "DELETE" });
}

/* ── Orders ────────────────────────────────────────────── */

async function apiCreateOrder(orderData) {
    return apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify(orderData)
    });
}

async function apiGetMyOrders() {
    return apiFetch("/api/orders");
}

/* ── Navbar auth UI ────────────────────────────────────── */

function updateNavbarAuthUI() {
    const user = getUser();
    const accountLinks = document.querySelectorAll(".account-link");

    accountLinks.forEach(link => {
        const textEl = link.querySelector(".account-text");
        if (user) {
            link.href = "#";
            if (textEl) textEl.textContent = user.name.split(" ")[0];
            link.title = "Logout";
            link.onclick = (e) => {
                e.preventDefault();
                logout();
                window.location.href = "login.html";
            };
        } else {
            link.href = "login.html";
            if (textEl) textEl.textContent = "Account";
            link.onclick = null;
        }
    });
}

document.addEventListener("DOMContentLoaded", updateNavbarAuthUI);

/* ── Public API ────────────────────────────────────────── */

window.SCN = {
    getToken, getUser, isLoggedIn, logout,
    apiFetch,
    apiLogin, apiRegister, apiGetMe,
    apiGetProducts, apiGetProduct,
    apiGetCart, apiAddToCart, apiUpdateCartItem, apiRemoveCartItem, apiClearCart,
    apiGetWishlist, apiAddToWishlist, apiRemoveFromWishlist, apiClearWishlist,
    apiCreateOrder, apiGetMyOrders,
    updateNavbarAuthUI
};
