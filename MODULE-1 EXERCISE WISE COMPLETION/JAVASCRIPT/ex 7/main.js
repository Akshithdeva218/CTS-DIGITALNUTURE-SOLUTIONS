// Event Array

let events = [
    {
        name: "Music Festival",
        category: "Music"
    },
    {
        name: "Food Carnival",
        category: "Food"
    },
    {
        name: "Dance Show",
        category: "Entertainment"
    }
];

// Select Container

const container = document.querySelector("#eventContainer");

// Create Event Cards

events.forEach(function(event) {

    const card = document.createElement("div");

    card.innerHTML = `
        <h3>${event.name}</h3>
        <p>Category: ${event.category}</p>

        <button class="registerBtn">
            Register
        </button>

        <hr>
    `;

    container.appendChild(card);

    // Select Button

    const button = card.querySelector(".registerBtn");

    // Button Click Event

    button.onclick = function() {

        button.innerText = "Registered";

        button.disabled = true;

    };

});