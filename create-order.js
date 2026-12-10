
const productImage = document.getElementById("productImage");
const imagePreview = document.getElementById("imagePreview");
const categorySelect = document.getElementById("category");
const orderForm = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");
const deadline = document.getElementById("deadline");

const originalCamera = `
    <svg class="camera-icon" width="120" height="100"
         viewBox="0 0 120 100" fill="none"
         xmlns="http://www.w3.org/2000/svg">
        <path d="M15 29 Q15 20 25 20 H39 L46 8 H74 L81 20 H95 Q105 20 105 30 V79 Q105 88 95 88 H25 Q15 88 15 79 Z"
              stroke="black" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="60" cy="53" r="23"
                stroke="black" stroke-width="6"/>
        <circle cx="89" cy="33" r="3" fill="black"/>
    </svg>
    <span>Add Product Image</span>
`;

productImage.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        imagePreview.innerHTML = `
            <img src="${event.target.result}" alt="Product Preview">
        `;
    };

    reader.readAsDataURL(file);
});

function setMinimumDeadline() {
    const today = new Date();

    deadline.min = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];
}

setMinimumDeadline();

async function loadCategories() {
    try {
        const response = await fetch(
            "https://dummyjson.com/products/category-list"
        );

        if (!response.ok) {
            throw new Error("Unable to load categories");
        }

        const categories = await response.json();

        const customCategories = [
            "Makeup",
            "Skincare",
            "Haircare",
            "Accessories",
            "Other"
        ];

        const allCategories = [
            ...new Set([...categories, ...customCategories])
        ];

        categorySelect.innerHTML =
            '<option value="" disabled selected>Category</option>';

        allCategories.forEach(function (category) {
            const option = document.createElement("option");

            option.value = category;
            option.textContent = category
                .replace(/-/g, " ")
                .replace(/\b\w/g, letter => letter.toUpperCase());

            categorySelect.appendChild(option);
        });

    } catch (error) {
        console.error("Category API error:", error);
    }
}

loadCategories();

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const category = categorySelect.value;
    const description = document.getElementById("description").value.trim();
    const quantity = Number(document.getElementById("quantity").value);
    const price = Number(document.getElementById("price").value);
    const selectedDeadline = deadline.value;

    if (!name || !category || !selectedDeadline) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        formMessage.textContent = "Please enter a valid quantity.";
        return;
    }

    if (!Number.isFinite(price) || price <= 0) {
        formMessage.textContent = "Please enter a valid total price.";
        return;
    }

    if (selectedDeadline < deadline.min) {
        formMessage.textContent = "Please select a valid deadline.";
        return;
    }

    const order = {
        productName: name,
        category: category,
        description: description,
        quantity: quantity,
        totalPrice: price,
        deadline: selectedDeadline,
        createdAt: new Date().toISOString()
    };

    try {
        const savedOrders = JSON.parse(
            localStorage.getItem("glowOrders") || "[]"
        );

        if (!Array.isArray(savedOrders)) {
            throw new Error("Invalid saved orders");
        }

        savedOrders.push(order);

        localStorage.setItem(
            "glowOrders",
            JSON.stringify(savedOrders)
        );

        formMessage.textContent =
            "Your order has been published successfully!";

        formMessage.style.color = "green";

        orderForm.reset();
        imagePreview.innerHTML = originalCamera;

        setMinimumDeadline();

    } catch (error) {
        formMessage.textContent =
            "Unable to save your order. Please try again.";

        formMessage.style.color = "red";

        console.error(error);
    }
});
