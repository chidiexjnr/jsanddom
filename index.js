// Select cart and total elements
const cart = document.getElementById("cart");
const totalEl = document.getElementById("total");

// Function to update total price
function updateTotal() {
    let total = 0;
    const items = cart.querySelectorAll(".cart-item");
    items.forEach(item => {
        const price = parseFloat(item.querySelector(".item-price").dataset.price);
        const qty = parseInt(item.querySelector(".quantity").textContent);
        total += price * qty;
    });
    totalEl.textContent = total.toFixed(2);
}

// Event delegation for cart actions
cart.addEventListener("click", function(e) {
    const target = e.target;
    const item = target.closest(".cart-item");

    // Increase quantity
    if (target.classList.contains("plus")) {
        const qtyEl = item.querySelector(".quantity");
        qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
        updateTotal();
    }

    // Decrease quantity
    if (target.classList.contains("minus")) {
        const qtyEl = item.querySelector(".quantity");
        let qty = parseInt(qtyEl.textContent);
        if (qty > 1) {
            qtyEl.textContent = qty - 1;
            updateTotal();
        }
    }

    // Delete item
    if (target.classList.contains("delete")) {
        item.remove();
        updateTotal();
    }

    // Like / Unlike item
    if (target.classList.contains("heart")) {
        target.classList.toggle("liked");
    }
});

// Initialize total on page load
updateTotal();
