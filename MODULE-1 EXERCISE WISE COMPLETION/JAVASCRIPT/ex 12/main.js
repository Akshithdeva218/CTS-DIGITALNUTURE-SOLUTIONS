const form = document.querySelector("#registrationForm");
const message = document.querySelector("#message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;

    message.innerText = "Submitting Registration...";

    // Simulate server delay
    setTimeout(function() {

        fetch("https://jsonplaceholder.typicode.com/posts", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: name,
                email: email

            })

        })

        .then(response => response.json())

        .then(data => {

            message.innerText =
                "Registration Successful!";

            console.log("Server Response:");
            console.log(data);

        })

        .catch(error => {

            message.innerText =
                "Registration Failed!";

            console.log(error);

        });

    }, 2000);

});