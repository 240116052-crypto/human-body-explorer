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

const byId = id => document.getElementById(id);

const topics = [
    "all",
    "organs",
    "nervous",
    "circulatory",
    "respiratory",
    "digestive",
    "skeletal",
    "muscular"
];

// ============================
// 1. DISPLAY VALIDATION
// ============================

function check(input, errorId, message) {
    const isValid = !message;

    input.classList.toggle("invalid", !isValid);
    input.classList.toggle("valid", isValid);

    if (isValid) {
        input.removeAttribute("aria-invalid");
    } else {
        input.setAttribute("aria-invalid", "true");
    }

    byId(errorId).textContent = message;
    return isValid;
}

// ============================
// 2. VALIDATE NAME
// ============================

function validateName() {

    const input = byId("full-name");

    const name = input.value.trim();

    let error = "";

    if (!name) {

        error = "Please enter your full name.";

    } else if (name.length < 2 || name.length > 60) {

        error = "Name must contain 2–60 characters.";

    } else if (
        !/^[\p{L}\p{M}\s'’\-]+$/u.test(name) ||
        !/\p{L}/u.test(name)
    ) {

        error = "Please enter a name using letters.";

    }

    return check(input, "name-error", error);

}

// ============================
// 3. VALIDATE TOPIC
// ============================

function validateTopic() {

    const input = byId("quiz-topic");

    return check(
        input,
        "topic-error",

        topics.includes(input.value)
            ? ""
            : "Please choose a topic."
    );

}

// ============================
// 4. VALIDATE QUESTION COUNT
// ============================

function validateCount() {

    const selected = document.querySelector(
        '#quiz-form input[name="count"]:checked'
    );

    const group = byId("question-count");

    const valid = selected &&
        ["5", "10", "15"].includes(selected.value);

    group.classList.toggle("invalid", !valid);

    if (valid) {

        group.removeAttribute("aria-invalid");

    } else {

        group.setAttribute("aria-invalid", "true");

    }

    byId("count-error").textContent = valid
        ? ""
        : "Please choose 5, 10, or 15 questions.";

    return Boolean(valid);

}

// ============================
// 5. VALIDATE DIFFICULTY
// ============================

function validateDifficulty() {

    const group = document.querySelector(
        ".difficulty-group"
    );

    const selected = document.querySelector(
        '#quiz-form input[name="difficulty"]:checked'
    );

    const valid = selected &&
        ["easy", "medium", "hard"].includes(selected.value);

    group.classList.toggle("invalid", !valid);

    if (valid) {

        group.removeAttribute("aria-invalid");

    } else {

        group.setAttribute("aria-invalid", "true");

    }

    byId("difficulty-error").textContent = valid
        ? ""
        : "Please choose a difficulty level.";

    return Boolean(valid);

}

// ============================
// 6. INITIALIZE VALIDATION
// ============================

export function initValidation(onSuccess) {

    const form = byId("quiz-form");

    const success = byId("form-success");

    if (!form || !success) {

        console.error("Quiz form elements not found");

        return;

    }

    byId("full-name").addEventListener(
        "blur",
        validateName
    );

    byId("quiz-topic").addEventListener(
        "change",
        validateTopic
    );

    // Question count buttons

    form.querySelectorAll(
        'input[name="count"]'
    ).forEach(input => {

        input.addEventListener(
            "change",
            validateCount
        );

    });

    // Difficulty buttons

    form.querySelectorAll(
        'input[name="difficulty"]'
    ).forEach(input => {

        input.addEventListener(
            "change",
            validateDifficulty
        );

    });

    // Submit quiz form

    form.addEventListener("submit", event => {

        event.preventDefault();

        success.textContent = "";

        const checks = [

            validateName(),

            validateTopic(),

            validateCount(),

            validateDifficulty()

        ];

        if (!checks.every(Boolean)) {

            const firstInvalid =
                form.querySelector(
                    "input.invalid, select.invalid"
                ) ||
                form.querySelector(
                    "fieldset.invalid input"
                );

            firstInvalid?.focus();

            return;

        }

        // Read selected quiz settings

        const player = {

            name: byId("full-name").value.trim(),

            topic: byId("quiz-topic").value,

            count: Number(

                form.querySelector(
                    'input[name="count"]:checked'
                ).value

            ),

            difficulty: form.querySelector(

                'input[name="difficulty"]:checked'

            ).value

        };

        const submit = form.querySelector(
            'button[type="submit"]'
        );

        submit.disabled = true;

        success.textContent =
            "Success! Your quiz is ready.";

        setTimeout(() => {

            try {

                onSuccess(player);

            } finally {

                submit.disabled = false;

                success.textContent = "";

            }

        }, 500);

    });

    console.log(
        "Form validation initialized successfully"
    );

}

// ============================
// 7. RESET VALIDATION
// ============================

export function resetValidation() {

    const form = byId("quiz-form");

    form.querySelectorAll(".invalid, .valid")
        .forEach(element => {

            element.classList.remove(
                "invalid",
                "valid"
            );

            element.removeAttribute("aria-invalid");

        });

    form.querySelectorAll(".field-error")
        .forEach(error => {

            error.textContent = "";

        });

    byId("form-success").textContent = "";

}
