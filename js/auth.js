<<<<<<< HEAD
﻿/* =========================================================
=======
/* =========================================================
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
   SMART COMPUTER & NETWORK
   AUTHENTICATION UI
   LOGIN + REGISTER + FORGOT PASSWORD

   FRONTEND ONLY
   No Backend API
========================================================= */

"use strict";


/* =========================================================
   HELPERS
========================================================= */

const getElement = (id) => {
    return document.getElementById(id);
};


const showMessage = (message, type = "error") => {

    const messageBox = getElement("authMessage");

    if (!messageBox) {
        return;
    }

    const icon = type === "success"
        ? "fa-circle-check"
        : "fa-circle-exclamation";

    messageBox.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <span>${message}</span>
    `;

    messageBox.className = `auth-message show ${type}`;
};


const clearMessage = () => {

    const messageBox = getElement("authMessage");

    if (!messageBox) {
        return;
    }

    messageBox.innerHTML = "";
    messageBox.className = "auth-message";
};


const setFieldError = (inputId, errorId, message) => {

    const input = getElement(inputId);
    const error = getElement(errorId);

    if (!input || !error) {
        return;
    }

    error.textContent = message;

    const wrapper = input.closest(".input-wrapper");

    if (wrapper) {
        wrapper.classList.toggle("error", Boolean(message));
        wrapper.classList.remove("success");
    }
};


const setFieldSuccess = (inputId, errorId) => {

    const input = getElement(inputId);
    const error = getElement(errorId);

    if (!input || !error) {
        return;
    }

    error.textContent = "";

    const wrapper = input.closest(".input-wrapper");

    if (wrapper) {
        wrapper.classList.remove("error");
        wrapper.classList.add("success");
    }
};


const clearFieldState = (inputId, errorId) => {

    const input = getElement(inputId);
    const error = getElement(errorId);

    if (!input) {
        return;
    }

    if (error) {
        error.textContent = "";
    }

    const wrapper = input.closest(".input-wrapper");

    if (wrapper) {
        wrapper.classList.remove(
            "error",
            "success"
        );
    }
};


/* =========================================================
   EMAIL VALIDATION
========================================================= */

const isValidEmail = (email) => {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(email);
};


/* =========================================================
   PASSWORD VALIDATION
========================================================= */

const isValidPassword = (password) => {

    return (
        password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /\d/.test(password)
    );
};


/* =========================================================
   PASSWORD STRENGTH
========================================================= */

const calculatePasswordStrength = (password) => {

    if (!password) {
        return {
            score: 0,
            text: "Enter a password"
        };
    }


    let score = 0;


    if (password.length >= 8) {
        score++;
    }


    if (password.length >= 12) {
        score++;
    }


    if (/[A-Z]/.test(password)) {
        score++;
    }


    if (/[a-z]/.test(password)) {
        score++;
    }


    if (/\d/.test(password)) {
        score++;
    }


    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }


    if (score <= 2) {

        return {
            score,
            text: "Weak"
        };

    }


    if (score <= 4) {

        return {
            score,
            text: "Medium"
        };

    }


    return {
        score,
        text: "Strong"
    };
};


const updatePasswordStrength = (password) => {

    const progress = getElement("strengthProgress");
    const text = getElement("strengthText");

    if (!progress || !text) {
        return;
    }


    const result =
        calculatePasswordStrength(password);


    const percentage =
        Math.min(
            (result.score / 6) * 100,
            100
        );


    progress.style.width =
        `${percentage}%`;


    text.textContent =
        result.text;


    if (!password) {

        progress.style.background =
            "#64748b";

        text.style.color =
            "#64748b";

        return;
    }


    if (result.score <= 2) {

        progress.style.background =
            "#ef4444";

        text.style.color =
            "#f87171";

    } else if (result.score <= 4) {

        progress.style.background =
            "#f59e0b";

        text.style.color =
            "#fbbf24";

    } else {

        progress.style.background =
            "#22c55e";

        text.style.color =
            "#4ade80";
    }
};


/* =========================================================
   PASSWORD VISIBILITY
========================================================= */

const setupPasswordToggles = () => {

    const toggles =
        document.querySelectorAll(
            "[data-password-toggle]"
        );


    toggles.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const inputId =
                    button.dataset.passwordToggle;

                const input =
                    getElement(inputId);

                if (!input) {
                    return;
                }


                const icon =
                    button.querySelector("i");


                if (input.type === "password") {

                    input.type = "text";

                    button.setAttribute(
                        "aria-label",
                        "Hide password"
                    );

                    if (icon) {

                        icon.classList.remove(
                            "fa-eye"
                        );

                        icon.classList.add(
                            "fa-eye-slash"
                        );
                    }

                } else {

                    input.type = "password";

                    button.setAttribute(
                        "aria-label",
                        "Show password"
                    );

                    if (icon) {

                        icon.classList.remove(
                            "fa-eye-slash"
                        );

                        icon.classList.add(
                            "fa-eye"
                        );
                    }
                }

            }
        );

    });

};


<<<<<<< HEAD

/* =========================================================
   STEP 21 — AUTHENTICATION API
========================================================= */

const API_BASE_URL = "http://localhost:5000";

const AUTH_TOKEN_KEY = "scn_auth_token";
const AUTH_USER_KEY = "scn_auth_user";


/* =========================================================
   TOKEN MANAGEMENT
========================================================= */

const getAuthToken = () => {

    try {
        return localStorage.getItem(AUTH_TOKEN_KEY);
    } catch (error) {
        return null;
    }
};


const setAuthToken = (token) => {

    if (!token) {
        return false;
    }

    try {

        localStorage.setItem(
            AUTH_TOKEN_KEY,
            token
        );

        return true;

    } catch (error) {

        console.error(
            "Unable to store authentication token."
        );

        return false;
    }
};


const removeAuthToken = () => {

    try {

        localStorage.removeItem(
            AUTH_TOKEN_KEY
        );

    } catch (error) {

        console.error(
            "Unable to remove authentication token."
        );
    }
};


const getStoredUser = () => {

    try {

        const rawUser =
            localStorage.getItem(
                AUTH_USER_KEY
            );

        if (!rawUser) {
            return null;
        }

        return JSON.parse(rawUser);

    } catch (error) {

        return null;
    }
};


const setStoredUser = (user) => {

    if (!user) {
        return false;
    }

    try {

        localStorage.setItem(
            AUTH_USER_KEY,
            JSON.stringify(user)
        );

        return true;

    } catch (error) {

        console.error(
            "Unable to store user information."
        );

        return false;
    }
};


const removeStoredUser = () => {

    try {

        localStorage.removeItem(
            AUTH_USER_KEY
        );

    } catch (error) {

        console.error(
            "Unable to remove stored user information."
        );
    }
};


const clearAuthState = () => {

    removeAuthToken();
    removeStoredUser();
};


const isAuthenticated = () => {

    return Boolean(
        getAuthToken()
    );
};


const isAdmin = () => {

    const user =
        getStoredUser();

    return Boolean(
        user &&
        user.role === "admin"
    );
};


/* =========================================================
   API RESPONSE PARSER
========================================================= */

const parseApiResponse = async (response) => {

    const contentType =
        response.headers.get(
            "content-type"
        ) || "";

    if (
        contentType.includes(
            "application/json"
        )
    ) {

        return await response.json();
    }

    return {};
};


/* =========================================================
   AUTHENTICATED FETCH
========================================================= */

const authenticatedFetch = async (
    endpoint,
    options = {}
) => {

    const token =
        getAuthToken();

    const headers =
        new Headers(
            options.headers || {}
        );

    if (
        !(options.body instanceof FormData)
    ) {

        headers.set(
            "Content-Type",
            "application/json"
        );
    }

    if (token) {

        headers.set(
            "Authorization",
            `Bearer ${token}`
        );
    }

    const response =
        await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                ...options,
                headers
            }
        );

    if (response.status === 401) {

        clearAuthState();
    }

    return response;
};


/* =========================================================
   CURRENT USER
========================================================= */

const getCurrentUser = async () => {

    const token =
        getAuthToken();

    if (!token) {
        return null;
    }

    try {

        const response =
            await authenticatedFetch(
                "/api/auth/me",
                {
                    method: "GET"
                }
            );

        const data =
            await parseApiResponse(
                response
            );

        if (!response.ok) {

            if (
                response.status === 401 ||
                response.status === 403
            ) {

                clearAuthState();
            }

            return null;
        }

        if (
            data.success &&
            data.user
        ) {

            setStoredUser(
                data.user
            );

            return data.user;
        }

        return null;

    } catch (error) {

        console.error(
            "Current user request failed:",
            error
        );

        return null;
    }
};

=======
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
/* =========================================================
   LOGIN
========================================================= */

const setupLogin = () => {

    const form =
        getElement("loginForm");


    if (!form) {
        return;
    }


    const email =
        getElement("loginEmail");

    const password =
        getElement("loginPassword");

    const remember =
        getElement("rememberMe");


    /* Restore Remember Me */
    const rememberedEmail =
        localStorage.getItem(
            "scn_remembered_email"
        );


    if (rememberedEmail) {

        email.value =
            rememberedEmail;

        remember.checked =
            true;
    }


    /* Live validation */
    email.addEventListener(
        "input",
        () => {

            clearMessage();

            if (!email.value.trim()) {

                clearFieldState(
                    "loginEmail",
                    "loginEmailError"
                );

                return;
            }


            if (!isValidEmail(email.value.trim())) {

                setFieldError(
                    "loginEmail",
                    "loginEmailError",
                    "Please enter a valid email address."
                );

            } else {

                setFieldSuccess(
                    "loginEmail",
                    "loginEmailError"
                );
            }

        }
    );


    password.addEventListener(
        "input",
        () => {

            clearMessage();

            if (!password.value) {

                clearFieldState(
                    "loginPassword",
                    "loginPasswordError"
                );

                return;
            }


            if (password.value.length < 6) {

                setFieldError(
                    "loginPassword",
                    "loginPasswordError",
                    "Password must contain at least 6 characters."
                );

            } else {

                setFieldSuccess(
                    "loginPassword",
                    "loginPasswordError"
                );
            }

        }
    );


    /* Submit */
    form.addEventListener(
        "submit",
<<<<<<< HEAD
        async (event) => {
=======
        (event) => {
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

            event.preventDefault();

            clearMessage();


            const emailValue =
                email.value.trim();

            const passwordValue =
                password.value;


            let valid = true;


            /* Email */
            if (!emailValue) {

                setFieldError(
                    "loginEmail",
                    "loginEmailError",
                    "Email address is required."
                );

                valid = false;

            } else if (
                !isValidEmail(emailValue)
            ) {

                setFieldError(
                    "loginEmail",
                    "loginEmailError",
                    "Please enter a valid email address."
                );

                valid = false;

            } else {

                setFieldSuccess(
                    "loginEmail",
                    "loginEmailError"
                );
            }


            /* Password */
            if (!passwordValue) {

                setFieldError(
                    "loginPassword",
                    "loginPasswordError",
                    "Password is required."
                );

                valid = false;

            } else if (
                passwordValue.length < 6
            ) {

                setFieldError(
                    "loginPassword",
                    "loginPasswordError",
                    "Password must contain at least 6 characters."
                );

                valid = false;

            } else {

                setFieldSuccess(
                    "loginPassword",
                    "loginPasswordError"
                );
            }


            if (!valid) {

                showMessage(
                    "Please correct the highlighted fields.",
                    "error"
                );

                return;
            }


            /* Remember email */
            if (remember && remember.checked) {

                localStorage.setItem(
                    "scn_remembered_email",
                    emailValue
                );

            } else {

                localStorage.removeItem(
                    "scn_remembered_email"
                );
            }


<<<<<<< HEAD
            /* =====================================================
               BACKEND LOGIN
            ===================================================== */

=======
            /* Demo loading */
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
            const button =
                form.querySelector(
                    ".auth-submit"
                );

<<<<<<< HEAD
=======

>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
            if (button) {
                button.classList.add("loading");
            }

<<<<<<< HEAD
            try {

                const response =
                    await fetch(
                        `${API_BASE_URL}/api/auth/login`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                email: emailValue,
                                password: passwordValue
                            })
                        }
                    );

                const data =
                    await parseApiResponse(
                        response
                    );

                if (!response.ok) {

                    showMessage(
                        data.message ||
                        "Login failed. Please check your credentials.",
                        "error"
                    );

                    return;
                }

                if (
                    !data.success ||
                    !data.token
                ) {

                    showMessage(
                        data.message ||
                        "Login response was invalid. Please try again.",
                        "error"
                    );

                    return;
                }

                setAuthToken(
                    data.token
                );

                if (data.user) {

                    setStoredUser(
                        data.user
                    );
                }

                showMessage(
                    data.message ||
                    "Login successful.",
                    "success"
                );

                setTimeout(
                    () => {

                        window.location.href =
                            "index.html";

                    },
                    500
                );

            } catch (error) {

                console.error(
                    "Login request failed:",
                    error
                );

                showMessage(
                    "Unable to connect to the server. Please try again later.",
                    "error"
                );

            } finally {

                if (button) {

                    button.classList.remove(
                        "loading"
                    );
                }
            }
=======

            setTimeout(
                () => {

                    if (button) {
                        button.classList.remove(
                            "loading"
                        );
                    }


                    showMessage(
                        "Frontend validation successful. Backend authentication will be connected in the next stage.",
                        "success"
                    );

                },
                700
            );

>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
        }
    );

};


/* =========================================================
   REGISTER
========================================================= */

const setupRegister = () => {

    const form =
        getElement("registerForm");


    if (!form) {
        return;
    }


    const name =
        getElement("registerName");

    const email =
        getElement("registerEmail");

    const password =
        getElement("registerPassword");

    const confirmPassword =
        getElement("confirmPassword");

    const terms =
        getElement("terms");


    /* Password strength */
    password.addEventListener(
        "input",
        () => {

            clearMessage();

            updatePasswordStrength(
                password.value
            );


            if (!password.value) {

                clearFieldState(
                    "registerPassword",
                    "registerPasswordError"
                );

                return;
            }


            if (!isValidPassword(password.value)) {

                setFieldError(
                    "registerPassword",
                    "registerPasswordError",
                    "Use at least 8 characters with uppercase, lowercase and a number."
                );

            } else {

                setFieldSuccess(
                    "registerPassword",
                    "registerPasswordError"
                );
            }


            if (confirmPassword.value) {

                validateConfirmPassword();

            }

        }
    );


    /* Name */
    name.addEventListener(
        "input",
        () => {

            clearMessage();

            if (
                name.value.trim().length < 2
            ) {

                setFieldError(
                    "registerName",
                    "registerNameError",
                    "Please enter your full name."
                );

            } else {

                setFieldSuccess(
                    "registerName",
                    "registerNameError"
                );
            }

        }
    );


    /* Email */
    email.addEventListener(
        "input",
        () => {

            clearMessage();

            if (
                !isValidEmail(
                    email.value.trim()
                )
            ) {

                setFieldError(
                    "registerEmail",
                    "registerEmailError",
                    "Please enter a valid email address."
                );

            } else {

                setFieldSuccess(
                    "registerEmail",
                    "registerEmailError"
                );
            }

        }
    );


    /* Confirm password */
    confirmPassword.addEventListener(
        "input",
        () => {

            clearMessage();

            validateConfirmPassword();

        }
    );


    function validateConfirmPassword() {

        if (!confirmPassword.value) {

            clearFieldState(
                "confirmPassword",
                "confirmPasswordError"
            );

            return false;
        }


        if (
            confirmPassword.value !==
            password.value
        ) {

            setFieldError(
                "confirmPassword",
                "confirmPasswordError",
                "Passwords do not match."
            );

            return false;
        }


        setFieldSuccess(
            "confirmPassword",
            "confirmPasswordError"
        );

        return true;
    }


    /* Submit */
    form.addEventListener(
        "submit",
<<<<<<< HEAD
        async (event) => {
=======
        (event) => {
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

            event.preventDefault();

            clearMessage();


            let valid = true;


            /* Name */
            if (
                name.value.trim().length < 2
            ) {

                setFieldError(
                    "registerName",
                    "registerNameError",
                    "Please enter your full name."
                );

                valid = false;

            } else {

                setFieldSuccess(
                    "registerName",
                    "registerNameError"
                );
            }


            /* Email */
            if (!email.value.trim()) {

                setFieldError(
                    "registerEmail",
                    "registerEmailError",
                    "Email address is required."
                );

                valid = false;

            } else if (
                !isValidEmail(
                    email.value.trim()
                )
            ) {

                setFieldError(
                    "registerEmail",
                    "registerEmailError",
                    "Please enter a valid email address."
                );

                valid = false;

            } else {

                setFieldSuccess(
                    "registerEmail",
                    "registerEmailError"
                );
            }


            /* Password */
            if (!password.value) {

                setFieldError(
                    "registerPassword",
                    "registerPasswordError",
                    "Password is required."
                );

                valid = false;

            } else if (
                !isValidPassword(
                    password.value
                )
            ) {

                setFieldError(
                    "registerPassword",
                    "registerPasswordError",
                    "Use at least 8 characters with uppercase, lowercase and a number."
                );

                valid = false;

            } else {

                setFieldSuccess(
                    "registerPassword",
                    "registerPasswordError"
                );
            }


            /* Confirm password */
            if (
                !validateConfirmPassword()
            ) {

                valid = false;
            }


            /* Terms */
            if (!terms.checked) {

                showMessage(
                    "Please accept the Terms & Conditions and Privacy Policy.",
                    "error"
                );

                valid = false;
            }


            if (!valid) {

                if (!terms.checked) {
                    return;
                }

                showMessage(
                    "Please correct the highlighted fields.",
                    "error"
                );

                return;
            }


<<<<<<< HEAD
            /* =====================================================
               BACKEND REGISTRATION
            ===================================================== */

=======
            /* Loading */
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
            const button =
                form.querySelector(
                    ".auth-submit"
                );

<<<<<<< HEAD
=======

>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
            if (button) {
                button.classList.add("loading");
            }

<<<<<<< HEAD
            try {

                const response =
                    await fetch(
                        `${API_BASE_URL}/api/auth/register`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                name:
                                    name.value.trim(),

                                email:
                                    email.value.trim(),

                                password:
                                    password.value
                            })
                        }
                    );

                const data =
                    await parseApiResponse(
                        response
                    );

                if (!response.ok) {

                    showMessage(
                        data.message ||
                        "Registration failed. Please try again.",
                        "error"
                    );

                    return;
                }

                if (!data.success) {

                    showMessage(
                        data.message ||
                        "Registration failed. Please try again.",
                        "error"
                    );

                    return;
                }

                showMessage(
                    data.message ||
                    "Account registered successfully.",
                    "success"
                );

                form.reset();

                updatePasswordStrength("");

                document
                    .querySelectorAll(
                        ".input-wrapper"
                    )
                    .forEach(
                        (wrapper) => {

                            wrapper.classList.remove(
                                "success",
                                "error"
                            );
                        }
                    );

                setTimeout(
                    () => {

                        window.location.href =
                            "login.html";

                    },
                    800
                );

            } catch (error) {

                console.error(
                    "Registration request failed:",
                    error
                );

                showMessage(
                    "Unable to connect to the server. Please try again later.",
                    "error"
                );

            } finally {

                if (button) {

                    button.classList.remove(
                        "loading"
                    );
                }
            }
=======

            setTimeout(
                () => {

                    if (button) {
                        button.classList.remove(
                            "loading"
                        );
                    }


                    showMessage(
                        "Account details validated successfully. Backend registration will be connected in the next stage.",
                        "success"
                    );


                    form.reset();

                    updatePasswordStrength("");

                    document
                        .querySelectorAll(
                            ".input-wrapper"
                        )
                        .forEach(
                            (wrapper) => {
                                wrapper.classList.remove(
                                    "success",
                                    "error"
                                );
                            }
                        );

                },
                700
            );

>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
        }
    );

};


/* =========================================================
   FORGOT PASSWORD
========================================================= */

const setupForgotPassword = () => {

    const form =
        getElement(
            "forgotPasswordForm"
        );


    if (!form) {
        return;
    }


    const email =
        getElement("forgotEmail");


    email.addEventListener(
        "input",
        () => {

            clearMessage();

            if (!email.value.trim()) {

                clearFieldState(
                    "forgotEmail",
                    "forgotEmailError"
                );

                return;
            }


            if (
                !isValidEmail(
                    email.value.trim()
                )
            ) {

                setFieldError(
                    "forgotEmail",
                    "forgotEmailError",
                    "Please enter a valid email address."
                );

            } else {

                setFieldSuccess(
                    "forgotEmail",
                    "forgotEmailError"
                );
            }

        }
    );


    form.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();

            clearMessage();


            const emailValue =
                email.value.trim();


            if (!emailValue) {

                setFieldError(
                    "forgotEmail",
                    "forgotEmailError",
                    "Email address is required."
                );

                showMessage(
                    "Please enter your email address.",
                    "error"
                );

                return;
            }


            if (
                !isValidEmail(emailValue)
            ) {

                setFieldError(
                    "forgotEmail",
                    "forgotEmailError",
                    "Please enter a valid email address."
                );

                showMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;
            }


            setFieldSuccess(
                "forgotEmail",
                "forgotEmailError"
            );


            const button =
                form.querySelector(
                    ".auth-submit"
                );


            if (button) {
                button.classList.add("loading");
            }


            setTimeout(
                () => {

                    if (button) {
                        button.classList.remove(
                            "loading"
                        );
                    }


                    showMessage(
                        "Reset request validated. Email functionality will be connected when the backend is added.",
                        "success"
                    );

                },
                700
            );

        }
    );

};


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupPasswordToggles();

        setupLogin();

        setupRegister();

        setupForgotPassword();

    }
<<<<<<< HEAD
);
=======
);
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
