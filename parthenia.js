const searchInput = document.getElementById("orderSearch");
const categoryButtons = document.querySelectorAll(".category");
const orderCards = document.querySelectorAll(".order-card");
const noResults = document.getElementById("noResults");
const toast = document.getElementById("toast");

let selectedCategory = "All";
let toastTimer;

function filterOrders() {
  const searchText = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  orderCards.forEach((card) => {
    const matchesCategory =
      selectedCategory === "All" ||
      card.dataset.category === selectedCategory;

    const matchesSearch =
      card.dataset.name.toLowerCase().includes(searchText);

    const shouldShow = matchesCategory && matchesSearch;

    card.hidden = !shouldShow;

    if (shouldShow) {
      visibleCount++;
    }
  });

  noResults.hidden = visibleCount !== 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    categoryButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    filterOrders();
  });
});

searchInput.addEventListener("input", filterOrders);

function showOrderDetails(card) {
  toast.textContent = card.dataset.details;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

orderCards.forEach((card) => {
  const arrow = card.querySelector(".arrow");

  arrow.addEventListener("click", () => {
    showOrderDetails(card);
  });
});
