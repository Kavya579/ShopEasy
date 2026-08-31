# 🛒 ShopEasy

### 🚀 A Modern Full-Stack E-Commerce Web Application

<p align="center">
  🛍️ Shop • 🔐 Authenticate • 🛒 Cart • 💻 Shop Easily
</p>

---

## 📌 1. Project Description

**ShopEasy** is a full-stack e-commerce web application developed using **React.js** for the frontend and **Django REST Framework** for the backend.

The application provides a simple and user-friendly shopping experience where users can browse products, create an account, securely log in, add products to their cart, manage quantities, remove items, and view the total cart amount.

The project demonstrates **frontend-backend integration, REST API development, JWT authentication, database management, and shopping cart functionality**.

---

# ✨ 2. Features

## 👤 User Authentication

- 📝 User registration
- 🔐 User login
- 🎟️ JWT authentication
- 🚪 Logout
- 🛡️ Protected API requests

## 🛍️ Product Features

- 📦 Product listing
- 🖼️ Product images
- 💰 Product pricing
- 🏷️ Brand information
- 📊 Stock availability
- 🚫 Out-of-stock indication
- 🛒 Add to Cart

## 🛒 Shopping Cart

- ➕ Add products
- 🔢 Increase quantity
- ➖ Decrease quantity
- 🗑️ Remove products
- 💵 Automatic subtotal calculation
- 💰 Automatic total calculation
- 💾 Database-backed cart
- 🔄 Cart persistence after refresh

## 🎨 User Interface

- 🏠 Home page
- 🧭 Navigation bar
- 🖼️ Hero section
- ⭐ Featured products
- 🔐 Login page
- 📝 Registration page
- 🛒 Cart page
- 📖 About section
- 📞 Footer

---

# 🛠️ 3. Technologies Used

## 🎨 Frontend

| Technology | Purpose |
|---|---|
| ⚛️ React.js | User interface |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| Axios | API communication |
| Vite | Development environment |

## ⚙️ Backend

| Technology | Purpose |
|---|---|
| 🐍 Python | Backend programming |
| Django | Web framework |
| Django REST Framework | REST APIs |
| Simple JWT | Authentication |
| CORS Headers | Frontend-backend communication |

## 🗄️ Database

- MySQL

## 🔧 Tools

- Visual Studio Code
- Git
- GitHub
- Django Admin
- PowerShell

---

# 📁 4. Project Structure

```text
ShopEasy/
│
├── backend/
│   │
│   ├── accounts/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── cart/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── products/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   │
│   ├── orders/
│   ├── payments/
│   ├── reviews/
│   │
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   ├── media/
│   │   └── products/
│   │
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Cart.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md

🚀 5. How to Run the Project
Step 1 — Clone the Repository
git clone https://github.com/Kavya579/ShopEasy.git

Go into the project:

cd ShopEasy
Step 2 — Backend Setup

Go to the backend folder:

cd backend

Create a virtual environment:

python -m venv venv

Activate the virtual environment on Windows:

venv\Scripts\activate

Install the required packages:

pip install -r requirements.txt

Run migrations:

python manage.py makemigrations
python manage.py migrate

Start the Django server:

python manage.py runserver

Backend server:

http://127.0.0.1:8000/
Step 3 — Frontend Setup

Open another terminal.

Go to the project root:

cd ShopEasy

Go to the frontend:

cd frontend

Install dependencies:

npm install

Start the React development server:

npm run dev

Frontend:

http://localhost:5173/
🔐 6. Authentication

ShopEasy uses JWT-based authentication.

Authentication Flow
User
  ↓
Register / Login
  ↓
Django Authentication API
  ↓
JWT Access Token
  ↓
React Application
  ↓
Protected API Requests
  ↓
Django REST API

Users must be authenticated to access protected cart functionality.

🛒 7. Cart Functionality

The shopping cart is connected to the Django backend and database.

Cart Flow
Login
  ↓
Browse Products
  ↓
Add Product
  ↓
Cart API
  ↓
Database
  ↓
View Cart
  ↓
Increase / Decrease Quantity
  ↓
Remove Item
  ↓
Calculate Subtotal
  ↓
Calculate Total
Cart Features
Add products to cart
View cart
Increase quantity
Decrease quantity
Remove products
Calculate subtotal
Calculate total
Store cart data in the database
Retrieve cart after refreshing the page
📡 8. API Endpoints
🛍️ Products
Get Products
GET /api/products/
👤 Authentication
Login
POST /api/accounts/login/
Refresh Token
POST /api/accounts/token/refresh/
🛒 Cart
Get Cart
GET /api/cart/
Add Product to Cart
POST /api/cart/
Update Cart Item
PUT /api/cart/items/<id>/
Remove Cart Item
DELETE /api/cart/items/<id>/
📸 9. Screenshots

Screenshots of the application can be added below.

🏠 Home Page

Add your Home Page screenshot here.

🛍️ Products

Add your Products screenshot here.

🔐 Login Page

Add your Login screenshot here.

📝 Registration Page

Add your Registration screenshot here.

🛒 Shopping Cart

Add your Shopping Cart screenshot here.

🔮 10. Future Improvements

The following features can be added in future versions:

🔎 Product search
🗂️ Product categories
🎚️ Product filtering
❤️ Wishlist
📍 Delivery address
🛒 Checkout system
📦 Order placement
📋 Order history
💳 Online payment integration
⭐ Product reviews and ratings
👤 User profile
🧑‍💼 Admin dashboard
📊 Order management
📧 Email notifications
🔔 Order status notifications
📚 11. What I Learned

Through this project, I gained practical experience in:

Building React applications
Creating REST APIs using Django REST Framework
Connecting React with Django
JWT authentication
Axios API integration
Database modelling
Django migrations
CRUD operations
React state management
Protected API requests
Shopping cart implementation
Handling product images
Git version control
GitHub repository management
Frontend and backend integration
🧪 12. Project Testing

The following features have been tested:

✅ User registration
✅ User login
✅ JWT authentication
✅ Product listing
✅ Product images
✅ Stock status
✅ Add to Cart
✅ Cart retrieval
✅ Increase quantity
✅ Decrease quantity
✅ Remove item
✅ Subtotal calculation
✅ Total calculation
✅ Cart persistence
⭐ 13. Project Status
🟢 Completed

ShopEasy currently provides a functional full-stack e-commerce foundation with:

Product browsing
User registration
User login
JWT authentication
Database integration
Shopping cart
Quantity management
Remove from Cart
Cart total calculation
👩‍💻 14. Author
ShopEasy E-Commerce Project

Built with:

⚛️ React.js
🐍 Django REST Framework
🗄️ MySQL

GitHub Repository

https://github.com/Kavya579/ShopEasy

<p align="center">
⭐ If you like this project, consider givi
