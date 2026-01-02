/* ================= REAL WEBSITE JS (FINAL – COPY PASTE) ================= */

/* ---------- API ---------- */
const API = "http://localhost:8080/api";

/* ---------- AUTH HELPERS ---------- */
function isLoggedIn() {
  return localStorage.getItem("loggedUser") !== null;
}

function getLoggedUser() {
  return JSON.parse(localStorage.getItem("loggedUser"));
}

/* ---------- CART STATE ---------- */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (cartCount) cartCount.innerText = cart.length;
}

/* ---------- HAIR TEST ---------- */
function openHairTest() {
  document.getElementById("hairTestModal").style.display = "block";
}
function closeHairTest() {
  document.getElementById("hairTestModal").style.display = "none";
}
function submitHairTest() {
  document.getElementById("result").innerText =
    "Based on your answers, we recommend Keshthara Hair Oil 🌿";
}

/* ---------- AUTH POPUP ---------- */
function openAuth() {
  document.getElementById("authPopup").style.display = "flex";
  showLogin();
}
function closeAuth() {
  document.getElementById("authPopup").style.display = "none";
}

function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("loginTab").classList.add("active");
  document.getElementById("registerTab").classList.remove("active");
}

function showRegister() {
  document.getElementById("registerForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerTab").classList.add("active");
  document.getElementById("loginTab").classList.remove("active");
}

/* ---------- LOGIN ---------- */
const loginFormInner = document.getElementById("loginFormInner");
if (loginFormInner) {
  loginFormInner.addEventListener("submit", function (e) {
    e.preventDefault();
    loginUser();
  });
}

function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  fetch(`${API}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(user => {
      localStorage.setItem("loggedUser", JSON.stringify(user));
      closeAuth();
      updateUserUI(user);
    })
    .catch(() => {
      alert("Invalid email or password ❌");
    });
}

/* ---------- REGISTER ---------- */
function registerUser() {
  let valid = true;

  const firstName = document.getElementById("regFirstName").value.trim();
  const lastName = document.getElementById("regLastName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.getElementById("regConfirmPassword").value;

  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");

  [emailError, phoneError, passwordError, confirmPasswordError].forEach(e => {
    e.innerText = "";
    e.style.display = "none";
  });

  if (!email.endsWith("@gmail.com")) {
    emailError.innerText = "Email must end with @gmail.com";
    emailError.style.display = "block";
    valid = false;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    phoneError.innerText = "Phone number must be exactly 10 digits";
    phoneError.style.display = "block";
    valid = false;
  }

  if (password.length < 8) {
    passwordError.innerText = "Password must be at least 8 characters";
    passwordError.style.display = "block";
    valid = false;
  }

  if (password !== confirmPassword) {
    confirmPasswordError.innerText = "Passwords do not match";
    confirmPasswordError.style.display = "block";
    valid = false;
  }

  if (!valid) return;

  fetch(`${API}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstName, lastName, email, phone, password })
  })
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(() => {
      alert("Registration successful ✅ Please login");
      showLogin();
    })
    .catch(() => {
      emailError.innerText = "Email already registered";
      emailError.style.display = "block";
    });
}

/* ---------- PROFILE ---------- */
function handleProfileClick() {
  if (isLoggedIn()) {
    document.getElementById("profileMenu").classList.toggle("hidden");
  } else {
    openAuth();
  }
}

function updateUserUI(user) {
  const profileIcon = document.getElementById("profileIcon");
  profileIcon.innerHTML = `
    <div class="user-circle">
      ${user.firstName.charAt(0).toUpperCase()}
    </div>
  `;
}

/* ---------- LOGOUT ---------- */
function logoutUser() {
  localStorage.removeItem("loggedUser");
  localStorage.removeItem("cart");
  alert("Logged out successfully 👋");
  location.reload();
}

/* ---------- WISHLIST ---------- */
function openWishlist() {
  document.getElementById("profileMenu").classList.add("hidden");
  document.getElementById("wishlistPopup").style.display = "flex";
}
function closeWishlist() {
  document.getElementById("wishlistPopup").style.display = "none";
}

/* ---------- CART ---------- */
function openCart() {
  document.getElementById("cartPopup").style.display = "flex";
}
function closeCart() {
  document.getElementById("cartPopup").style.display = "none";
}

function secureAddToCart(productId) {
  if (!isLoggedIn()) {
    alert("Please login first");
    openAuth();
    return;
  }

  const card = document
    .querySelector(`button[onclick="secureAddToCart(${productId})"]`)
    .closest(".product-card");

  const name = card.querySelector("h3").innerText;
  const price = Number(card.querySelector(".offer").innerText.replace("₹", ""));

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, name, price, quantity: 1 });
  }

  saveCart();
  renderCart();
  openCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty 🛒</p>";
    cartTotal.innerText = "0";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>

        <div class="qty-control">
          <button onclick="decreaseQty(${index})">−</button>
          <span>${item.quantity}</span>
          <button onclick="increaseQty(${index})">+</button>
        </div>

        <span>₹${item.price * item.quantity}</span>
        <button onclick="removeCartItem(${index})">✖</button>
      </div>
    `;
  });

  cartTotal.innerText = total;
}

function increaseQty(index) {
  cart[index].quantity += 1;
  saveCart();
  renderCart();
}

function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
    saveCart();
    renderCart();
  }
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function openCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.quantity;
  });

  document.getElementById("checkoutSubtotal").innerText = subtotal;
  document.getElementById("shippingCharge").innerText = "0";
  document.getElementById("checkoutTotal").innerText = subtotal;

  document.getElementById("placeOrderBtn").disabled = true;
  document.getElementById("shippingMethod").value = "";

  closeCart();
  document.getElementById("checkoutPopup").style.display = "flex";
}



/* ---------- ORDERS ---------- */
function openOrders() {
  if (!isLoggedIn()) {
    alert("Please login first");
    openAuth();
    return;
  }
  alert("My Orders page coming next 🚀");
}

/* ---------- FAQ + INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // FAQ
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector("span");
      if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
        icon.innerText = "+";
      } else {
        answer.style.maxHeight = answer.scrollHeight + "px";
        icon.innerText = "−";
      }
    });
  });

  // Restore user
  const user = getLoggedUser();
  if (user) updateUserUI(user);

  // Restore cart
  updateCartCount();
  renderCart();
});

/* ---------- CLOSE PROFILE MENU ---------- */
document.addEventListener("click", e => {
  const menu = document.getElementById("profileMenu");
  const icon = document.getElementById("profileIcon");
  if (menu && icon && !menu.contains(e.target) && !icon.contains(e.target)) {
    menu.classList.add("hidden");
  }
});
/* ---------- update shipping ---------- */
function updateShipping() {
  const shippingMethod = document.getElementById("shippingMethod").value;
  const placeOrderBtn = document.getElementById("placeOrderBtn");

  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.quantity;
  });

  let shippingCharge = 0;

  if (shippingMethod === "express") {
    shippingCharge = 40;
  }

  document.getElementById("checkoutSubtotal").innerText = subtotal;
  document.getElementById("shippingCharge").innerText = shippingCharge;
  document.getElementById("checkoutTotal").innerText = subtotal + shippingCharge;

  // Enable place order only if shipping selected
  placeOrderBtn.disabled = !shippingMethod;
}
/* ---------- place order ---------- */
function placeOrder() {
  if (cart.length === 0) {
    alert("Cart is empty ❌");
    return;
  }

  // SUCCESS MESSAGE
  alert("Order placed successfully 🎉");

  // 🔥 CLEAR CART COMPLETELY
  cart = [];
  localStorage.removeItem("cart");
  updateCartCount();
  renderCart();

  // CLOSE CHECKOUT
  document.getElementById("checkoutPopup").style.display = "none";
}


