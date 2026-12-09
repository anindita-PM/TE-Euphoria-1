function CartPreview({
  cart,
  subtotal,
  discount,
  finalAmount,
  goToCart
}) {
  return (
    <div className="cart-preview">

      <h3>Shopping Cart</h3>

      {cart.length === 0 ? (
        <div className="empty-preview">
          <p>Your cart is empty!</p>
        </div>
      ) : (
        <>
          <div className="preview-items">
            {cart.map((item) => (
              <div className="preview-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="preview-item-info">
                  <h4>{item.name}</h4>

                  <p>Qty: {item.quantity}</p>

                  <strong>
                    ₹{(Number(item.price) * item.quantity).toFixed(2)}
                  </strong>
                </div>

              </div>
            ))}
          </div>

          <div className="preview-summary">

            <div>
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div>
              <span>Discount</span>
              <span className="discount">
                -₹{discount.toFixed(2)}
              </span>
            </div>

            <div className="preview-total">
              <strong>Total Amount</strong>
              <strong>₹{finalAmount.toFixed(2)}</strong>
            </div>

          </div>

          <button
            className="view-details-btn"
            onClick={goToCart}
          >
            View Details
          </button>

        </>
      )}

      <button
        className="full-cart-btn"
        onClick={goToCart}
      >
        Go to Full Cart →
      </button>

    </div>
  );
}

export default CartPreview;