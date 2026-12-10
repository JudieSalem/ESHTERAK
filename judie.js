


const searchInput = document.getElementById("searchInput");
const orderCard = document.querySelector(".order-card");
const noResults = document.getElementById("noResults");


if (searchInput && orderCard) {

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase();
        const productName = orderCard.dataset.name.toLowerCase();

        if (productName.includes(searchValue)) {
            orderCard.style.display = "flex";
            noResults.hidden = true;
        } else {
            orderCard.style.display = "none";
            noResults.hidden = false;
        }

    });

}

const categories = document.querySelectorAll(".category");

categories.forEach(function (category) {

    category.addEventListener("click", function () {

        const selectedCategory = category.dataset.category;

        if (selectedCategory === "Groceries") {
            orderCard.style.display = "flex";
            noResults.hidden = true;
        } else if (selectedCategory === "More") {
    window.location.href = "currency.html";

 } else {
            orderCard.style.display = "none";
            noResults.hidden = false;
        }

        if (searchInput) {
            searchInput.value = "";
        }

    });

});


const createOrderButton = document.getElementById("createOrder");

if (createOrderButton) {
    createOrderButton.addEventListener("click", function () {
        alert("Welcome! Start creating your bulk order.");
    });
}


if (orderCard) {
    orderCard.addEventListener("click", function () {
        alert("Apples (5kg) - 120 EGP. 3 out of 5 people joined!");
    });
}


const seeAll = document.getElementById("seeAll");

if (seeAll) {
    seeAll.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Showing all available bulk orders!");
    });
}


const notifications = document.getElementById("notifications");

if (notifications) {
    notifications.addEventListener("click", function (event) {
        event.preventDefault();
        alert("You have no new notifications.");
    });
}


const searchNav = document.getElementById("searchNav");

if (searchNav) {
    searchNav.addEventListener("click", function (event) {
        event.preventDefault();
        searchInput.focus();
    });
}




const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Registration successful! Welcome to ESHTERAK.");

        registerForm.reset();

    });

}





const currencyResults = document.getElementById("currencyResults");
const loading = document.getElementById("loading");
const rateDate = document.getElementById("rateDate");
const errorMessage = document.getElementById("errorMessage");
const refreshRates = document.getElementById("refreshRates");

async function getCurrencyRates() {

    if (!currencyResults) return;

    loading.style.display = "block";
    loading.textContent = "Loading exchange rates...";
    errorMessage.textContent = "";
    currencyResults.innerHTML = "";

    const currencies = [
        { code: "USD", name: "US Dollar" },
        { code: "EUR", name: "Euro" },
        { code: "GBP", name: "British Pound" }
    ];

    try {

        const results = await Promise.all(
            currencies.map(async function(currency) {

                const response = await fetch(
                   `https://api.frankfurter.dev/v2/rates?base=${currency.code}&quotes=EGP`
                );

                if (!response.ok) {
                    throw new Error("Could not fetch exchange rates.");
                }

                const data = await response.json();

               return {
    code: currency.code,
    name: currency.name,
    rate: data[0].rate,
    date: data[0].date
};

            })
        );

        loading.style.display = "none";

        results.forEach(function(currency) {

            const card = document.createElement("div");
            card.className = "currency-card";

            card.innerHTML = `
                <div>
                    <h3>${currency.code}</h3>
                    <p>${currency.name}</p>
                </div>

                <div>
                    <h3>${currency.rate.toFixed(2)} EGP</h3>
                    <p>1 ${currency.code}</p>
                </div>
            `;

            currencyResults.appendChild(card);

        });

        rateDate.textContent =
            "Rates dated: " + results[0].date;

    } catch (error) {

        loading.style.display = "none";

        errorMessage.textContent =
            "Unable to load rates. Please check your internet connection and try again.";

        console.error(error);

    }

}


if (refreshRates) {
    refreshRates.addEventListener("click", getCurrencyRates);
}


if (currencyResults) {
    getCurrencyRates();
}

