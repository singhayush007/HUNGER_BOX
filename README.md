# 🍔 HungerBox — Food Delivery Web Application

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/singhayush007/hungerbox?style=flat-square)
![GitHub forks](https://img.shields.io/github/forks/singhayush007/hungerbox?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/singhayush007/hungerbox?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![Made with React](https://img.shields.io/badge/Stack-React_+_Node.js_+_MongoDB-61DAFB?style=flat-square&logo=react&logoColor=white)

**A production-ready full-stack food delivery application built with React, Node.js, Express, MongoDB, and Razorpay.**

[🐛 Report Bug](https://github.com/singhayush007/hungerbox/issues) · [✨ Request Feature](https://github.com/singhayush007/hungerbox/issues)

</div>

---

## 📸 Screenshot

<div align="center">
  <img src="frontend/src/assets/hungerbox.png" alt="HungerBox Screenshot" width="100%" style="border-radius: 12px; border: 1px solid #e5e7eb;" />
</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#️-folder-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Running the App](#️-running-the-app)
- [Deployment](#️-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🧠 About

**HungerBox** is a full-stack food delivery web application where users can browse restaurants, add items to cart, place orders, and pay securely via Razorpay (UPI / Card / NetBanking). It includes a dedicated Admin Panel for managing food items, orders, and delivery statuses — all backed by MongoDB.

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure sign-up/sign-in with token-based auth
- 🍽️ **Food Menu** — Browse food items by category with images and prices
- 🛒 **Cart System** — Add, remove, and manage cart items in real time
- 💳 **Razorpay Payments** — UPI, Credit/Debit Card, and NetBanking support
- 📦 **Cash on Delivery** — COD option available at checkout
- 📋 **Order Tracking** — Users can view their order history and live status
- 🛠️ **Admin Panel** — Add/remove food items, view all orders, update delivery status
- 🖼️ **Image Uploads** — Food item images stored and served via the backend
- 📱 **Responsive Design** — Works seamlessly on desktop and mobile

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 18 (Vite) |
| Admin Panel | React 18 (Vite) |
| Backend | Node.js + Express |
| Language | JavaScript (JSX) |
| Database | MongoDB + Mongoose |
| Authentication | JWT (jsonwebtoken) |
| Payments | Razorpay |
| File Uploads | Multer |
| HTTP Client | Axios |
| Notifications | React Toastify |
| Dev Server | Nodemon |
| Deployment | Vercel / Render |

---

## 🗂️ Folder Structure

```
food-del/
│
├── backend/                        # Node.js + Express API
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   ├── cartController.js       # Cart logic
│   │   ├── foodController.js       # Food CRUD
│   │   ├── orderController.js      # Order + Razorpay payment
│   │   └── userController.js       # Auth (register/login)
│   ├── middleware/
│   │   └── auth.js                 # JWT auth middleware
│   ├── models/
│   │   ├── foodModel.js            # Food schema
│   │   ├── orderModel.js           # Order schema
│   │   └── userModel.js            # User schema
│   ├── routes/
│   │   ├── cartRoute.js
│   │   ├── foodRoute.js
│   │   ├── orderRoute.js
│   │   └── userRoute.js
│   ├── uploads/                    # Uploaded food images
│   ├── .env                        # Environment variables
│   └── server.js                   # Express app entry point
│
├── frontend/                       # React user-facing app (Vite)
│   ├── src/
│   │   ├── assets/                 # Images, icons, static data
│   │   ├── components/             # Navbar, Footer, FoodItem, etc.
│   │   ├── Context/
│   │   │   └── StoreContext.jsx    # Global state (cart, token, food list)
│   │   └── pages/                  # Home, Cart, PlaceOrder, MyOrders, Verify
│   ├── index.html
│   └── vite.config.js
│
└── admin/                          # React admin panel (Vite)
    ├── src/
    │   ├── assets/
    │   ├── components/             # Navbar, Sidebar
    │   └── pages/                  # Add, List, Orders
    ├── index.html
    └── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm
- A [MongoDB Atlas](https://mongodb.com/atlas) cluster
- A [Razorpay](https://dashboard.razorpay.com) account (Test mode available)

### 1. Clone the repository

```bash
git clone https://github.com/singhayush007/hungerbox.git
cd hungerbox
```

### 2. Install dependencies

Install dependencies for all three parts:

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../admin && npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend/` folder (see [Environment Variables](#-environment-variables) below).

### 4. Whitelist your IP on MongoDB Atlas

Go to **MongoDB Atlas → Network Access → Add IP Address** and add `0.0.0.0/0` for open access during development.

### 5. Run the app

Open **3 separate terminals** and run:

```bash
# Terminal 1 — Backend
cd backend
npm run server

# Terminal 2 — Frontend
cd frontend
npm run dev

# Terminal 3 — Admin Panel
cd admin
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
# JWT
JWT_SECRET="your_jwt_secret_key"

# MongoDB
MONGODB_URI="mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/food-del?appName=Cluster0"

# Razorpay
RAZORPAY_KEY_ID="rzp_test_xxxxxxxxxxxx"
RAZORPAY_KEY_SECRET="xxxxxxxxxxxxxxxxxxxx"
```

---

## ▶️ Running the App

| Service | Command | URL |
|---------|---------|-----|
| Backend API | `npm run server` | http://localhost:4000 |
| Frontend | `npm run dev` | http://localhost:5173 |
| Admin Panel | `npm run dev` | http://localhost:5174 |

### Razorpay Test Credentials

| Method | Details |
|--------|---------|
| UPI | `success@razorpay` |
| Card | `4111 1111 1111 1111` · Any future expiry · CVV `123` |

---

## ☁️ Deployment

### Backend → Render / Railway

1. Push code to GitHub
2. Create a new Web Service on [Render](https://render.com)
3. Set root directory to `backend`
4. Add all environment variables
5. Start command: `node server.js`

### Frontend & Admin → Vercel

1. Import repository on [Vercel](https://vercel.com)
2. Set root directory to `frontend` (or `admin` for admin panel)
3. Build command: `npm run build`
4. Update the backend API URL from `http://localhost:4000` to your deployed Render URL

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
