
/*
Student Names: [Full names]
Student IDs: [Student IDs]
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
*/

// ============================
// IMPORT MODULES
// ============================

import { initAnatomy } from "./js/anatomy.js";

import { initSystems } from "./js/systems.js";

import { initEncyclopedia } from "./js/api.js";

import { initValidation } from "./js/validation.js";

import { initQuiz, startQuiz } from "./js/quiz.js";

import {
    initNewsletter,
    initFooterLinks
} from "./js/newsletter.js";

// ============================
// INITIALIZE WEBSITE
// ============================

initAnatomy();

initSystems();

initEncyclopedia();

initQuiz();

initValidation(startQuiz);

initNewsletter();

initFooterLinks();

// ============================
// MOBILE NAVIGATION
// ============================

const menuButton = document.getElementById(
    "menu-button"
);

const navLinks = document.getElementById(
    "nav-links"
);

function closeMenu() {

    navLinks.classList.remove("open");

    menuButton.setAttribute(
        "aria-expanded",
        "false"
    );

}

menuButton.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle(
        "open"
    );

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener(
        "click",
        closeMenu
    );

});

window.addEventListener(
    "resize",
    closeMenu
);

console.log(
    "Website initialized successfully"
);