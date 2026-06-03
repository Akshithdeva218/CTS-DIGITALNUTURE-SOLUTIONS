const events = [
    {
        name: "Music Festival",
        seats: 20,
        upcoming: true
    },
    {
        name: "Food Carnival",
        seats: 0,
        upcoming: true
    },
    {
        name: "Sports Meet",
        seats: 15,
        upcoming: false
    }
];

// Display only valid events
events.forEach(event => {

    if (event.upcoming && event.seats > 0) {
        console.log(`${event.name} is available for registration`);
    }
    else {
        console.log(`${event.name} is hidden`);
    }

});

// Registration Function
function register(event) {

    try {

        if (event.seats <= 0) {
            throw new Error("No seats available");
        }

        event.seats--;

        console.log(
            `Registration successful for ${event.name}`
        );

    }

    catch(error) {

        console.log(
            `Registration Failed: ${error.message}`
        );

    }

}

// Testing
register(events[0]); // Success
register(events[1]); // Error