// let and const

const eventName = "Music Festival";
let seats = 50;

console.log("Event:", eventName);
console.log("Seats:", seats);


// Default Parameter

function registerUser(userName = "Guest") {

    console.log(`${userName} registered successfully`);

}

registerUser("Akshith");
registerUser();


// Event Object

const event = {

    name: "Music Festival",
    date: "15 June 2026",
    category: "Music"

};


// Destructuring

const { name, date, category } = event;

console.log("Destructured Values");

console.log(name);
console.log(date);
console.log(category);


// Spread Operator

const eventList = [

    "Music Festival",
    "Food Carnival",
    "Dance Show"

];

const copiedList = [...eventList];

console.log("Original List");
console.log(eventList);

console.log("Copied List");
console.log(copiedList);


// Filtering on cloned array

const filteredEvents = [...eventList].filter(

    event => event.includes("Music")

);

console.log("Filtered Events");
console.log(filteredEvents);