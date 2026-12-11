const confirmBtn = document.getElementById("confirmBtn");
const paymentStatus = document.getElementById("paymentStatus");
const historyBtn = document.getElementById("historyBtn");
const historyContent = document.getElementById("historyContent");
const backBtn = document.getElementById("backBtn");

confirmBtn.addEventListener("click", function () {
    paymentStatus.textContent = "Confirmed!";
});

historyBtn.addEventListener("click", function () {
    if (historyContent.style.display === "block") {
        historyContent.style.display = "none";
    } else {
        historyContent.style.display = "block";
    }
});

backBtn.addEventListener("click", function () {
    window.history.back();
});