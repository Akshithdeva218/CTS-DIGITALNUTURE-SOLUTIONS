// Create Empty Array

let events = [];

// Add Events Using push()

events.push({
    name: "Music Festival",
    category: "Music"
});

events.push({
    name: "Food Carnival",
    category: "Food"
});

events.push({
    name: "Guitar Night",
    category: "Music"
});

events.push({
    name: "Baking Workshop",
    category: "Workshop"
});

// Display All Events

console.log("All Events:");
console.log(events);

// Filter Only Music Events

let musicEvents = events.filter(function(event) {
    return event.category === "Music";
});

console.log("Music Events:");
console.log(musicEvents);

// Format Display Using map()

let formattedEvents = events.map(function(event) {
    return `Workshop on ${event.name}`;
});

console.log("Formatted Events:");
console.log(formattedEvents);