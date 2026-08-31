function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onBack,
}) {

  // ================= TOTAL =================

  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.product_price) *
        Number(item.quantity),
    0
  );


  return (
    <div className="cart-page">

      {/* BACK BUTTON */}

      <button
        className="back-button"
        onClick={onBack}
      >
        ← Continue Shopping
      </button>


      {/* TITLE */}

      <h1>
        Shopping Cart
      </h1>


      {/* EMPTY CART */}

      {cart.length === 0 ? (

        <div className="empty-cart">

          <h2>
            Your cart is empty 🛒
          </h2>

          <p>
            Add some products to your cart.
          </p>

          <button
            className="shop-now"
            onClick={onBack}
          >
            Start Shopping
          </button>

        </div>

      ) : (

        <>

          {/* CART ITEMS */}

          {cart.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              {/* PRODUCT IMAGE */}

              <div className="cart-product-image">

                {item.product_image ? (

                  <img
                    src={item.product_image}
                    alt={item.product_name}
                  />

                ) : (

                  <div>
                    No Image
                  </div>

                )}

              </div>


              {/* PRODUCT DETAILS */}

              <div className="cart-product-details">

                <h2>
                  {item.product_name}
                </h2>

                <p>
                  Price: ₹
                  {Number(
                    item.product_price
                  ).toFixed(2)}
                </p>


                {/* QUANTITY */}

                <div className="quantity-controls">

                  <button
                    onClick={() =>
                      onDecrease(item.id)
                    }
                  >
                    −
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      onIncrease(item.id)
                    }
                  >
                    +
                  </button>

                </div>


                {/* REMOVE */}

                <button
                  className="remove-button"
                  onClick={() =>
                    onRemove(item.id)
                  }
                >
                  🗑 Remove
                </button>

              </div>


              {/* SUBTOTAL */}

              <div className="cart-subtotal">

                <strong>
                  Subtotal
                </strong>

                <p>
                  ₹
                  {(
                    Number(item.product_price) *
                    Number(item.quantity)
                  ).toFixed(2)}
                </p>

              </div>

            </div>

          ))}


          {/* TOTAL */}

          <div className="cart-total">

            <h2>
              Total: ₹
              {total.toFixed(2)}
            </h2>


            <button
              className="checkout-button"
              onClick={() =>
                alert(
                  "Checkout will be available soon!"
                )
              }
            >
              Proceed to Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;