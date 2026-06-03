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

const container = document.querySelector("#eventContainer");
const categoryFilter = document.querySelector("#categoryFilter");
const searchBox = document.querySelector("#searchBox");

// Function to display events

function displayEvents(eventList) {

    container.innerHTML = "";

    eventList.forEach(function(event) {

        const card = document.createElement("div");

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Category: ${event.category}</p>
            <button>Register</button>
            <hr>
        `;

        const button = card.querySelector("button");

        // onclick

        button.onclick = function() {

            button.innerText = "Registered";
            button.disabled = true;

        };

        container.appendChild(card);
    });
}

// Initial Display

displayEvents(events);

// onchange

categoryFilter.onchange = function() {

    let selectedCategory = categoryFilter.value;

    if(selectedCategory === "All") {

        displayEvents(events);

    } else {

        let filteredEvents = events.filter(function(event) {

            return event.category === selectedCategory;

        });

        displayEvents(filteredEvents);
    }
};

// keydown

searchBox.onkeydown = function() {

    let keyword = searchBox.value.toLowerCase();

    let filteredEvents = events.filter(function(event) {

        return event.name.toLowerCase().includes(keyword);

    });

    displayEvents(filteredEvents);
};