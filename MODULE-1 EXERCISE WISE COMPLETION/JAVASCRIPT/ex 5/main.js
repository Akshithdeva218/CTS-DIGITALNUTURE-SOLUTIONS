// Event Constructor

function Event(name, date, seats) {

    this.name = name;
    this.date = date;
    this.seats = seats;

}

// Prototype Method

Event.prototype.checkAvailability = function () {

    if (this.seats > 0) {

        console.log(
            `${this.name} has ${this.seats} seats available`
        );

    } else {

        console.log(
            `${this.name} is full`
        );

    }

};

// Create Event Objects

const event1 = new Event(
    "Music Festival",
    "15 June 2026",
    50
);

const event2 = new Event(
    "Food Carnival",
    "20 June 2026",
    0
);

// Check Availability

event1.checkAvailability();

event2.checkAvailability();

// Display Object Keys and Values

console.log("Event 1 Details:");

Object.entries(event1).forEach(
    ([key, value]) => {

        console.log(
            `${key}: ${value}`
        );

    }
);