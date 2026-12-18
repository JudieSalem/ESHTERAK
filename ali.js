const totalPrice = 200;
const totalQuantity = 10;
const pricePerUnit = totalPrice / totalQuantity;
let yourQuantity = 1;
const plusButton = document.getElementById("plusButton");
const minusButton = document.getElementById("minusButton");
const yourQuantityElement = document.getElementById("yourQuantity");
const othersQuantityElement = document.getElementById("othersQuantity");
const yourCostElement = document.getElementById("yourCost");
const othersCostElement = document.getElementById("othersCost");
const finalTotalElement = document.getElementById("finalTotal");
function updateCalculator() {
    const othersQuantity = totalQuantity - yourQuantity;
    const yourCost = yourQuantity * pricePerUnit;
    const othersCost = othersQuantity * pricePerUnit;
    yourQuantityElement.textContent = yourQuantity;
    othersQuantityElement.textContent = othersQuantity;
    yourCostElement.textContent = yourCost;
    othersCostElement.textContent = othersCost;
    finalTotalElement.textContent = yourCost + " EGP";
    document.getElementById("totalPrice").textContent =
    totalQuantity * pricePerUnit;

document.getElementById("totalQuantity").textContent =
    totalQuantity;
}
plusButton.addEventListener("click", function() {
    if (yourQuantity < totalQuantity) {
        yourQuantity++;
        updateCalculator();
    }
});
minusButton.addEventListener("click", function() {
   if (yourQuantity > 1) {
        yourQuantity--;
        updateCalculator();
    }
});
updateCalculator();
