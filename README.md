# 🛒 ShopEasy

### 🚀 A Modern Full-Stack E-Commerce Web Application

<p align="center">
  🛍️ Shop • 🔐 Authenticate • 🛒 Cart • 💻 Shop Easily
</p>

---

# 📌 1. Project Description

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
├── screenshots/
│   ├── home.jpeg
│   ├── products.jpeg
│   ├── login.jpeg
│   ├── Register.jpeg
│   └── cart.jpeg
│
├── .gitignore
└── README.md
```

---

# 🚀 5. How to Run the Project

## 📥 Step 1: Clone the Repository

```bash
git clone https://github.com/Kavya579/ShopEasy.git
```

Go into the project folder:

```bash
cd ShopEasy
```

---

## ⚙️ Step 2: Backend Setup

Go to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

### 🌐 Backend URL

```text
http://127.0.0.1:8000/
```

---

## ⚛️ Step 3: Frontend Setup

Open another terminal.

Go to the project folder:

```bash
cd ShopEasy
```

Go to the frontend folder:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

### 🌐 Frontend URL

```text
http://localhost:5173/
```

---

# 🔐 6. Authentication

ShopEasy uses **JWT (JSON Web Token) authentication** for secure user authentication.

## 👤 Authentication Flow

```text
User
  ↓
Register
  ↓
Login
  ↓
Django Authentication API
  ↓
JWT Access Token
  ↓
React Frontend
  ↓
Protected API Requests
  ↓
Django REST API
```

## 🔑 Authentication Features

- 📝 User registration
- 🔐 User login
- 🎟️ JWT access token
- 🔄 JWT refresh token
- 🚪 User logout
- 🛡️ Protected API requests
- 👤 User-specific cart

Users must be authenticated before accessing protected cart functionality.

---

# 🛒 7. Cart Functionality

The shopping cart is connected to the Django backend and database.

## 🛍️ Cart Workflow

```text
Login
  ↓
Browse Products
  ↓
Select Product
  ↓
Add to Cart
  ↓
Cart API
  ↓
Database
  ↓
View Cart
  ↓
Increase / Decrease Quantity
  ↓
Remove Product
  ↓
Calculate Subtotal
  ↓
Calculate Total
```

## 🛒 Cart Features

- ➕ Add products to cart
- 👀 View cart
- 🔢 Increase product quantity
- ➖ Decrease product quantity
- 🗑️ Remove products
- 💵 Automatic subtotal calculation
- 💰 Automatic total calculation
- 💾 Store cart information in database
- 🔄 Retrieve cart information through API

## 🗄️ Cart Database Structure

```text
User
  │
  ▼
Cart
  │
  ├── Cart Item
  │      ├── Product
  │      └── Quantity
  │
  └── Cart Item
         ├── Product
         └── Quantity
```

---

# 📡 8. API Endpoints

ShopEasy uses REST APIs to connect the React frontend with the Django backend.

## 🛍️ Product API

### Get Products

```http
GET /api/products/
```

Returns the available products.

---

## 👤 Authentication APIs

### Login

```http
POST /api/accounts/login/
```

Used to authenticate users and obtain JWT tokens.

### Refresh Token

```http
POST /api/accounts/token/refresh/
```

Used to refresh the JWT access token.

---

## 🛒 Cart APIs

### Get Cart

```http
GET /api/cart/
```

Returns the authenticated user's cart.

### Add Product to Cart

```http
POST /api/cart/
```

Adds a product to the user's cart.

### Update Cart Item

```http
PUT /api/cart/items/<id>/
```

Updates the quantity of a cart item.

### Remove Cart Item

```http
DELETE /api/cart/items/<id>/
```

Removes a product from the cart.

---

# 📸 9. Screenshots

## 🏠 Home Page

The home page includes:

- ShopEasy navigation
- Hero section
- Featured products
- Product information
- Stock availability
- Add to Cart buttons
- About section
- Footer

<img width="1600" height="836" alt="home" src="https://github.com/user-attachments/assets/c35a5477-80ab-4b51-9c6a-357a90da4e3f" />

---

## 🛍️ Products Section

The products section displays:

- Product images
- Product name
- Product description
- Product price
- Product brand
- Stock availability
- Add to Cart button

<img width="1600" height="851" alt="products" src="https://github.com/user-attachments/assets/36806960-3388-445c-8eff-5b94057d2bcc" />

---

## 🔐 Login Page

Users can securely log in using their username and password.

<img width="1600" height="766" alt="login" src="https://github.com/user-attachments/assets/6b9b16ba-988d-447a-86a5-4456e2f02ff9" />

---

## 📝 Registration Page

New users can create an account using the registration form.

<img width="1600" height="780" alt="Register" src="https://github.com/user-attachments/assets/e35b2405-7604-4bd1-99f3-aac316ba4bfe" />

---

## 🛒 Shopping Cart

Users can:

- View cart items
- Increase quantity
- Decrease quantity
- Remove products
- View subtotals
- View total amount

<img width="1600" height="663" alt="cart" src="https://github.com/user-attachments/assets/75f5fc4f-af69-4052-acf3-b2fef18a0cab" />

---

# 🔮 10. Future Improvements

The following features can be added in future versions:

- 🔎 Product search
- 🗂️ Product categories
- 🎚️ Product filtering
- ❤️ Wishlist
- 📍 Delivery address
- 🛒 Checkout system
- 📦 Order placement
- 📋 Order history
- 💳 Online payment integration
- ⭐ Product reviews and ratings
- 👤 User profile
- 🧑‍💼 Admin dashboard
- 📊 Order management
- 📧 Email notifications
- 🔔 Order status notifications

---

# 📚 11. What I Learned

Through this project, I gained practical experience in:

- ⚛️ Building React.js applications
- 🐍 Developing Django applications
- 🔌 Creating REST APIs using Django REST Framework
- 🔗 Connecting React frontend with Django backend
- 🔐 Implementing JWT authentication
- 📡 Using Axios for API communication
- 🗄️ Designing database models
- 🔄 Working with Django migrations
- 🛠️ Implementing CRUD operations
- 🧠 Managing React state
- 🛒 Building shopping cart functionality
- 🖼️ Handling product images
- 🌐 Configuring CORS
- 📦 Managing Python and Node.js dependencies
- 🌱 Using Git and GitHub
- 🔄 Managing frontend-backend integration

---

# 🧪 12. Project Testing

The following functionality has been tested:

- ✅ User registration
- ✅ User login
- ✅ JWT authentication
- ✅ Product listing
- ✅ Product images
- ✅ Product stock status
- ✅ Add to Cart
- ✅ Cart retrieval
- ✅ Increase quantity
- ✅ Decrease quantity
- ✅ Remove cart item
- ✅ Subtotal calculation
- ✅ Total calculation
- ✅ Cart persistence
- ✅ Frontend-backend API communication

---

# ⭐ 13. Project Status

## 🟢 Completed

ShopEasy currently provides a functional full-stack e-commerce application with:

- 🛍️ Product browsing
- 👤 User registration
- 🔐 User login
- 🎟️ JWT authentication
- 🗄️ Database integration
- 🛒 Shopping cart
- ➕ Quantity management
- 🗑️ Remove from Cart
- 💰 Cart total calculation
- 🖼️ Product image display
- 🔗 React-Django API integration

---

# 👩‍💻 14. Author

## 🛒 ShopEasy E-Commerce Project

Developed using:

- ⚛️ React.js
- 🐍 Django REST Framework
- 🗄️ MySQL

### 🔗 GitHub Repository

https://github.com/Kavya579/ShopEasy

---

<p align="center">

## ⭐ If you like this project, consider giving it a star!

### Built with ❤️ using React.js + Django

</p>
