Ecommerce App
A simple full‑stack e‑commerce application built with Go (Gin + Gorm) for the backend and React (Vite + Tailwind) for the frontend.
Features include user authentication, item listing, cart management, and order checkout.


Features
- User registration & login with JWT authentication
- Item listing (seeded products in database)
- Add to cart & view cart items
- Checkout → converts cart into an order
- Order history per user
- Responsive frontend with Tailwind styling


Tech Stack
Backend
- Go (Gin framework)
- Gorm ORM
- SQLite (development DB)
Frontend
- React (Vite)
- Tailwind CSS
- React Toastify (notifications)

⚙️ Setup Instructions
1. Clone the Repository
git clone https://github.com/<your-username>/ecommerce-app.git
cd ecommerce-app


2. Backend Setup
cd backend
go mod tidy
go run main.go


Backend runs on http://localhost:8080.
3. Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on http://localhost:5173.

📑 API Endpoints
Auth
- POST /register → Register new user
- POST /login → Login and get JWT
Items
- GET /items → List all shop items
Cart
- POST /cart → Add item to cart
- GET /cart → Get user’s cart
Orders
- POST /checkout → Convert cart into order
- GET /orders → List user’s orders

🗄 Database Seeding
On backend startup, items are seeded automatically:
- Laptop – ₹75000
- Smartphone – ₹30000
- Headphones – ₹2000
- Keyboard – ₹1500
- Monitor – ₹12000

📸 Screenshots
-Login 
<img width="1870" height="942" alt="image" src="https://github.com/user-attachments/assets/2c1d9a61-c66a-479a-8319-c136e5c0d201" />

- Shop page with item listing
  <img width="1878" height="883" alt="image" src="https://github.com/user-attachments/assets/8efdedac-15de-420a-92ac-914e81280cc9" />

- Cart page with added items
  <img width="1904" height="844" alt="image" src="https://github.com/user-attachments/assets/e457ff2a-687d-45cb-9f5e-695cd81c0674" />

- Order history page
  <img width="1900" height="775" alt="image" src="https://github.com/user-attachments/assets/76c661b5-6e46-4a4a-ad37-d9577549c907" />


🔒 Notes
- JWT token is required for protected routes (/cart, /checkout, /orders).
- .env file should store secrets (e.g., DB path, JWT secret).


