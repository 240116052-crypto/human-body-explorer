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

let requestNumber = 0;
let modalRequest = 0;


// ==================================
// 1. API REQUEST
// ==================================

async function getJSON(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            "HTTP error: " + response.status
        );
    }

    const data = await response.json();

    if (data.error) {
        throw new Error(
            data.error.info || "API error"
        );
    }

    return data;

}


// ==================================
// 2. MEDICAL SEARCH LANGUAGE
// ==================================

function prepareQuery(value) {

    const corrections = {

        // English

        "heart": "Human heart anatomy",
        "brain": "Human brain",
        "lungs": "Human lung anatomy",
        "lung": "Human lung anatomy",
        "liver": "Human liver anatomy",
        "kidney": "Human kidney anatomy",
        "kidneys": "Human kidney anatomy",
        "stomach": "Human stomach anatomy",
        "skin": "Human skin",
        "skeleton": "Human skeleton",
        "muscles": "Human skeletal muscle",
        "muscle": "Human skeletal muscle",
        "blood": "Blood physiology",
        "nerves": "Human nervous system",
        "hemoglobin": "Hemoglobin",
        "haemoglobin": "Hemoglobin",
        "hemaglobin": "Hemoglobin",
        "pancreas": "Human pancreas",
        "eye": "Human eye",
        "eyes": "Human eye",
        "ear": "Human ear",
        "bones": "Human skeleton",
        "cells": "Human cell biology",
        "teeth": "Human tooth anatomy",

        // Kazakh

        "жүрек": "Human heart anatomy",
        "ми": "Human brain",
        "өкпе": "Human lung anatomy",
        "бауыр": "Human liver anatomy",
        "бүйрек": "Human kidney anatomy",
        "бүйректер": "Human kidney anatomy",
        "асқазан": "Human stomach anatomy",
        "қан": "Blood physiology",
        "сүйек": "Human bone anatomy",
        "сүйектер": "Human skeleton",
        "қаңқа": "Human skeleton",
        "бұлшықет": "Human skeletal muscle",
        "бұлшық ет": "Human skeletal muscle",
        "тері": "Human skin",
        "көз": "Human eye",
        "құлақ": "Human ear",
        "жүйке жүйесі": "Human nervous system",
        "ас қорыту жүйесі": "Human digestive system",
        "тыныс алу жүйесі": "Human respiratory system",
        "қан айналым жүйесі": "Human circulatory system",
        "жасуша": "Human cell biology",
        "ұйқы безі": "Human pancreas",

        // Russian

        "сердце": "Human heart anatomy",
        "мозг": "Human brain",
        "легкие": "Human lung anatomy",
        "лёгкие": "Human lung anatomy",
        "печень": "Human liver anatomy",
        "почки": "Human kidney anatomy",
        "почка": "Human kidney anatomy",
        "желудок": "Human stomach anatomy",
        "кровь": "Blood physiology",
        "гемоглобин": "Hemoglobin",
        "гемоглабин": "Hemoglobin",
        "скелет": "Human skeleton",
        "кости": "Human skeleton",
        "мышцы": "Human skeletal muscle",
        "кожа": "Human skin",
        "глаз": "Human eye",
        "ухо": "Human ear",
        "клетка": "Human cell biology",
        "нервная система": "Human nervous system",
        "дыхательная система": "Human respiratory system",
        "пищеварительная система": "Human digestive system"

    };

    const original = value.trim();

    const normalized = original.toLowerCase();

    const query = corrections[normalized] || original;

    let language = "en";

    if (/[әғқңөұүіһ]/i.test(query)) {

        language = "kk";

    } else if (/[а-яё]/i.test(query)) {

        language = "ru";

    }

    return {
        query,
        language
    };

}


// ==================================
// 3. CLEAN API TEXT
// ==================================

function cleanText(html) {

    const parser = new DOMParser();

    const parsed = parser.parseFromString(
        html || "",
        "text/html"
    );

    return parsed.body.textContent.trim();

}


// ==================================
// 4. FILTER MEDICAL ARTICLES
// ==================================

function filterMedicalArticles(articles) {

    const medicalPattern =
        /anatom|physiolog|human body|organ\b|organs\b|medic|biolog|tissue|cell\b|cells\b|muscle|skelet|bone|blood|brain|neuron|nervous|nerve|heart|cardiac|artery|arteries|vein|vascular|lung|respirat|digest|stomach|kidney|liver|enzyme|hormone|protein|hemoglobin|oxygen|immune|pancrea|intestin|skin|retina|cornea|disease|syndrome|disorder|clinic|surgery|анатом|физиолог|медицин|орган|клетк|болезн|сердц|мозг|кров|мышц|нерв|лёгк|легк|печен|почк|жүрек|өкпе|бүйрек|жасуша|ағза|сүйек|бұлшықет|бауыр|асқазан/i;

    const unrelatedPattern =
        /\b(album|song|band|film|movie|television series|video game|musician|record label|soundtrack|fictional character|disambiguation|music group)\b|альбом|песня|фильм|сериал|музыкальная группа|видеоигра|әнші/i;

    const uniqueArticles = new Map();

    articles.forEach(article => {

        const title = article.title || "";

        const description =
            article.description || "";

        const metadata =
            article.metadata || "";

        const content =
            `${title} ${metadata} ${description}`;

        // Remove unrelated topics

        if (unrelatedPattern.test(
            `${title} ${metadata}`
        )) {
            return;
        }

        // Keep medical and biological results

        if (!medicalPattern.test(content)) {
            return;
        }

        // Prevent duplicate articles

        const key = title.toLowerCase().trim();

        if (!uniqueArticles.has(key)) {

            uniqueArticles.set(key, article);

        }

    });

    return Array.from(
        uniqueArticles.values()
    ).slice(0, 3);

}


// ==================================
// 5. FETCH MEDICAL ARTICLES
// ==================================

async function fetchArticles(value) {

    const { query, language } =
        prepareQuery(value);

    const base =
        `https://${language}.wikipedia.org`;

    // Primary Wikipedia REST API

    try {

        const url = new URL(
            base + "/w/rest.php/v1/search/page"
        );

        url.searchParams.set("q", query);

        // Fetch more articles for filtering

        url.searchParams.set("limit", "15");

        const data = await getJSON(url);

        if (!Array.isArray(data.pages)) {

            throw new Error(
                "Invalid API response"
            );

        }

        const articles = data.pages.map(page => ({

            title: page.title,

            description:
                cleanText(page.excerpt) ||
                page.description ||
                "",

            metadata:
                page.description || "",

            image:
                page.thumbnail?.url || "",

            language: language

        }));

        const filtered =
            filterMedicalArticles(articles);

        if (filtered.length > 0) {

            return filtered;

        }

        // Try the fallback search when
        // no relevant articles are found

    } catch (error) {

        console.warn(
            "REST API unavailable. Using fallback.",
            error
        );

    }


    // Fallback Wikipedia API

    const url = new URL(
        base + "/w/api.php"
    );

    const params = {

        action: "query",

        generator: "search",

        gsrsearch: query,

        gsrlimit: "15",

        gsrnamespace: "0",

        prop: "extracts|pageimages",

        exintro: "1",

        explaintext: "1",

        exsentences: "3",

        pithumbsize: "400",

        format: "json",

        formatversion: "2",

        origin: "*"

    };

    Object.entries(params).forEach(
        ([key, value]) => {

            url.searchParams.set(key, value);

        }
    );

    const data = await getJSON(url);

    const pages = data.query?.pages || [];

    const articles = pages

        .sort(
            (a, b) =>
                (a.index || 0) - (b.index || 0)
        )

        .map(page => ({

            title: page.title,

            description: page.extract || "",

            metadata: "",

            image:
                page.thumbnail?.source || "",

            language: language

        }));

    return filterMedicalArticles(articles);

}


// ==================================
// 6. FETCH FULL ARTICLE
// ==================================

async function fetchDetails(article) {

    const base =
        `https://${article.language}.wikipedia.org`;

    const url = new URL(
        base + "/w/api.php"
    );

    const params = {

        action: "query",

        titles: article.title,

        prop: "extracts",

        explaintext: "1",

        redirects: "1",

        format: "json",

        formatversion: "2",

        origin: "*"

    };

    Object.entries(params).forEach(
        ([key, value]) => {

            url.searchParams.set(key, value);

        }
    );

    const data = await getJSON(url);

    const page = data.query?.pages?.[0];

    if (!page?.extract) {

        throw new Error(
            "Article content not found"
        );

    }

    return page.extract;

}


// ==================================
// 7. CREATE ARTICLE MODAL
// ==================================

function createModal() {

    const existing =
        document.getElementById(
            "article-modal"
        );

    if (existing) {
        return existing;
    }

    const dialog =
        document.createElement("dialog");

    dialog.className = "article-modal";

    dialog.id = "article-modal";

    dialog.setAttribute(
        "aria-labelledby",
        "modal-title"
    );

    dialog.innerHTML = `

        <div class="modal-content">

            <button type="button"
                    class="modal-close"
                    aria-label="Close article">
                ×
            </button>

            <span class="modal-label">
                MEDICAL ENCYCLOPEDIA
            </span>

            <img id="modal-image"
                 class="modal-image"
                 alt=""
                 hidden>

            <h2 id="modal-title"></h2>

            <div id="modal-description"
                 aria-live="polite">
            </div>

            <div class="modal-footer">

                <p>

                    Source:

                    <a id="modal-source"
                       target="_blank"
                       rel="noopener noreferrer">

                        Wikipedia

                    </a>

                    ·

                    <a href="https://creativecommons.org/licenses/by-sa/4.0/"
                       target="_blank"
                       rel="noopener noreferrer">

                        CC BY-SA 4.0

                    </a>

                </p>

                <button type="button"
                        class="button modal-back">

                    Back to results

                </button>

            </div>

        </div>

    `;

    document.body.appendChild(dialog);

    dialog.querySelector(".modal-close")

        .addEventListener(
            "click",
            () => dialog.close()
        );

    dialog.querySelector(".modal-back")

        .addEventListener(
            "click",
            () => dialog.close()
        );

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {

            dialog.close();

        }

    });

    dialog.addEventListener("close", () => {

        modalRequest++;

    });

    return dialog;

}


// ==================================
// 8. OPEN FULL ARTICLE
// ==================================

async function openArticle(article) {

    const currentRequest = ++modalRequest;

    const dialog =
        document.getElementById(
            "article-modal"
        );

    const title =
        document.getElementById(
            "modal-title"
        );

    const description =
        document.getElementById(
            "modal-description"
        );

    const image =
        document.getElementById(
            "modal-image"
        );

    const source =
        document.getElementById(
            "modal-source"
        );

    title.textContent = article.title;

    description.textContent =
        "Loading article...";

    image.hidden = true;

    image.removeAttribute("src");

    if (article.image) {

        image.onerror = () => {

            image.hidden = true;

        };

        image.src = new URL(

            article.image,

            `https://${article.language}.wikipedia.org`

        ).href;

        image.alt = article.title;

        image.hidden = false;

    }

    source.href =

        `https://${article.language}.wikipedia.org/wiki/` +

        encodeURIComponent(
            article.title.replaceAll(" ", "_")
        );

    if (!dialog.open) {

        dialog.showModal();

    }

    try {

        const text =
            await fetchDetails(article);

        if (
            currentRequest !== modalRequest ||
            !dialog.open
        ) {
            return;
        }

        description.replaceChildren();

        const paragraphs =
            text.split(/\n+/);

        paragraphs.forEach(paragraph => {

            if (!paragraph.trim()) {

                return;

            }

            const p =
                document.createElement("p");

            p.textContent = paragraph;

            description.appendChild(p);

        });

    } catch (error) {

        if (
            currentRequest !== modalRequest ||
            !dialog.open
        ) {
            return;
        }

        description.textContent =

            article.description ||

            "Unable to load the full article.";

        const notice =
            document.createElement("p");

        notice.textContent =

            "Full article unavailable. " +

            "You can open the original source below.";

        description.appendChild(notice);

        console.error(error);

    }

}


// ==================================
// 9. LOADING STATE
// ==================================

function showLoading(results) {

    results.replaceChildren();

    for (let i = 0; i < 3; i++) {

        const card =
            document.createElement("div");

        card.className =
            "result-card skeleton";

        card.setAttribute(
            "aria-hidden",
            "true"
        );

        card.innerHTML = `

            <div class="skeleton-image"></div>

            <div class="skeleton-lines">

                <i></i>
                <i></i>
                <i></i>

            </div>

        `;

        results.appendChild(card);

    }

}


// ==================================
// 10. SUCCESS STATE
// ==================================

function showResults(articles, results) {

    results.replaceChildren();

    articles.forEach(article => {

        // Create article card

        const card =
            document.createElement("article");

        card.className = "result-card";


        // Create image placeholder

        const placeholder =
            document.createElement("div");

        placeholder.className =
            "image-placeholder";

        placeholder.textContent = "📖";

        placeholder.setAttribute(
            "aria-hidden",
            "true"
        );


        // Add image

        if (article.image) {

            const img =
                document.createElement("img");

            img.className = "result-image";

            img.src = new URL(

                article.image,

                `https://${article.language}.wikipedia.org`

            ).href;

            img.alt = article.title;

            img.loading = "lazy";

            img.addEventListener(
                "error",
                () => {

                    img.replaceWith(
                        placeholder
                    );

                }
            );

            card.appendChild(img);

        } else {

            card.appendChild(placeholder);

        }


        // Article content

        const content =
            document.createElement("div");

        const category =
            document.createElement("span");

        category.textContent =
            "Encyclopedia";

        const title =
            document.createElement("h3");

        title.textContent = article.title;

        const text =
            document.createElement("p");

        const summary =

            article.description ||

            "Explore this article to learn more.";

        text.textContent =

            summary.length > 180

                ? summary.slice(0, 180) + "..."

                : summary;


        // Read more button

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "text-link read-more-button";

        button.textContent =
            "Read more →";

        button.addEventListener(
            "click",
            () => {

                openArticle(article);

            }
        );


        // Append all elements

        content.append(

            category,

            title,

            text,

            button

        );

        card.appendChild(content);

        results.appendChild(card);

    });

}


// ==================================
// 11. EMPTY AND ERROR STATES
// ==================================

function showMessage(

    results,

    heading,

    message,

    retry = null

) {

    results.replaceChildren();

    const box =
        document.createElement("div");

    box.className = retry

        ? "search-message error"

        : "search-message";

    const icon =
        document.createElement("div");

    icon.className = "message-icon";

    icon.textContent = retry ? "!" : "?";

    icon.setAttribute(
        "aria-hidden",
        "true"
    );

    const title =
        document.createElement("h3");

    title.textContent = heading;

    const text =
        document.createElement("p");

    text.textContent = message;

    box.append(icon, title, text);

    if (retry) {

        const button =
            document.createElement("button");

        button.className = "button";

        button.type = "button";

        button.textContent = "Try Again";

        button.addEventListener(
            "click",
            retry
        );

        box.appendChild(button);

    }

    results.appendChild(box);

}


// ==================================
// 12. INITIALIZE ENCYCLOPEDIA
// ==================================

export function initEncyclopedia() {

    const form =
        document.getElementById(
            "search-form"
        );

    const input =
        document.getElementById(
            "search-input"
        );

    const results =
        document.getElementById(
            "search-results"
        );

    const status =
        document.getElementById(
            "search-status"
        );

    const validation =
        document.getElementById(
            "search-validation"
        );

    const searchButton =
        document.getElementById(
            "search-button"
        );

    if (

        !form ||

        !input ||

        !results ||

        !status ||

        !validation ||

        !searchButton

    ) {

        console.error(
            "Encyclopedia HTML elements missing"
        );

        return;

    }


    // Create article modal

    createModal();


    // Connect initial article cards

    results.querySelectorAll(
        ".result-card a"
    ).forEach(link => {

        const title = decodeURIComponent(

            link.href.split("/wiki/").pop()

        ).replaceAll("_", " ");

        const card =
            link.closest(".result-card");

        const summary =
            card?.querySelector("p")
                ?.textContent.trim() || "";

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "text-link read-more-button";

        button.textContent = "Read more →";

        button.addEventListener(
            "click",
            () => {

                openArticle({

                    title: title,

                    language: "en",

                    description: summary,

                    image: ""

                });

            }
        );

        link.replaceWith(button);

    });


    // ==================================
    // 13. MAIN SEARCH FUNCTION
    // ==================================

    async function searchArticles(value) {

        const query = String(
            value || ""
        ).trim();

        const currentRequest =
            ++requestNumber;

        validation.textContent = "";

        form.classList.remove("invalid");

        input.removeAttribute(
            "aria-invalid"
        );


        // Client-side validation

        if (
            query.length < 2 ||
            query.length > 100
        ) {

            validation.textContent =

                "Please enter between " +

                "2 and 100 characters.";

            form.classList.add("invalid");

            input.setAttribute(
                "aria-invalid",
                "true"
            );

            searchButton.disabled = false;

            searchButton.textContent =
                "Search →";

            results.setAttribute(
                "aria-busy",
                "false"
            );

            status.textContent = "";

            showMessage(

                results,

                "Enter a search term",

                "Try searching for Heart, " +

                "Brain or Hemoglobin."

            );

            return;

        }


        // Loading state

        input.value = query;

        status.textContent =
            "Searching medical articles...";

        searchButton.disabled = true;

        searchButton.textContent =
            "Searching...";

        results.setAttribute(
            "aria-busy",
            "true"
        );

        showLoading(results);


        try {

            const articles =
                await fetchArticles(query);

            // Ignore outdated API responses

            if (
                currentRequest !== requestNumber
            ) {

                return;

            }


            // Empty state

            if (articles.length === 0) {

                status.textContent =
                    "No relevant articles found.";

                showMessage(

                    results,

                    "No medical results found",

                    "Try another anatomy or medical " +

                    "term, or check your spelling."

                );

                return;

            }


            // Success state

            showResults(articles, results);

            status.textContent =

                `${articles.length} medical article(s) ` +

                `found for "${query}".`;


        } catch (error) {

            if (
                currentRequest !== requestNumber
            ) {

                return;

            }

            console.error(
                "Search error:",
                error
            );

            status.textContent =
                "Unable to load articles.";

            showMessage(

                results,

                "Something went wrong",

                "Check your internet connection " +

                "and try again.",

                () => searchArticles(query)

            );


        } finally {

            if (
                currentRequest === requestNumber
            ) {

                searchButton.disabled = false;

                searchButton.textContent =
                    "Search →";

                results.setAttribute(
                    "aria-busy",
                    "false"
                );

            }

        }

    }


    // ==================================
    // 14. SEARCH FORM EVENTS
    // ==================================

    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            searchArticles(input.value);

        }
    );


    // Clear validation while typing

    input.addEventListener(
        "input",
        () => {

            validation.textContent = "";

            form.classList.remove("invalid");

            input.removeAttribute(
                "aria-invalid"
            );

        }
    );


    // Popular search buttons

    document.querySelectorAll(
        ".popular-tags button"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                searchArticles(
                    button.dataset.query
                );

            }
        );

    });


    // ==================================
    // 15. CONNECT ANATOMY
    // ==================================

    const learnMore =
        document.getElementById(
            "organ-learn-more"
        );

    learnMore?.addEventListener(
        "click",
        event => {

            event.preventDefault();

            const selectedOrgan =
                document.getElementById(
                    "organ-name"
                ).textContent.trim();

            document.getElementById(
                "encyclopedia"
            ).scrollIntoView({

                behavior: "smooth"

            });

            searchArticles(selectedOrgan);

        }
    );


    console.log(
        "Medical Encyclopedia initialized successfully"
    );

}
