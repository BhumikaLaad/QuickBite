
const foods = [
    {
        id: 1,
        name: "Classic Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 2,
        name: "Margherita Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
    },
    {
        id: 3,
        name: "Pasta Alfredo",
        price: 199,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 4,
        name: "French Fries",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 5,
        name: "Veg Sandwich",
        price: 129,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },
    {
        id: 6,
        name: "Chocolate Dessert",
        price: 179,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
    }
];

// Cart Array
let cart = [];

// Display Food Items
const foodContainer = document.getElementById("foodContainer");

function displayFoods() {
    foodContainer.innerHTML = "";

    foods.forEach(function(food) {
        foodContainer.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add Food to Cart
function addToCart(id) {
    const selectedFood = foods.find(food => food.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedFood,
            quantity: 1
        });
    }

    updateCart();
}

// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <span>₹${item.price * item.quantity}</span>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cartCount.innerText = count;
    cartTotal.innerText = total;
}

// Change Quantity
function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
    }

    updateCart();
}

// Cart Button
const cartBtn = document.getElementById("cartBtn");

if (cartBtn) {
    cartBtn.addEventListener("click", function() {
        document.getElementById("cart").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Proceed to Checkout

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        localStorage.setItem(
            "quickBiteCart",
            JSON.stringify(cart)
        );

        window.location.href = "checkout.html";
    });
}

// Initial Display
if (foodContainer) {
    displayFoods();
    updateCart();
}

// Display Order Summary on Checkout Page

const checkoutItems = document.getElementById("checkoutItems");

if (checkoutItems) {

    const savedCart = JSON.parse(
        localStorage.getItem("quickBiteCart")
    ) || [];

    let total = 0;

    savedCart.forEach(function(item) {

        total += item.price * item.quantity;

        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
            </div>
        `;

    });

    document.getElementById("checkoutTotal").innerText = total;
}

// Place Order Functionality

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const savedCart = JSON.parse(
            localStorage.getItem("quickBiteCart")
        ) || [];

        if (savedCart.length === 0) {
            alert("Your cart is empty!");
            window.location.href = "index.html";
            return;
        }

        const order = {
            name: document.getElementById("customerName").value,
            mobile: document.getElementById("mobile").value,
            address: document.getElementById("address").value,
            items: savedCart
        };

        localStorage.setItem(
            "quickBiteOrder",
            JSON.stringify(order)
        );

        localStorage.removeItem("quickBiteCart");

        window.location.href = "success.html";

    });

}

// Display Customer Name on Success Page

const successMessage = document.getElementById("successMessage");

if (successMessage) {

    const order = JSON.parse(
        localStorage.getItem("quickBiteOrder")
    );

    if (order) {
        successMessage.innerText =
            "Thank you, " + order.name + "!";
    }

}
