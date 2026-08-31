# 🛒 ShopEasy - Full Stack E-Commerce Website

ShopEasy is a full-stack e-commerce web application built using **React.js** for the frontend and **Django REST Framework** for the backend.

The application allows users to browse products, register and log in securely, add products to a shopping cart, manage cart quantities, and remove items from the cart.

---

## ✨ Features

### 👤 User Authentication

- User registration
- User login
- JWT authentication
- User logout
- Protected cart functionality

### 🛍️ Products

- Product listing
- Product images
- Product name and description
- Product price
- Product brand
- Stock availability
- Out-of-stock indication

### 🛒 Shopping Cart

- Add products to cart
- View cart
- Increase product quantity
- Decrease product quantity
- Remove products
- Automatic subtotal calculation
- Automatic total calculation
- Cart stored in the backend database

### 🎨 Frontend

- Responsive React interface
- Navigation bar
- Hero section
- Featured products
- About section
- Footer
- Login and registration pages
- Shopping cart page

### ⚙️ Backend

- Django REST Framework
- REST APIs
- JWT authentication
- Cart API
- Product API
- Accounts API
- Database models
- Django Admin support
- CORS configuration

---

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend

- Python
- Django
- Django REST Framework
- Simple JWT
- CORS Headers

### Database

- MySQL

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Django Admin

---

## 📁 Project Structure

```text
ShopEasy/
│
├── backend/
│   ├── accounts/
│   ├── cart/
│   ├── products/
│   ├── orders/
│   ├── payments/
│   ├── reviews/
│   ├── config/
│   ├── media/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Cart.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── READM
