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

import { systems } from "./data.js";

// Get HTML elements

const systemGrid =
    document.getElementById("system-grid");

const systemExpanded =
    document.getElementById("system-expanded");

const systemIcon =
    document.getElementById("system-expanded-icon");

const systemName =
    document.getElementById("system-name");

const systemDescription =
    document.getElementById("system-description");

const systemOrgans =
    document.getElementById("system-organs");

// Create system illustrations

function getSystemArt(icon, size = 66) {

    if (["brain", "heart", "lungs", "stomach"].includes(icon)) {

        return `
            <div class="organ-art ${icon}"
                 role="img"
                 aria-label="${icon} illustration">
            </div>
        `;
    }

    if (icon === "bones") {

        return `
            <svg width="${size}"
                 height="${size}"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">

                <path d="M7.3 8.7a2.4 2.4 0 1 1-3.4-3.4
                2.4 2.4 0 1 1 3.4-3.4c.8.8.9 2 .4 2.9
                l8.5 8.5c.9-.5 2.1-.4 2.9.4a2.4 2.4 0 1 1
                3.4 3.4 2.4 2.4 0 1 1-3.4 3.4c-.8-.8-.9-2
                -.4-2.9l-8.5-8.5c-.9.5-2.1.4-2.9-.4Z"/>

            </svg>
        `;
    }

    if (icon === "muscle") {

        return `
            <svg width="${size}"
                 height="${size}"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">

                <path d="M7 12c2-1 3-3 3-6l3 2 2-1
                c1 5 4 6 6 7-2 5-6 7-11 6
                -3-.5-5-2-7-5l4-3Z"/>

                <path d="M10 13c2 1 4 1 6 0"/>

            </svg>
        `;
    }

    return "";
}

// Create system cards dynamically

function createSystemCards() {

    systemGrid.innerHTML = "";

    systems.forEach(function (system, index) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "system-card";

        card.dataset.index = index;

        card.style.setProperty(
            "--accent", system.color
        );

        card.style.setProperty(
            "--tint", system.tint
        );

        card.innerHTML = `

            <div class="system-art">
                ${getSystemArt(system.icon)}
            </div>

            <span class="system-number">
                0${index + 1}
            </span>

            <h3>${system.name}</h3>

            <p>${system.copy}</p>

            <span class="system-link">
                Explore system →
            </span>

        `;

        card.addEventListener("click", function () {

            selectSystem(index);

        });

        systemGrid.appendChild(card);

    });
}

// Update selected system

function selectSystem(index) {

    const system = systems[index];

    if (!system) {
        return;
    }

    systemName.textContent = system.name;

    systemDescription.textContent = system.detail;

    systemOrgans.textContent = system.organs;

    systemIcon.innerHTML =
        getSystemArt(system.icon, 100);

    // Change panel colors

    systemExpanded.style.setProperty(
        "--accent", system.color
    );

    systemExpanded.style.setProperty(
        "--tint", system.tint
    );

    // Highlight selected card

    const cards =
        document.querySelectorAll(".system-card");

    cards.forEach(function (card) {

        const isSelected =
            Number(card.dataset.index) === index;

        card.classList.toggle(
            "active", isSelected
        );

        card.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });
}

// Initialize Body Systems section

export function initSystems() {

    createSystemCards();

    selectSystem(0);

}