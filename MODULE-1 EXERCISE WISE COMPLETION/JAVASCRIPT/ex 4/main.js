const events = [];
function addEvent(name, category) {

    events.push({
        name: name,
        category: category
    });

    console.log(`${name} added successfully`);
}
function registerUser(userName, eventName) {

    console.log(
        `${userName} registered for ${eventName}`
    );

}
function filterEventsByCategory(category, callback) {

    const filteredEvents =
        events.filter(event =>
            event.category === category
        );

    callback(filteredEvents);

}
function registrationTracker() {

    let totalRegistrations = 0;

    return function () {

        totalRegistrations++;

        console.log(
            `Total Registrations: ${totalRegistrations}`
        );

    };

}
const musicRegistration =
    registrationTracker();
    addEvent("Music Festival", "Music");
addEvent("Food Carnival", "Food");
addEvent("Dance Show", "Music");
registerUser(
    "Akshith",
    "Music Festival"
);

musicRegistration();

registerUser(
    "Ravi",
    "Dance Show"
);

musicRegistration();
filterEventsByCategory(
    "Music",

    function(filteredEvents) {

        console.log(
            "Music Events:"
        );

        console.log(filteredEvents);

    }

);