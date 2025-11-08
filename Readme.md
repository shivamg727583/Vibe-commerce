# 🛒 Mock E-Commerce Cart (Full Stack Project)

A full-stack shopping cart application built for **Vibe Commerce Screening**.  
It demonstrates frontend, backend, and database integration — including authentication, product listing, cart management, checkout, and user profile features.

---

## 🚀 Project Overview

This is a **mock e-commerce platform** where users can:
- Browse and add products to a shopping cart
- Create an account, log in, and save their cart
- Update profile details and add mock payment cards
- Checkout and generate a mock receipt (no real payments)

Everything is connected through REST APIs — built with **Node.js + Express + MongoDB**, and displayed using a **React (Vite) + TailwindCSS** frontend.

---

## 🧩 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React (Vite), TailwindCSS, Axios, React Router |
| **Backend** | Node.js, Express, MongoDB, JWT Authentication |
| **Database** | MongoDB (Mongoose ODM) |
| **API Source** | [Fake Store API](https://fakestoreapi.com/) for product data |
| **Auth** | JWT + bcrypt for password hashing |

---

## 🏗️ Folder Structure

```
mock-ecom-cart/
│
├── backend/
│   ├── server.js
│   ├── .env.example
│   ├── package.json
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Receipt.js
│   └── routes/
│       ├── auth.js
│       ├── products.js
│       ├── cart.js
│       ├── checkout.js
│       └── profile.js
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── api/api.js
        ├── styles.css
        ├── components/
        └── pages/
```

---

## ⚙️ Backend Setup (Node.js + Express + MongoDB)

### 🧠 Features
- JWT Authentication (Register / Login)
- Product fetching from Fake Store API (with caching)
- User cart stored in MongoDB
- Checkout endpoint generates receipts
- Profile & mock card management
- Bcrypt password hashing
- RESTful architecture

### 🪄 Setup

```bash
cd backend
npm install
cp .env.example .env
```

#### Example `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mock_ecom
JWT_SECRET=mysecret
FAKESTORE_TTL_SECONDS=3600
```

#### Run backend:
```bash
npm run dev
```

Backend will run at 👉 **http://localhost:3000**

---

## 💻 Frontend Setup (React + Vite + Tailwind)

### 🧠 Features
- Modern, responsive UI with TailwindCSS
- React Router for navigation
- Axios for API calls
- User authentication flow
- Dynamic product grid with “Add to Cart”
- Cart, Checkout, Profile
- JWT token stored in localStorage

### 🪄 Setup

```bash
cd frontend
npm install
```

Create a `.env` file:
```
VITE_API_URL=http://localhost:3000/
```

Start frontend:
```bash
npm run dev
```

Frontend will run at 👉 **http://localhost:5173**

---

## 🔐 Authentication Flow

- **Register** → `POST /auth/register`
- **Login** → `POST /auth/login`
- On login, a JWT token is stored in `localStorage`.
- All subsequent API calls include the token:
  ```
  Authorization: Bearer <token>
  ```
- Middleware validates the token and grants access to protected routes.

---

## 🧾 API Endpoints Summary

| Endpoint | Method | Description |
|-----------|---------|-------------|
| `/auth/register` | POST | Register new user |
| `/auth/login` | POST | Login existing user |
| `/products` | GET | Fetch products from Fake Store API |
| `/cart` | GET | Get user’s current cart |
| `/cart` | POST | Add item to cart |
| `/cart/:id` | DELETE | Remove item from cart |
| `/cart` | PUT | Update item quantity |
| `/checkout` | POST | Create mock receipt |
| `/profile` | GET | Get user profile |


---

## 🧠 How It Works (Flow)

1. **User registers or logs in** (JWT token stored locally)
2. **Frontend fetches products** via `/products`
3. **Add to Cart** → sends product info to `/cart`
4. **Cart** page shows items and total from `/cart`
5. **Checkout** → posts to `/checkout`, creates receipt & clears cart
6. **Profile** → manage name and mock cards via `/profile`

---

## 👨‍💻 Author

**Shivam Gupta**  
📧 shivamg727583@gmail.com  
 

---

## 🪪 License
This project is open-source and available under the [MIT License](LICENSE).
