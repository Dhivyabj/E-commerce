const API_BASE = "http://localhost:8080";

// Login user
export const login = (username, password) =>
  fetch(`${API_BASE}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ Username: username, Password: password })
  }).then(res => res.json());

// Get all items
export const getItems = () =>
  fetch(`${API_BASE}/items`).then(res => res.json());

// Add item to cart
export const addToCart = (data, token) =>
  fetch(`${API_BASE}/carts`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  }).then(res => res.json());

// Get cart items
export const getCart = (token) =>
  fetch(`${API_BASE}/carts`, {
    headers: { "Authorization": `Bearer ${token}` }
  }).then(res => res.json());

//  Checkout (create order from cart)
export const checkout = (token) =>
  fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${token}` }
  }).then(res => res.json());

// List all orders
export const getOrders = (token) =>
  fetch(`${API_BASE}/orders`, {
    headers: { "Authorization": `Bearer ${token}` }
  }).then(res => res.json());