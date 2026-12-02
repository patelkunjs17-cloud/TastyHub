// =============================
// FOOD DATA
// =============================

const foods = [
    { id: 1, name: "Classic Burger", category: "Burger", price: 149, image: "classicvegburger.jpg" },
    { id: 2, name: "Cheesy Pizza", category: "Pizza", price: 249, image: "cheesypizza.jpg" },
    { id: 3, name: "Paneer Pizza", category: "Pizza", price: 199, image: "paneerpizza.jpg" },
    { id: 4, name: "Chocolate Pastry", category: "Dessert", price: 99, image: "chocolatepastry.jpg" },
    { id: 5, name: "Salted Fries", category: "Fries", price: 59, image: "fries.jpg" },
    { id: 6, name: "Cold Coffee", category: "Drinks", price: 109, image: "coldcoffee1.jpg" },
    { id: 7, name: "Classic Pizza", category: "Pizza", price: 169, image: "classicpizza.jpg" },
    { id: 8, name: "Gulab Jamun", category: "Dessert", price: 79, image: "gulabjamun.jpg" },
    { id: 9, name: "Cheese Burger", category: "Burger", price: 169, image: "cheeseburger.jpg" },
    { id: 10, name: "Hot Coffee", category: "Drinks", price: 119, image: "hotcoffee1.jpg" },
    { id: 11, name: "Peri Peri Fries", category: "Fries", price: 79, image: "periperifries.jpg" },
    { id: 12, name: "Cheesy Fries", category: "Fries", price: 99, image: "cheesyfries.jpg" },
    { id: 13, name: "Schezwan Burger", category: "Burger", price: 139, image: "schezwanburger.jpg" },
    { id: 14, name: "Kitkat Shake", category: "Drinks", price: 149, image: "kitkat.jpg" },
    { id: 15, name: "Chocolate Ice-Cream", category: "Dessert", price: 79, image: "chocolateicecream.jpg" }
];

// =============================
// LOAD ADMIN FOODS INTO MAIN FOOD LIST
// =============================

function loadAdminFoodsIntoFoods() {
    const adminFoods = JSON.parse(localStorage.getItem("adminFoods")) || [];

    adminFoods.forEach(adminFood => {
        const alreadyExists = foods.some(
            food => String(food.id) === String(adminFood.id)
        );

        if (!alreadyExists) {
            foods.push(adminFood);
        }
    });
}

// Load Admin foods
loadAdminFoodsIntoFoods();

// =============================
// LOCAL STORAGE
// =============================

let cart = JSON.parse(localStorage.getItem("tastyCart")) || [];
let orders = JSON.parse(localStorage.getItem("tastyOrders")) || [];
let users = JSON.parse(localStorage.getItem("tastyUsers")) || [];
let currentUser = JSON.parse(localStorage.getItem("tastyCurrentUser")) || null;
let wishlist = JSON.parse(localStorage.getItem("tastyWishlist")) || [];
let showWishlistOnly = false;
let foodReviews = JSON.parse(localStorage.getItem("tastyReviews")) || {};
let activeReviewFood = null;

let authMode = "login";

function saveCart() {
    localStorage.setItem("tastyCart", JSON.stringify(cart));
}

function saveOrders() {
    localStorage.setItem("tastyOrders", JSON.stringify(orders));
}

function saveUsers() {
    localStorage.setItem("tastyUsers", JSON.stringify(users));
}
function saveWishlist() {
    localStorage.setItem("tastyWishlist", JSON.stringify(wishlist));
}
function saveReviews() {
    localStorage.setItem("tastyReviews", JSON.stringify(foodReviews));
}

// =============================
// FOOD RATINGS & REVIEWS
// =============================

function getFoodReviews(id) {
    return foodReviews[id] || [];
}

function getAverageRating(id) {
    const reviews = getFoodReviews(id);

    if (reviews.length === 0) {
        return 0;
    }

    const total = reviews.reduce(
        (sum, review) => sum + review.rating,
        0
    );

    return total / reviews.length;
}

function openReviewForm(id) {
 window.location.href = "review.html?id=" + id;
}

// =============================
// INITIALIZE REVIEW PAGE
// =============================

function initializeReviewPage() {
    const params = new URLSearchParams(window.location.search);
    const foodId = Number(params.get("id"));

    const food = foods.find(item => item.id === foodId);
    const container = document.getElementById("reviewFormContainer");

    if (!food || !container) return;

    activeReviewFood = foodId;

    container.style.display = "block";

    container.innerHTML = `
        <div class="review-form-box">
            <h2>Review: ${food.name}</h2>

            <p>Rating:</p>

            <div class="rating-select">
                <button type="button" onclick="selectRating(1)">⭐</button>
                <button type="button" onclick="selectRating(2)">⭐</button>
                <button type="button" onclick="selectRating(3)">⭐</button>
                <button type="button" onclick="selectRating(4)">⭐</button>
                <button type="button" onclick="selectRating(5)">⭐</button>
            </div>

            <input type="hidden" id="selectedRating" value="5">

            <textarea id="reviewText"
                placeholder="Write your food experience..."
                rows="5"></textarea>

            <button type="button" onclick="submitReview()">
                Submit Review
            </button>

            <button type="button" onclick="window.location.href='menu.html'">
                Cancel
            </button>
        </div>
    `;

    selectRating(5);
}

function selectRating(rating) {
    const ratingInput = document.getElementById("selectedRating");

    if (ratingInput) {
        ratingInput.value = rating;
    }

    const buttons = document.querySelectorAll(".rating-select button");

    buttons.forEach((button, index) => {
        button.style.opacity = index < rating ? "1" : "0.4";
    });
}

// =============================
// SUBMIT REVIEW
// =============================

function submitReview() {
    if (activeReviewFood === null) return;

    const ratingInput = document.getElementById("selectedRating");
    const reviewInput = document.getElementById("reviewText");

    if (!ratingInput || !reviewInput) return;

    const rating = Number(ratingInput.value);
    const text = reviewInput.value.trim();

    if (!text) {
        alert("Please write a review.");
        return;
    }

    const userName = currentUser ? currentUser.name : "Guest";

    const review = {
        name: userName,
        rating: rating,
        text: text,
        date: new Date().toLocaleDateString()
    };

    if (!foodReviews[activeReviewFood]) {
        foodReviews[activeReviewFood] = [];
    }

    foodReviews[activeReviewFood].push(review);

    saveReviews();

    alert("Review submitted successfully! ⭐");

    window.location.href = "menu.html";
}

function closeReviewForm() {
    const form = document.getElementById("reviewFormContainer");

    if (form) {
        form.style.display = "none";
        form.innerHTML = "";
    }

    activeReviewFood = null;
}

function showFoodReviews(id) {
    const reviews = getFoodReviews(id);

    if (reviews.length === 0) {
        alert("No reviews yet for this food.");
        return;
    }

    let reviewHTML = `<h3>Customer Reviews</h3>`;

    reviews.forEach(review => {
        reviewHTML += `
            <div class="customer-review">
                <strong>${review.name}</strong>
                <div class="review-stars">
                    ${"⭐".repeat(review.rating)}
                </div>
                <p>${review.text}</p>
                <small>${review.date}</small>
            </div>
        `;
    });

    const container = document.getElementById("foodReviewsDisplay");

    if (!container) return;

    container.innerHTML = reviewHTML;
    container.style.display = "block";

    container.scrollIntoView({ behavior: "smooth" });
}

// =============================
// DISPLAY FOOD WITH WISHLIST
// =============================

function displayFood(foodList) {
    const container = document.getElementById("foodContainer");

    if (!container) return;

    container.innerHTML = "";

    if (foodList.length === 0) {
        container.innerHTML = "<p>No food items found.</p>";
        return;
    }

    foodList.forEach(food => {
        const isFavorite = wishlist.some(item => String(item.id) === String(food.id));

        container.innerHTML += `
            <div class="food-card">

                <div class="food-image-container">
                    <img src="${food.image}" alt="${food.name}"
                         onerror="this.src='https://placehold.co/400x250?text=Food+Image'">

                    <button class="wishlist-btn ${isFavorite ? 'active' : ''}"
                            onclick="toggleWishlist('${food.id}')"
                            title="Add to Wishlist">
                        ${isFavorite ? '❤️' : '🤍'}
                    </button>
                </div>

                <div class="food-card-content">

                    <h3>${food.name}</h3>

                    <p>${food.category}</p>

                    <div class="food-price">₹${food.price}</div>

                    <div class="food-rating">
                        ${
                            getFoodReviews(food.id).length > 0
                            ? `⭐ ${getAverageRating(food.id).toFixed(1)}
                               (${getFoodReviews(food.id).length} reviews)`
                            : `⭐ No ratings yet`
                        }
                    </div>

                    <button onclick="addToCart('${food.id}')">
                        Add to Cart
                    </button>

                    <button class="review-btn"
                            onclick="openReviewForm('${food.id}')">
                        ✍️ Write Review
                    </button>

                    <button class="view-review-btn"
                            onclick="openReviewsPage('${food.id}')">
                        💬 View Reviews
                    </button>

                </div>
            </div>
        `;
    });
}

function openReviewsPage(id) {
    window.location.href = "reviews.html?id=" + id;
}

// =============================
// WISHLIST FUNCTIONS
// =============================

function toggleWishlist(id) {
    const food = foods.find(item => item.id === id);

    if (!food) return;

    const exists = wishlist.some(item => item.id === id);

    if (exists) {
        wishlist = wishlist.filter(item => item.id !== id);
        alert(food.name + " removed from Wishlist!");
    } else {
        wishlist.push(food);
        alert(food.name + " added to Wishlist ❤️");
    }

    saveWishlist();

    if (showWishlistOnly) {
        displayFood(wishlist);
    } else {
        displayFood(foods);
    }
}

function showWishlist() {
    showWishlistOnly = true;
    displayFood(wishlist);
}

function showAllFoods() {
    showWishlistOnly = false;
    displayFood(foods);
}

// =============================
// FILTER FOOD
// =============================

function filterFood(category) {
    const foodList = showWishlistOnly ? wishlist : foods;

    if (category === "All") {
        displayFood(foodList);
    } else {
        const filtered = foodList.filter(food =>
            food.category.toLowerCase() === category.toLowerCase()
        );

        displayFood(filtered);
    }
}

// =============================
// SEARCH FOOD
// =============================

function searchFood() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase().trim();

    const foodList = showWishlistOnly ? wishlist : foods;

    const filtered = foodList.filter(food =>
        food.name.toLowerCase().includes(searchValue) ||
        food.category.toLowerCase().includes(searchValue)
    );

    displayFood(filtered);
}

// =============================
// ADD TO CART
// =============================

function addToCart(id) {
    const food = foods.find(item => String(item.id) === String(id));

    if (!food) {
        alert("Food item not found!");
        return;
    }

    const existing = cart.find(item => String(item.id) === String(id));

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...food, quantity: 1 });
    }

    saveCart();
    updateCartCount();

    alert(food.name + " added to cart! 🛒");
}

// =============================
// CART COUNT
// =============================

function updateCartCount() {
    const cartCount = document.getElementById("cartCount");

    if (!cartCount) return;

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = count;
}

// =============================
// OPEN CART
// =============================

function openCart() {
    const modal = document.getElementById("cartModal");

    if (!modal) {
        alert("Cart is not available on this page.");
        return;
    }

    renderCart();
    modal.style.display = "block";
}

// =============================
// DISPLAY CART
// =============================

function renderCart() {
    const container = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");

    if (!container || !totalElement) return;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        totalElement.textContent = "Total: ₹0";
        return;
    }

    cart.forEach(item => {
        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <button class="remove" onclick="removeFromCart(${item.id})">X</button>
                </div>
            </div>
        `;
    });

    totalElement.textContent = "Total: ₹" + calculateTotal();
}

// =============================
// CALCULATE TOTAL
// =============================

function calculateTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

// =============================
// CHANGE QUANTITY
// =============================

function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    renderCart();
    updateCartCount();
}

// =============================
// REMOVE FROM CART
// =============================

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
    updateCartCount();
}

// =============================
// AUTHENTICATION
// =============================

function openAuth() {
    const modal = document.getElementById("authModal");

    if (!modal) {
        alert("Login is not available on this page.");
        return;
    }

    modal.style.display = "block";

    if (currentUser) {
        alert("You are logged in as " + currentUser.name);
    }
}

function toggleAuth() {
    const nameField = document.getElementById("authName");
    const title = document.getElementById("authTitle");
    const switchText = document.getElementById("authSwitch");

    if (!nameField || !title || !switchText) return;

    authMode = authMode === "login" ? "register" : "login";

    if (authMode === "register") {
        nameField.style.display = "block";
        nameField.required = true;

        title.textContent = "Register";

        switchText.innerHTML = `
            Already have an account?
            <a href="#" onclick="toggleAuth(); return false;">Login</a>
        `;
    } else {
        nameField.style.display = "none";
        nameField.required = false;

        title.textContent = "Login";

        switchText.innerHTML = `
            Don't have an account?
            <a href="#" onclick="toggleAuth(); return false;">Register</a>
        `;
    }
}

// =============================
// AUTH FORM
// =============================

const authForm = document.getElementById("authForm");

if (authForm) {
    authForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("authEmail").value.trim();
        const password = document.getElementById("authPassword").value;
        const name = document.getElementById("authName").value.trim();

        if (authMode === "register") {
            if (!name) {
                alert("Please enter your name.");
                return;
            }

            if (users.some(user => user.email === email)) {
                alert("This email is already registered.");
                return;
            }

            users.push({ name, email, password });
            saveUsers();

            currentUser = { name, email };

            localStorage.setItem(
                "tastyCurrentUser",
                JSON.stringify(currentUser)
            );

            alert("Registration successful!");
        } else {
            const user = users.find(
                user => user.email === email && user.password === password
            );

            if (!user) {
                alert("Invalid email or password.");
                return;
            }

            currentUser = { name: user.name, email: user.email };

            localStorage.setItem(
                "tastyCurrentUser",
                JSON.stringify(currentUser)
            );

            alert("Login successful!");
        }

        authForm.reset();
        closeModal("authModal");

        authMode = "login";
        resetAuthForm();
        updateNavbar();
    });
}

// =============================
// RESET AUTH FORM
// =============================

function resetAuthForm() {
    const nameField = document.getElementById("authName");
    const title = document.getElementById("authTitle");
    const switchText = document.getElementById("authSwitch");

    if (!nameField || !title || !switchText) return;

    nameField.style.display = "none";
    nameField.required = false;

    title.textContent = "Login";

    switchText.innerHTML = `
        Don't have an account?
        <a href="#" onclick="toggleAuth(); return false;">Register</a>
    `;
}

// =============================
// NAVBAR LOGIN STATUS
// =============================

function updateNavbar() {
    const loginButton = document.querySelector(".nav-buttons button");

    if (!loginButton) return;

    if (currentUser) {
        loginButton.textContent = "Hi, " + currentUser.name;
    } else {
        loginButton.textContent = "Login";
    }
}

// =============================
// CHECKOUT
// =============================

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!currentUser) {
        alert("Please login before checkout.");

        closeModal("cartModal");
        openAuth();

        return;
    }

    const checkoutModal = document.getElementById("checkoutModal");
    const customerName = document.getElementById("customerName");

    if (!checkoutModal || !customerName) return;

    closeModal("cartModal");

    customerName.value = currentUser.name;

    checkoutModal.style.display = "block";
}

// =============================
// CHECKOUT FORM
// =============================

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const address = document.getElementById("customerAddress").value.trim();
        const payment = document.getElementById("paymentMethod").value;

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const order = {
            id: "TH" + Date.now().toString().slice(-6),
            name,
            phone,
            address,
            payment,
            items: [...cart],
            total: calculateTotal(),
            status: "Order Placed",
            date: new Date().toLocaleString()
        };

        orders.push(order);
        saveOrders();

        cart = [];
        saveCart();

        updateCartCount();
        renderCart();

        checkoutForm.reset();
        closeModal("checkoutModal");
        renderAdmin();

        alert(
            "Order placed successfully!\nYour Order ID is: " + order.id
        );

        // Open tracking page after placing the order
        window.location.href = "tracking.html?id=" + order.id;
    });
}

// =============================
// TRACK ORDER
// =============================

function trackOrder() {
    const trackingInput = document.getElementById("trackingInput");
    const result = document.getElementById("trackingResult");

    if (!trackingInput || !result) return;

    const id = trackingInput.value.trim();

    if (!id) {
        result.innerHTML = "<p>Please enter an Order ID.</p>";
        return;
    }

    const order = orders.find(order => order.id === id);

    if (!order) {
        result.innerHTML = `
            <div class="tracking-result">
                <p>Order not found. Please check your Order ID.</p>
            </div>
        `;
        return;
    }

    result.innerHTML = `
        <div class="tracking-result">
            <h3>Order ID: ${order.id}</h3>
            <p><strong>Customer:</strong> ${order.name}</p>
            <p><strong>Total:</strong> ₹${order.total}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <p><strong>Payment:</strong> ${order.payment}</p>
            <p><strong>Date:</strong> ${order.date}</p>
        </div>
    `;
}

// =============================
// ADMIN DASHBOARD
// =============================

function renderAdmin() {
    const container = document.getElementById("adminOrders");
    const totalOrders = document.getElementById("totalOrders");
    const totalRevenue = document.getElementById("totalRevenue");

    // Do nothing if this is not the admin page
    if (!container || !totalOrders || !totalRevenue) return;

    container.innerHTML = "";

    totalOrders.textContent = orders.length;

    const revenue = orders.reduce(
        (total, order) => total + order.total,
        0
    );

    totalRevenue.textContent = "₹" + revenue;

    if (orders.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    orders.forEach(order => {
        container.innerHTML += `
            <div class="admin-order-card">

                <h3>Order #${order.id}</h3>

                <p><strong>Customer:</strong> ${order.name}</p>
                <p><strong>Phone:</strong> ${order.phone}</p>
                <p><strong>Address:</strong> ${order.address}</p>
                <p><strong>Total:</strong> ₹${order.total}</p>
                <p><strong>Payment:</strong> ${order.payment}</p>
                <p><strong>Date:</strong> ${order.date}</p>
                <p><strong>Current Status:</strong> ${order.status}</p>

                <label>Update Order Status:</label>

                <select onchange="updateOrderStatus('${order.id}', this.value)">
                    <option value="Order Placed" ${order.status === "Order Placed" ? "selected" : ""}>Order Placed</option>
                    <option value="Preparing" ${order.status === "Preparing" ? "selected" : ""}>Preparing</option>
                    <option value="Out for Delivery" ${order.status === "Out for Delivery" ? "selected" : ""}>Out for Delivery</option>
                    <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
                    <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                </select>

                <button onclick="deleteOrder('${order.id}')">
                    Delete Order
                </button>

            </div>
        `;
    });
}

// =============================
// UPDATE ORDER STATUS
// =============================

function updateOrderStatus(id, status) {
    const order = orders.find(order => order.id === id);

    if (!order) return;

    order.status = status;

    saveOrders();
    renderAdmin();

    alert("Order status updated!");
}

// =============================
// DELETE ORDER
// =============================

function deleteOrder(id) {
    if (!confirm("Are you sure you want to delete this order?")) {
        return;
    }

    orders = orders.filter(order => order.id !== id);

    saveOrders();
    renderAdmin();
}

// =============================
// MODAL CLOSE
// =============================

function closeModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.style.display = "none";
    }
}

// =============================
// INITIALIZATION
// =============================

// Menu page only
if (document.getElementById("foodContainer")) {
    createWishlistControls();
    displayFood(foods);
}

// Search page only
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", searchFood);
}

// Tracking page only
const trackingInput = document.getElementById("trackingInput");

if (trackingInput) {
    trackingInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            trackOrder();
        }
    });

    // Auto-track if ID is passed in the URL
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("id");

    if (orderId) {
        trackingInput.value = orderId;
        trackOrder();
    }
}

// Initialize separate review page
if (window.location.pathname.endsWith("review.html")) {
    initializeReviewPage();
}

// =============================
// CUSTOMER REVIEWS PAGE
// =============================

function initializeCustomerReviewsPage() {

    const params = new URLSearchParams(window.location.search);
    const foodId = Number(params.get("id"));

    const food = foods.find(item => item.id === foodId);

    const foodNameContainer = document.getElementById("reviewFoodName");
    const reviewContainer = document.getElementById("foodReviewsDisplay");

    if (!food || !foodNameContainer || !reviewContainer) return;

    foodNameContainer.innerHTML = `
        <h2>${food.name}</h2>
        <p>Category: ${food.category}</p>
        <p>Price: ₹${food.price}</p>
    `;

    const reviews = foodReviews[foodId] || [];

    if (reviews.length === 0) {
        reviewContainer.innerHTML = `
            <div class="no-reviews">
                <h3>No Reviews Yet 😔</h3>
                <p>Be the first to review this food!</p>
            </div>
        `;
        return;
    }

    reviewContainer.innerHTML = `
        <h2>Reviews (${reviews.length})</h2>
    `;

    reviews.forEach(review => {

        reviewContainer.innerHTML += `
            <div class="customer-review">

                <h3>${review.name}</h3>

                <div class="review-stars">
                    ${"⭐".repeat(review.rating)}
                </div>

                <p>${review.text}</p>

                <small>${review.date}</small>

            </div>
        `;
    });
}

// ==============================
// ADMIN FOOD MANAGEMENT
// ==============================

// Get admin-added foods from localStorage
function getAdminFoods() {
    return JSON.parse(localStorage.getItem("adminFoods")) || [];
}

// Save admin-added foods
function saveAdminFoods(foodList) {
    localStorage.setItem("adminFoods", JSON.stringify(foodList));
}

// Display foods in Admin Dashboard
function renderAdminFoods() {
    const container = document.getElementById("adminFoodList");

    if (!container) return;

    const adminFoods = getAdminFoods();

    container.innerHTML = "";

    if (adminFoods.length === 0) {
        container.innerHTML = `
            <p>No new foods added yet.</p>
        `;
        return;
    }

    adminFoods.forEach(food => {
        container.innerHTML += `
            <div class="admin-food-card">

                <img src="${food.image}" 
                     alt="${food.name}"
                     onerror="this.src='https://placehold.co/300x180?text=Food+Image'">

                <div class="admin-food-card-content">

                    <h3>${food.name}</h3>

                    <p>Category: ${food.category}</p>

                    <p class="food-price">₹${food.price}</p>

                    <button class="delete-food-btn"
                            onclick="deleteAdminFood('${food.id}')">
                        🗑️ Delete Food
                    </button>

                </div>
            </div>
        `;
    });
}

// Add new food
function initializeAddFoodForm() {
    const form = document.getElementById("addFoodForm");

    if (!form || form.dataset.initialized) return;

    form.dataset.initialized = "true";

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("newFoodName").value.trim();
        const category = document.getElementById("newFoodCategory").value;
        const price = Number(document.getElementById("newFoodPrice").value);
        const image = document.getElementById("newFoodImage").value.trim();

        if (!name || !category || price <= 0 || !image) {
            alert("Please enter valid food details.");
            return;
        }

        const adminFoods = getAdminFoods();

        const newFood = {
            id: "admin_" + Date.now(),
            name: name,
            category: category,
            price: price,
            image: image
        };

        adminFoods.push(newFood);

        saveAdminFoods(adminFoods);

        form.reset();

        renderAdminFoods();

        alert("Food added successfully! 🍕");
    });
}

// Delete admin-added food
function deleteAdminFood(id) {
    if (!confirm("Are you sure you want to delete this food?")) {
        return;
    }

    const adminFoods = getAdminFoods();

    const updatedFoods = adminFoods.filter(food => food.id !== id);

    saveAdminFoods(updatedFoods);

    renderAdminFoods();

    alert("Food deleted successfully!");
}

// Initialize Admin Food Management
if (document.getElementById("addFoodForm")) {
    initializeAddFoodForm();
    renderAdminFoods();
}

// DEMO ONLY - Not secure for production
    const DEMO_ADMIN_USERNAME = "admin";
    const DEMO_ADMIN_PASSWORD = "TastyHub@123";

    document.getElementById("adminLoginForm")
        .addEventListener("submit", function(event) {

            event.preventDefault();

            const username = document.getElementById("adminUsername").value.trim();
            const password = document.getElementById("adminPassword").value;
            const message = document.getElementById("loginMessage");

            if (
                username === DEMO_ADMIN_USERNAME &&
                password === DEMO_ADMIN_PASSWORD
            ) {
                sessionStorage.setItem("tastyAdminLoggedIn", "true");

                window.location.href = "admin.html";
            } else {
                message.textContent = "❌ Invalid username or password!";
            }
        });

// Check Admin Login
    if (sessionStorage.getItem("tastyAdminLoggedIn") !== "true") {
        window.location.replace("admin-login.html");
    }

    function adminLogout() {
        sessionStorage.removeItem("tastyAdminLoggedIn");
        window.location.replace("admin-login.html");
    }
    
    /* TASTYHUB SCROLL ANIMATION */

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

function initializeScrollAnimations() {
    document.querySelectorAll(
        ".categories, .food-section, .tracking-section, .admin-section, .food-card"
    ).forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}

document.addEventListener("DOMContentLoaded", initializeScrollAnimations);

// Initialize shared features
updateCartCount();
updateNavbar();
renderAdmin();