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

import { organs } from "./data.js";


// ==================================
// 1. CHANGE SELECTED ORGAN
// ==================================

function selectOrgan(key) {

    const organ = organs[key];

    if (!organ) {
        return;
    }

    // Update organ information

    document.getElementById("organ-name").textContent =
        organ.name;

    document.getElementById("organ-subtitle").textContent =
        organ.subtitle;

    document.getElementById("organ-description").textContent =
        organ.description;

    document.getElementById("organ-fact").textContent =
        organ.fact;


    // Update organ illustration

    const image = document.getElementById("organ-image");

    image.className = "organ-art " + key;

    image.setAttribute(
        "aria-label",
        organ.name + " illustration"
    );


    // Update panel colors

    const detail = document.getElementById("organ-detail");

    detail.style.setProperty("--accent", organ.color);

    detail.style.setProperty("--tint", organ.tint);


    // Update learn more link

    document.getElementById("organ-learn-more").textContent =
        "Learn more about the " +
        organ.name.toLowerCase() + " →";


    // Highlight selected organ card

    document.querySelectorAll(".organ-card").forEach(card => {

        const selected = card.dataset.organ === key;

        card.classList.toggle("active", selected);

        card.setAttribute(
            "aria-pressed",
            String(selected)
        );

    });


    // Highlight selected hotspot

    document.querySelectorAll(".hotspot").forEach(hotspot => {

        const selected = hotspot.dataset.organ === key;

        hotspot.classList.toggle("selected", selected);

        hotspot.setAttribute(
            "aria-pressed",
            String(selected)
        );

        const oldLabel = hotspot.querySelector("b");

        if (oldLabel) {
            oldLabel.remove();
        }

        if (selected) {

            const label = document.createElement("b");

            label.textContent = organ.name;

            hotspot.appendChild(label);

        }

    });

    console.log("Selected organ:", organ.name);

}


// ==================================
// 2. CREATE SIX ORGAN CARDS
// ==================================

function renderOrganCards() {

    const grid = document.getElementById("organ-grid");

    if (!grid) {

        console.error("Organ grid not found!");

        return;

    }

    // Clear old cards

    grid.innerHTML = "";


    // Organ card order

    const organOrder = [

        "brain",
        "heart",
        "lungs",
        "stomach",
        "liver",
        "kidneys"

    ];


    organOrder.forEach(key => {

        const organ = organs[key];

        if (!organ) {
            return;
        }


        // Create card

        const card = document.createElement("button");

        card.type = "button";

        card.className = "organ-card";

        card.dataset.organ = key;

        card.setAttribute("aria-pressed", "false");


        // Set individual card colors

        card.style.setProperty("--accent", organ.color);

        card.style.setProperty("--tint", organ.tint);


        // Create organ image

        const image = document.createElement("div");

        image.className = "organ-art " + key;

        image.setAttribute("role", "img");

        image.setAttribute(
            "aria-label",
            organ.name + " illustration"
        );


        // Create card text

        const text = document.createElement("span");

        const name = document.createElement("b");

        name.textContent = organ.name;

        const subtitle = document.createElement("small");

        subtitle.textContent = organ.subtitle;

        text.append(name, subtitle);


        // Create arrow

        const arrow = document.createElement("i");

        arrow.textContent = "→";

        arrow.setAttribute("aria-hidden", "true");


        // Add elements to card

        card.append(image, text, arrow);


        // Card click event

        card.addEventListener("click", () => {

            selectOrgan(key);

        });


        // Add card to grid

        grid.appendChild(card);

    });

    console.log(
        "Organ cards created:",
        grid.children.length
    );

}


// ==================================
// 3. INITIALIZE INTERACTIVE ANATOMY
// ==================================

export function initAnatomy() {

    // Generate all six organ cards

    renderOrganCards();


    // Initialize all six hotspots

    const hotspots = document.querySelectorAll(".hotspot");

    hotspots.forEach(hotspot => {

        hotspot.addEventListener("click", function () {

            const key = hotspot.dataset.organ;

            selectOrgan(key);

        });

    });


    // Select Heart by default

    selectOrgan("heart");


    console.log(
        "Anatomy initialized:",
        hotspots.length + " hotspots"
    );

}
