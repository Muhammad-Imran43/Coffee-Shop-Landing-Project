//Mobile menu Toggle
const menuIcon = document.getElementById("menu-icon");
const crossIcon = document.getElementById("cross-icon")
const navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
    navLinks.classList.add("active");
    crossIcon.style.display = "block";

    //show icon
    menuIcon.style.display = "none";
});

//close menu
crossIcon.addEventListener("click", () => {
    navLinks.classList.remove("active");
    crossIcon.style.display = "none";

    //cross hide
    menuIcon.style.display = "block";
});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach((element, index) => {
        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            setTimeout (() => {
                element.classList.add("active");
            }, index * 200);
        }
    });
});

const cards = document.querySelectorAll(".product-card, .small-card, .coffee-card, .order-item");
const modal = document.getElementById("productModal");
const closeBtn = document.querySelector(".close-btn");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalOrigin = document.getElementById("modalOrigin");
const modalDesc = document.getElementById("modalDesc");

cards.forEach(card => {
    const btn = card.querySelector(".view-btn");

    btn.addEventListener("click", () => {
        modal.style.display = "flex";

        modalImg.src = card.dataset.img;
        modalTitle.textContent = card.dataset.name;
        modalPrice.textContent = "Price" + card.dataset.price;
        modalOrigin.textContent = "Origin: " + card.dataset.origin;
        modalDesc.textContent = card.dataset.desc;
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

const buttons = document.querySelectorAll (".order-footer button");
const totalItems = document.getElementById("total-items");
const totalPrice = document.getElementById("total-price");

let items = 0;
let price = 0;

buttons.forEach(button => {
    button.addEventListener("click", (e) => {

        const item = e.target.closest(".order-item");
        const itemPrice = parseInt(item.querySelector(".order-footer span").innerText.replace("$", ""));

        items++;
        price += itemPrice;

        totalItems.innerText = items;
        totalPrice.innerText = price;

        button.innerText = "Added";
        button.disabled = true;
    });
});

(function () {
    emailjs.init("YOUR_PUBLIC_KEY");
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        this
    )

    .then(function () {
        alert("Message send successfully!");
    })

    .catch(function () {
        alert("Message failed to send.");
    });
});

document.getElementById("year").textContent = new Date().getFullYear();