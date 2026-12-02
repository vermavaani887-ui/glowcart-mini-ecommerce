
// Product data stored in JavaScript objects
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1299,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Stylish Backpack",
        price: 899,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 4,
        name: "Camera",
        price: 2499,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 5,
        name: "Sneakers",
        price: 1599,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 699,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];

// Shopping cart
let cart = [];

// Display products dynamically
function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    Add to Cart +
                </button>
            </div>
        </div>
    `).join("");
}

// Add product to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

// Increase or decrease quantity
function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

// Remove product
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Update cart and calculate totals
function updateCart() {
    const cartItems = document.getElementById("cart-items");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-count").textContent = totalItems;
    document.getElementById("cart-total").textContent =
        totalPrice.toLocaleString("en-IN");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price.toLocaleString("en-IN")} each</p>
            </div>

            <div class="quantity">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <strong>${item.quantity}</strong>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>

            <strong>₹${(item.price * item.quantity).toLocaleString("en-IN")}</strong>

            <button class="remove-btn" onclick="removeItem(${item.id})">
                Remove
            </button>
        </div>
    `).join("");
}

// Scroll to cart
function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// Checkout preview
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add products first.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const details = cart.map(item =>
        `<p>${item.name} × ${item.quantity} = ₹${(item.price * item.quantity).toLocaleString("en-IN")}</p>`
    ).join("");

    document.getElementById("order-details").innerHTML = details;

    document.getElementById("order-total").textContent =
        "Grand Total: ₹" + total.toLocaleString("en-IN");

    document.getElementById("checkout-modal").style.display = "flex";
}

// Close checkout modal
function closeModal() {
    document.getElementById("checkout-modal").style.display = "none";
}

// Initial rendering
displayProducts();
updateCart();
