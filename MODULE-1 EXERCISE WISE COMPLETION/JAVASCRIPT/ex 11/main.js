const form = document.querySelector("#registrationForm");

form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Clear previous errors
    document.querySelector("#nameError").innerText = "";
    document.querySelector("#emailError").innerText = "";
    document.querySelector("#eventError").innerText = "";
    document.querySelector("#successMessage").innerText = "";

    // form.elements
    const name = form.elements["username"].value;
    const email = form.elements["email"].value;
    const selectedEvent = form.elements["event"].value;

    let valid = true;

    // Name Validation
    if(name === "") {

        document.querySelector("#nameError").innerText =
            " Name is required";

        valid = false;
    }

    // Email Validation
    if(email === "") {

        document.querySelector("#emailError").innerText =
            " Email is required";

        valid = false;
    }

    // Event Validation
    if(selectedEvent === "") {

        document.querySelector("#eventError").innerText =
            " Select an event";

        valid = false;
    }

    // Success
    if(valid) {

        document.querySelector("#successMessage").innerText =
            `${name} registered for ${selectedEvent}`;

        console.log("Registration Successful");
        console.log(name);
        console.log(email);
        console.log(selectedEvent);

    }

});