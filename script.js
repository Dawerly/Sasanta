const pairs = {
"Ання": "Марго",
"Марго": "Андреїч",
"Юля": "Тая",
"Андреїч": "Хороший",
"Конох": "Михайло",
"Михайло": "Ання",
"Хороший": "Юля",
"Тая": "Конох"
};

const form = document.getElementById("santa-form");
const personButtons = document.querySelectorAll(".person");
const drawButton = document.getElementById("draw");
const result = document.getElementById("result");
const greeting = document.getElementById("greeting");
const recipient = document.getElementById("recipient");
// Нова версія входів: попередній вибір більше не відновлюється.
const storageKey = "secret-santa-person-v2";
const legacyStorageKey = "secret-santa-simple-person";

let selectedPerson = null;

personButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedPerson = button.textContent.trim();

        personButtons.forEach(function (personButton) {
            personButton.setAttribute(
                "aria-pressed",
                String(personButton === button)
            );
        });

        drawButton.disabled = false;
    });
});

function showResult(person) {
    form.hidden = true;
    result.hidden = false;
    greeting.textContent = person + ", ти даруєш подарунок для:";
    recipient.textContent = pairs[person];
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!Object.hasOwn(pairs, selectedPerson)) {
        return;
    }

    try {
        localStorage.setItem(storageKey, selectedPerson);
    } catch {
    }

    showResult(selectedPerson);
});

try {
    localStorage.removeItem(legacyStorageKey);
    const savedPerson = localStorage.getItem(storageKey);

    if (Object.hasOwn(pairs, savedPerson)) {
        showResult(savedPerson);
    }
} catch {
}
