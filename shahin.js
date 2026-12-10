
const seeAll = document.getElementById("seeAll");
const extraNotifications = document.getElementById("extraNotifications");
const bellTop = document.getElementById("bellTop");
const notifications = document.getElementById("notifications");

seeAll.addEventListener("click", function () {
    extraNotifications.classList.toggle("show");

    if (extraNotifications.classList.contains("show")) {
        seeAll.innerHTML = 'See less <span>‹</span>';
    } else {
        seeAll.innerHTML = 'See all <span>›</span>';
    }
});

bellTop.addEventListener("click", function () {
    notifications.scrollIntoView({
        behavior: "smooth"
    });
});

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navItems.forEach(function (nav) {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        const page = item.getAttribute("data-page");

        if (page === "Notifications") {
            notifications.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
