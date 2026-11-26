/* =========================
   DOM elements & constants
========================= */

const sidebar = document.querySelector(".sidebar");
const sidebarToggle = document.querySelector(".sidebar-toggle");
const sidebarClose = document.querySelector(".sidebar-close");
const sidebarOverlay = document.querySelector(".sidebar-overlay");

const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const foodGrid = document.querySelector("#food-grid");
const menuStatus = document.querySelector("#menu-status");

const heroSection = document.querySelector(".hero-section");
const menuLink = document.querySelector(".menu-link");
const homeLink = document.querySelector(".home-link");
const homeButton = document.querySelector("#home-button");

const FOOD_API =
    "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json";

let menuItems = [];


/* =========================
   Sidebar controls
========================= */

function openSidebar() {
    sidebar.classList.add("active");
    sidebarOverlay.classList.add("active");
}

function closeSidebar() {
    sidebar.classList.remove("active");
    sidebarOverlay.classList.remove("active");
}

sidebarToggle.addEventListener("click", openSidebar);
sidebarClose.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);


/* =========================
   Screen navigation
========================= */

function showMenuScreen() {
    heroSection.classList.add("hidden");
    homeButton.hidden = false;
    closeSidebar();
}

function showHomeScreen() {
    heroSection.classList.remove("hidden");
    homeButton.hidden = true;
    closeSidebar();
}

menuLink.addEventListener("click", showMenuScreen);
homeButton.addEventListener("click", showHomeScreen);
homeLink.addEventListener("click", showHomeScreen);


/* =========================
   Menu rendering
========================= */

function createFoodCard(item) {
    const card = document.createElement("article");
    card.classList.add("food-card");

    const image = document.createElement("img");
    image.classList.add("food-image");
    image.src = item.imgSrc;
    image.alt = item.name;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.classList.add("food-card-content");

    const details = document.createElement("div");
    details.classList.add("food-card-details");

    const name = document.createElement("h2");
    name.classList.add("food-name");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.classList.add("food-price");
    price.textContent = `$${item.price}/-`;

    details.append(name, price);
    content.append(details);
    card.append(image, content);

    return card;
}

function renderMenu(items) {
    foodGrid.replaceChildren();

    if (items.length === 0) {
        menuStatus.textContent = "No food items found.";
        return;
    }

    menuStatus.textContent = "";

    const cards = items.map(createFoodCard);
    foodGrid.append(...cards);
}

async function getMenu() {
    menuStatus.textContent = "Loading menu...";

    try {
        const response = await fetch(FOOD_API);

        if (!response.ok) {
            throw new Error(`Menu request failed: ${response.status}`);
        }

        const data = await response.json();

        menuItems = data;
        renderMenu(menuItems);
    } catch (error) {
        menuStatus.textContent = "Unable to load the menu. Please try again.";
        console.error("Menu loading error:", error);
    }
}


/* =========================
   Menu search
========================= */

searchForm.addEventListener("submit", event => {
    event.preventDefault();
});

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const filteredItems = menuItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm)
    );

    renderMenu(filteredItems);
});


/* =========================
   Order functions
========================= */

// Returns a Promise resolving to three randomly selected burgers after 2500ms.
function takeOrder() {
    return new Promise(resolve => {
        setTimeout(() => {
            const burgers = [
                { name: "Cheese Burger", price: 5.99 },
                { name: "Veggie Burger", price: 6.49 },
                { name: "Bacon Burger", price: 7.49 },
                { name: "Chicken Burger", price: 6.99 },
                { name: "Mushroom Burger", price: 6.79 },
                { name: "Double Cheese Burger", price: 8.99 },
                { name: "BBQ Burger", price: 7.99 },
                { name: "Fish Burger", price: 7.29 },
                { name: "Turkey Burger", price: 6.49 },
                { name: "Spicy Burger", price: 7.49 }
            ];

            const randomBurgers = [];

            for (let i = 0; i < 3; i++) {
                const randomIndex = Math.floor(Math.random() * burgers.length);
                randomBurgers.push(burgers[randomIndex]);
            }

            resolve(randomBurgers);
        }, 2500);
    });
}


// Resolves preparation status after 1500ms.
function orderPrep() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                order_status: true,
                paid: false
            });
        }, 1500);
    });
}


// Resolves payment status after 1000ms.
function payOrder() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                order_status: true,
                paid: true
            });
        }, 1000);
    });
}


// Displays the confirmation message after successful payment.
function thankyouFnc() {
    alert("Thank you for eating with us today!");
}


// Runs the order workflow sequentially.
function main() {
    takeOrder()
        .then(order => {
            console.log("Your Order:", order);
            return orderPrep();
        })
        .then(orderStatus => {
            console.log("Order Preparation Status:", orderStatus);
            return payOrder();
        })
        .then(paymentStatus => {
            console.log("Payment Status:", paymentStatus);

            if (paymentStatus && paymentStatus.paid) {
                thankyouFnc();
            }
        })
        .catch(error => {
            console.error("Order processing error:", error);
            alert("Something went wrong while processing your order.");
        });
}


/* =========================
   Initialize application
========================= */

getMenu();
main();
