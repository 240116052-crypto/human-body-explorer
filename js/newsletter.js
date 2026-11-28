/*
Student Names and IDs:
Kyrgyzbay Zarina — 240116052
Batyrkhanuly Bekzhan — 240116071
Baysalbayev Nurtolgan — 240116057

Course: PED 379 — Web Programming
Section: 05
Assignment: Midterm 2 Project
Project: Human Body Explorer
*/

// ============================
// 1. INITIALIZE NEWSLETTER
// ============================

export function initNewsletter() {

    const form = document.getElementById(
        "newsletter-form"
    );

    const input = document.getElementById(
        "newsletter-email"
    );

    const error = document.getElementById(
        "newsletter-error"
    );

    const success = document.getElementById(
        "newsletter-success"
    );

    // Check if HTML elements exist

    if (!form || !input || !error || !success) {

        console.error("Newsletter elements not found");

        return;

    }

    // Email validation

    function validateEmail() {

        const email = input.value.trim();

        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let message = "";

        if (email === "") {

            message = "Please enter your email address.";

        } else if (
            !pattern.test(email) ||
            email.length > 120
        ) {

            message = "Please enter a valid email address.";

        }

        error.textContent = message;

        input.classList.toggle(
            "invalid",
            Boolean(message)
        );

        input.classList.toggle(
            "valid",
            !message
        );

        if (message) {

            input.setAttribute(
                "aria-invalid",
                "true"
            );

        } else {

            input.removeAttribute(
                "aria-invalid"
            );

        }

        return !message;

    }

    // Form submission

    form.addEventListener("submit", event => {

        event.preventDefault();

        success.textContent = "";

        if (!validateEmail()) {

            input.focus();

            return;

        }

        // Demonstration success state

        success.textContent =
            "Thank you! Your email is valid. This is a demo subscription; no emails will be sent.";

        form.reset();

        input.classList.remove(
            "valid",
            "invalid"
        );

        input.removeAttribute("aria-invalid");

    });

    // Clear messages while typing

    input.addEventListener("input", () => {

        error.textContent = "";

        success.textContent = "";

        input.classList.remove(
            "valid",
            "invalid"
        );

        input.removeAttribute("aria-invalid");

    });

    // Validate after leaving input

    input.addEventListener(
        "blur",
        validateEmail
    );

    console.log(
        "Newsletter initialized successfully"
    );

}

// ============================
// 2. FOOTER SEARCH LINKS
// ============================

export function initFooterLinks() {

    const links = document.querySelectorAll(
        ".footer-search"
    );

    const searchInput = document.getElementById(
        "search-input"
    );

    const searchForm = document.getElementById(
        "search-form"
    );

    const encyclopedia = document.getElementById(
        "encyclopedia"
    );

    if (!searchInput || !searchForm || !encyclopedia) {

        return;

    }

    links.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            // Get the selected medical term

            const term = link.dataset.term;

            // Insert the term into search input

            searchInput.value = term;

            // Scroll to the encyclopedia

            encyclopedia.scrollIntoView({

                behavior: "smooth"

            });

            // Trigger the existing search form

            searchForm.requestSubmit();

        });

    });

    console.log(
        "Footer links initialized successfully"
    );

}