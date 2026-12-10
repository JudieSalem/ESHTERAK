document.addEventListener("DOMContentLoaded", function () {

    const minus = document.getElementById("minus");
    const plus = document.getElementById("plus");

    const quantityDisplay = document.getElementById("quantity");
    const priceDisplay = document.getElementById("price");

    const joinedDisplay = document.getElementById("joined");
    const remainingDisplay = document.getElementById("remaining");

    const joinButton = document.getElementById("join-order");
    const message = document.getElementById("message");

    const productPrice = 200;

    let quantity = 1;
    let joined = 6;
    let remaining = 4;

    function updatePage() {
        quantityDisplay.textContent = quantity;
        priceDisplay.textContent = quantity * productPrice;
        joinedDisplay.textContent = joined;
        remainingDisplay.textContent = remaining;

        plus.disabled = quantity >= remaining || remaining === 0;
        minus.disabled = quantity <= 1;
        joinButton.disabled = remaining === 0;
    }

    plus.addEventListener("click", function () {
        if (quantity < remaining) {
            quantity++;
            message.textContent = "";
            updatePage();
        }
    });

    minus.addEventListener("click", function () {
        if (quantity > 1) {
            quantity--;
            message.textContent = "";
            updatePage();
        }
    });

    joinButton.addEventListener("click", function () {
        if (remaining === 0 || quantity > remaining) {
            message.textContent = "Order is full!";
            return;
        }

        joined += quantity;
        remaining -= quantity;
        quantity = 1;

        updatePage();

        message.textContent = "Successfully joined the order!";
    });

    updatePage();

});