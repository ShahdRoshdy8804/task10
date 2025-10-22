const buyButtons = document.querySelectorAll(".buy-btn");

const cartBtn = document.getElementById("cart-btn");
const cartContainer = document.getElementById("cart-container");
const cartItems = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");
const closeCartBtn = document.getElementById("close-cart");
const cartCountElement = document.getElementById("cart-count");
const toastNotification = document.getElementById('toast-notification');
const toastMessage = document.getElementById('toast-message');

let cart = [];
let total = 0;

function showToast(message) {
    toastNotification.classList.remove("hidden");
    toastMessage.textContent = message;

    toastNotification.classList.add("show");

    setTimeout(() => {
        toastNotification.classList.remove("show");
        
        setTimeout(() => {
             toastNotification.classList.add("hidden"); 
        }, 500);
    }, 3000); 
}

function displayCart() {
    cartItems.innerHTML = "";
    
    const groupedItems = cart.reduce((acc, item) => {
        if (!acc[item.name]) {
            acc[item.name] = { ...item, quantity: 0 };
        }
        acc[item.name].quantity++;
        return acc;
    }, {});

    Object.values(groupedItems).forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`;
        cartItems.appendChild(li);
    });

    totalPriceElement.textContent = `Total: $${total.toFixed(2)}`;
    cartCountElement.textContent = cart.length;
}

buyButtons.forEach(button => {
    button.addEventListener("click", function () {
        const product = this.parentElement;
        const name = product.querySelector(".product-name").innerText;
        
        const priceText = product.querySelector("#price").innerText.replace("$", "").trim(); 
        const price = parseFloat(priceText);

        cart.push({ name, price });
        total += price;

        cartCountElement.textContent = cart.length;

        showToast(`" ${name.substring(0, 30)}... " added to cart!`);
    });
});

cartBtn.addEventListener("click", function () {
    cartContainer.classList.remove("hidden");
    displayCart();
});

closeCartBtn.addEventListener("click", function () {
    cartContainer.classList.add("hidden");
});