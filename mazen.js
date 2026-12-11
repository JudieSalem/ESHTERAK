// ===== mazen.js – interactivity + live API for the Reviews page =====

const starPicker = document.getElementById("starPicker");
const stars = starPicker.querySelectorAll(".star");
const form = document.getElementById("reviewForm");
const textArea = document.getElementById("reviewText");
const charCount = document.getElementById("charCount");
const formMsg = document.getElementById("formMsg");
const list = document.getElementById("reviewList");
const sortBy = document.getElementById("sortBy");
const countEl = document.getElementById("reviewCount");
const avgStars = document.getElementById("avgStars");
const avgText = document.getElementById("avgText");

let selectedRating = 0;
let reviews = [];

// ---------- helpers ----------
const starString = n => "★".repeat(n) + "☆".repeat(5 - n);

function timeAgo(date) {
  const days = Math.floor((Date.now() - new Date(date)) / 86400000);
  if (days < 1) return "Today";
  if (days === 1) return "1 Day ago";
  return days + " Days ago";
}

function showMsg(text, type) {
  formMsg.textContent = text;
  formMsg.className = type;
}

// ---------- star picker (hover + click) ----------
function paintStars(upTo) {
  stars.forEach(s => s.classList.toggle("on", Number(s.dataset.value) <= upTo));
}
stars.forEach(star => {
  star.addEventListener("mouseenter", () => paintStars(Number(star.dataset.value)));
  star.addEventListener("click", () => {
    selectedRating = Number(star.dataset.value);
    paintStars(selectedRating);
    showMsg("", "");
  });
});
starPicker.addEventListener("mouseleave", () => paintStars(selectedRating));

// ---------- live character counter ----------
textArea.addEventListener("input", () => {
  charCount.textContent = textArea.value.length + " / 200";
});

// ---------- render list ----------
function render() {
  const sorted = [...reviews];
  if (sortBy.value === "new") sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  if (sortBy.value === "high") sorted.sort((a, b) => b.rating - a.rating);
  if (sortBy.value === "low") sorted.sort((a, b) => a.rating - b.rating);

  countEl.textContent = "(" + reviews.length + ")";
  list.innerHTML = "";

  if (!sorted.length) {
    list.innerHTML = '<li class="empty">No reviews yet. Be the first to write one!</li>';
  }

  sorted.forEach(r => {
    const li = document.createElement("li");
    li.className = "review";
    // textContent (not innerHTML) keeps user text safe
    li.innerHTML = '<div class="avatar"></div><span class="name"></span><span class="when"></span><span class="rate"></span><span class="text"></span>';
    li.querySelector(".avatar").textContent = r.name.charAt(0).toUpperCase();
    li.querySelector(".name").textContent = r.name;
    li.querySelector(".when").textContent = timeAgo(r.date);
    li.querySelector(".rate").textContent = starString(r.rating);
    li.querySelector(".text").textContent = r.comment;
    list.appendChild(li);
  });

  if (reviews.length) {
    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    avgStars.textContent = starString(Math.round(avg));
    avgText.textContent = avg.toFixed(1) + " out of 5 · " + reviews.length + " reviews";
  } else {
    avgStars.textContent = starString(0);
    avgText.textContent = "No ratings yet";
  }
}
sortBy.addEventListener("change", render);

// ---------- submit a new review ----------
form.addEventListener("submit", e => {
  e.preventDefault();
  const text = textArea.value.trim();

  if (selectedRating === 0) return showMsg("Please choose a star rating.", "error");
  if (text.length < 3) return showMsg("Please write a short review.", "error");

  reviews.push({ name: "You", rating: selectedRating, comment: text, date: new Date().toISOString() });

  // keep the user's own reviews after refresh
  try {
    const mine = JSON.parse(localStorage.getItem("myReviews") || "[]");
    mine.push(reviews[reviews.length - 1]);
    localStorage.setItem("myReviews", JSON.stringify(mine));
  } catch (err) { /* storage unavailable – ignore */ }

  form.reset();
  selectedRating = 0;
  paintStars(0);
  charCount.textContent = "0 / 200";
  showMsg("Review submitted. Thank you!", "ok");
  render();
});

// ---------- LIVE API: DummyJSON product reviews ----------
async function loadReviews() {
  try {
    const res = await fetch("https://dummyjson.com/products/search?q=milk");
    if (!res.ok) throw new Error("Bad response");
    const data = await res.json();
    const product = data.products.find(p => p.reviews && p.reviews.length);
    if (!product) throw new Error("No reviews found");

    reviews = product.reviews.map(r => ({
      name: r.reviewerName,
      rating: r.rating,
      comment: r.comment,
      date: r.date
    }));
  } catch (err) {
    // fallback so the page never looks broken
    reviews = [
      { name: "Sarah M.", rating: 5, comment: "Great app!", date: new Date(Date.now() - 2 * 86400000).toISOString() }
    ];
  }

  try {
    const mine = JSON.parse(localStorage.getItem("myReviews") || "[]");
    reviews = reviews.concat(mine);
  } catch (err) { /* ignore */ }

  render();
}

loadReviews();