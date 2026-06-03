const loadBtn = document.querySelector("#loadBtn");
const loading = document.querySelector("#loading");
const container = document.querySelector("#eventContainer");

loadBtn.onclick = async function () {

    try {

        loading.innerText = "Loading Events...";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const data = await response.json();

        loading.innerText = "";

        container.innerHTML = "";

        data.forEach(function(user) {

            const card = document.createElement("div");

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p>${user.email}</p>
                <hr>
            `;

            container.appendChild(card);

        });

    }
    catch(error) {

        loading.innerText = "Failed to load data";

        console.log(error);

    }

};