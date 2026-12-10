document.addEventListener("DOMContentLoaded", function () {
    const categories = document.querySelectorAll(".category");
    const orderCard = document.querySelector(".order-card");
    const noResults = document.getElementById("noResults");
    const searchInput = document.getElementById("searchInput");
    const createOrderBtn = document.getElementById("createOrderBtn");
    const menuBtn = document.getElementById("menuBtn");
    const notificationsBtn = document.getElementById("notificationsBtn");

    categories.forEach(function (category) {
        category.addEventListener("click", function () {
            const selectedCategory = category.dataset.category;

            if (selectedCategory === "More") {
                window.location.href = "currency.html";
                return;
            }

            if (orderCard && noResults) {
                if (selectedCategory === "Groceries") {
                    orderCard.style.display = "flex";
                    noResults.hidden = true;
                } else {
                    orderCard.style.display = "none";
                    noResults.hidden = false;
                    noResults.textContent = "No orders available in this category.";
                }
            }

            if (searchInput) {
                searchInput.value = "";
            }
        });
    });

    if (searchInput && orderCard && noResults) {
        searchInput.addEventListener("input", function () {
            const searchValue = searchInput.value.toLowerCase();
            const productName = orderCard.dataset.name.toLowerCase();

            const matches = productName.includes(searchValue);

            orderCard.style.display = matches ? "flex" : "none";
            noResults.hidden = matches;

            if (!matches) {
                noResults.textContent = "No products found.";
            }
        });
    }

    if (createOrderBtn) {
        createOrderBtn.addEventListener("click", function () {
            alert("Create an order feature is coming soon!");
        });
    }

    if (menuBtn) {
        menuBtn.addEventListener("click", function () {
            alert("Welcome to ESHTERAK!");
        });
    }

    if (notificationsBtn) {
        notificationsBtn.addEventListener("click", function (event) {
            event.preventDefault();
            alert("You have no new notifications.");
        });
    }

    const registerForm = document.getElementById("registerForm");
    const formMessage = document.getElementById("formMessage");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!registerForm.checkValidity()) {
                registerForm.reportValidity();
                return;
            }

            if (formMessage) {
                formMessage.textContent = "Registration submitted successfully!";
            }

            registerForm.reset();
        });
    }

    const loginBtn = document.getElementById("loginBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", function () {
            alert("Login feature is coming soon!");
        });
    }

    const currencyResults = document.getElementById("currencyResults");
    const loading = document.getElementById("loading");
    const errorMessage = document.getElementById("errorMessage");
    const rateDate = document.getElementById("rateDate");
    const refreshRates = document.getElementById("refreshRates");

    async function loadCurrencyRates() {
        if (!currencyResults) {
            return;
        }

        currencyResults.innerHTML = "";
        errorMessage.hidden = true;
        loading.hidden = false;
        rateDate.textContent = "";

        const currencies = [
            { code: "USD", name: "US Dollar", flag: "🇺🇸" },
            { code: "EUR", name: "Euro", flag: "🇪🇺" },
            { code: "GBP", name: "British Pound", flag: "🇬🇧" }
        ];

        try {
            const results = await Promise.all(
                currencies.map(async function (currency) {
                    const response = await fetch(
                        `https://api.frankfurter.dev/v2/rates?base=${currency.code}&quotes=EGP`
                    );

                    if (!response.ok) {
                        throw new Error("Could not fetch exchange rates.");
                    }

                    const data = await response.json();

                    if (!data || data.length === 0) {
                        throw new Error("No exchange rate data available.");
                    }

                    return {
                        code: currency.code,
                        name: currency.name,
                        flag: currency.flag,
                        rate: data[0].rate,
                        date: data[0].date
                    };
                })
            );

            loading.hidden = true;

            results.forEach(function (currency) {
                const card = document.createElement("div");
                card.className = "currency-card";

                const information = document.createElement("div");

                const name = document.createElement("h3");
                name.textContent = currency.flag + " " + currency.name;

                const description = document.createElement("p");
                description.textContent = "1 " + currency.code + " in EGP";

                const rate = document.createElement("div");
                rate.className = "currency-rate";
                rate.textContent = currency.rate.toFixed(2) + " EGP";

                information.appendChild(name);
                information.appendChild(description);

                card.appendChild(information);
                card.appendChild(rate);

                currencyResults.appendChild(card);
            });

            rateDate.textContent = "Rates date: " + results[0].date;

        } catch (error) {
            loading.hidden = true;
            errorMessage.hidden = false;
            errorMessage.textContent =
                "Unable to load rates. Please check your internet connection and try again.";
            console.error("Currency API error:", error);
        }
    }

    if (refreshRates) {
        refreshRates.addEventListener("click", loadCurrencyRates);
    }

    if (currencyResults) {
        loadCurrencyRates();
    }
});
