let cart = [];
const cartCount = document.getElementById("cart-count");
const cartSidebar = document.getElementById("cart-sidebar");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout");

document.getElementById("cart-btn").addEventListener("click", () => {
    cartSidebar.classList.toggle("hidden");
});

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const li = document.createElement("li");
        li.textContent = `${item.name} - R$ ${item.price}`;
        cartItems.appendChild(li);
    });
    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);

    // Link para WhatsApp com pedido
    let message = "Olá! Quero comprar:%0A";
    cart.forEach(item => {
        message += `- ${item.name} (R$ ${item.price})%0A`;
    });
    message += `Total: R$ ${total.toFixed(2)}`;
    checkoutBtn.href = `https://wa.me/5599999999999?text=${message}`;
}
