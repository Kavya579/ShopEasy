import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import Register from "./Register";
import Login from "./Login";
import Cart from "./Cart";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [username, setUsername] = useState("");

  // ================= PRODUCTS =================

  useEffect(() => {
    axios
      .get(`${API_URL}/api/products/`)
      .then((response) => {
        console.log("API Response:", response.data);
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("API Error:", error);
        setError("Unable to load products.");
        setLoading(false);
      });
  }, []);

  // ================= LOAD CART =================

  const loadCart = async () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      setCart([]);
      return;
    }

    try {
      const response = await axios.get(
        `${API_URL}/api/cart/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Cart Response:", response.data);

      setCart(response.data.items || []);
    } catch (error) {
      console.error("Cart Error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        setUsername("");
        setCart([]);
      }
    }
  };

  // ================= LOAD CART AFTER LOGIN =================

  useEffect(() => {
    if (username) {
      loadCart();
    }
  }, [username]);

  // ================= IMAGE =================

  const getImage = (product) => {
    if (
      product.images &&
      product.images.length > 0 &&
      product.images[0].image
    ) {
      return product.images[0].image;
    }

    return "https://via.placeholder.com/500x400?text=No+Image";
  };

  // ================= ADD TO CART =================

  const addToCart = async (product) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      alert("Please login before adding products to your cart.");
      setPage("login");
      return;
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/cart/`,
        {
          product_id: product.id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Added to cart:", response.data);

      setCart(response.data.items || []);

      alert(`${product.name} added to cart!`);
    } catch (error) {
      console.error("Add Cart Error:", error);

      if (error.response?.data?.error) {
        alert(error.response.data.error);
      } else {
        alert("Unable to add product to cart.");
      }
    }
  };

  // ================= REMOVE ITEM =================

  const removeItem = async (itemId) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      return;
    }

    try {
      const response = await axios.delete(
        `${API_URL}/api/cart/items/${itemId}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Item removed:", response.data);

      setCart(response.data.items || []);
    } catch (error) {
      console.error("Remove Cart Error:", error);

      alert("Unable to remove item.");
    }
  };

  // ================= CHANGE QUANTITY =================

  const changeQuantity = async (itemId, quantity) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      return;
    }

    if (quantity < 1) {
      await removeItem(itemId);
      return;
    }

    try {
      const response = await axios.put(
        `${API_URL}/api/cart/items/${itemId}/`,
        {
          quantity: quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Quantity updated:", response.data);

      setCart(response.data.items || []);
    } catch (error) {
      console.error("Quantity Error:", error);

      if (error.response?.data?.error) {
        alert(error.response.data.error);
      } else {
        alert("Unable to update quantity.");
      }
    }
  };

  // ================= CART COUNT =================

  const cartCount = cart.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  // ================= LOGIN =================

  const handleLogin = async (loggedInUsername) => {
    setUsername(loggedInUsername);

    await loadCart();

    setPage("home");
  };

  // ================= LOADING =================

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading products...</h2>
      </div>
    );
  }

  // ================= ERROR =================

  if (error) {
    return (
      <div className="error">
        <h2>{error}</h2>

        <p>
          Make sure the Django server is running.
        </p>
      </div>
    );
  }

  // ================= CART PAGE =================

  if (page === "cart") {
    return (
      <Cart
        cart={cart}

        onIncrease={(itemId) => {
          const item = cart.find(
            (item) => item.id === itemId
          );

          if (item) {
            changeQuantity(
              itemId,
              Number(item.quantity) + 1
            );
          }
        }}

        onDecrease={(itemId) => {
          const item = cart.find(
            (item) => item.id === itemId
          );

          if (item) {
            changeQuantity(
              itemId,
              Number(item.quantity) - 1
            );
          }
        }}

        onRemove={(itemId) => {
          removeItem(itemId);
        }}

        onBack={() => setPage("home")}
      />
    );
  }

  // ================= LOGIN PAGE =================

  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onBack={() => setPage("home")}
      />
    );
  }

  // ================= REGISTER PAGE =================

  if (page === "register") {
    return (
      <div className="register-page">

        <button
          className="back-button"
          onClick={() => setPage("home")}
        >
          ← Back to Shop
        </button>

        <Register />

      </div>
    );
  }

  // ================= HOME =================

  return (
    <div className="app">

      {/* HEADER */}

      <header className="header">

        <div className="logo">
          ShopEasy
        </div>

        <nav>

          <a href="/">
            Home
          </a>

          <a href="#products">
            Products
          </a>

          <a href="#about">
            About
          </a>

          <a href="#contact">
            Contact
          </a>

        </nav>

        <div className="header-buttons">

          {!username ? (
            <>
              <button
                className="login-btn"
                onClick={() => setPage("login")}
              >
                Login
              </button>

              <button
                className="register-btn"
                onClick={() => setPage("register")}
              >
                Register
              </button>
            </>
          ) : (
            <>
              <span
                style={{
                  padding: "10px 15px",
                  fontWeight: "bold",
                  color: "#ff7a00",
                }}
              >
                Hi, {username}
              </span>

              <button
                className="login-btn"
                onClick={() => {
                  localStorage.removeItem(
                    "access_token"
                  );

                  localStorage.removeItem(
                    "refresh_token"
                  );

                  setUsername("");
                  setCart([]);
                  setPage("home");
                }}
              >
                Logout
              </button>
            </>
          )}

          {/* CART */}

          <button
            className="cart-btn"
            onClick={() => {

              if (!username) {
                alert(
                  "Please login to view your cart."
                );

                setPage("login");

                return;
              }

              setPage("cart");

            }}
          >
            🛒 Cart ({cartCount})
          </button>

        </div>

      </header>


      {/* HERO */}

      <section className="hero-section">

        <div className="hero-content">

          <p className="small-title">
            WELCOME TO SHOPEASY
          </p>

          <h1>
            Find Everything
            <br />
            You Love.
          </h1>

          <p className="hero-text">
            Discover amazing products at great prices.
            Shop smartphones, smart watches,
            headphones, laptops and more.
          </p>

          <button
            className="shop-now"
            onClick={() => {

              document
                .getElementById("products")
                .scrollIntoView({
                  behavior: "smooth",
                });

            }}
          >
            Shop Now →
          </button>

        </div>

      </section>


      {/* PRODUCTS */}

      <section
        id="products"
        className="products-section"
      >

        <div className="section-heading">

          <p>
            OUR PRODUCTS
          </p>

          <h2>
            Featured Products
          </h2>

          <span>
            Explore our latest and most popular products
          </span>

        </div>


        <div className="product-grid">

          {products.map((product) => {

            const outOfStock =
              Number(product.stock) === 0;

            return (

              <div
                className="product-card"
                key={product.id}
              >

                {/* IMAGE */}

                <div className="product-image-container">

                  {product.images &&
                  product.images.length > 0 ? (

                    <img
                      src={getImage(product)}
                      alt={product.name}
                      className="product-image"
                    />

                  ) : (

                    <div className="no-image">
                      No Image
                    </div>

                  )}

                  {outOfStock && (

                    <span className="stock-label">
                      Out of Stock
                    </span>

                  )}

                </div>


                {/* PRODUCT INFO */}

                <div className="product-info">

                  <h3>
                    {product.name}
                  </h3>

                  <p className="description">
                    {product.description}
                  </p>

                  <div className="price">
                    ₹{product.price}
                  </div>

                  <div className="product-details">

                    <span>
                      <strong>
                        Brand:
                      </strong>{" "}
                      {product.brand}
                    </span>

                    <span>
                      <strong>
                        Stock:
                      </strong>{" "}
                      {product.stock}
                    </span>

                  </div>


                  {/* CART BUTTON */}

                  {outOfStock ? (

                    <button
                      className="out-stock-button"
                      disabled
                    >
                      Out of Stock
                    </button>

                  ) : (

                    <button
                      className="add-cart-button"
                      onClick={() =>
                        addToCart(product)
                      }
                    >
                      🛒 Add to Cart
                    </button>

                  )}

                </div>

              </div>

            );

          })}

        </div>

      </section>


      {/* ABOUT */}

      <section
        id="about"
        className="about-section"
      >

        <h2>
          Why Shop With Us?
        </h2>

        <div className="features">

          <div className="feature">

            <div>
              🚚
            </div>

            <h3>
              Fast Delivery
            </h3>

            <p>
              Quick and reliable delivery
              to your doorstep.
            </p>

          </div>


          <div className="feature">

            <div>
              🔒
            </div>

            <h3>
              Secure Payment
            </h3>

            <p>
              Your payments are safe
              and secure.
            </p>

          </div>


          <div className="feature">

            <div>
              ⭐
            </div>

            <h3>
              Quality Products
            </h3>

            <p>
              Carefully selected products
              for you.
            </p>

          </div>


          <div className="feature">

            <div>
              💬
            </div>

            <h3>
              Customer Support
            </h3>

            <p>
              We are always here to help you.
            </p>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer
        id="contact"
        className="footer"
      >

        <h2>
          ShopEasy
        </h2>

        <p>
          Your one-stop destination
          for quality products.
        </p>

        <p>
          © 2026 ShopEasy.
          All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;