
import { Link, Navigate } from "react-router-dom";
import Checkout from "../components/Checkout";

function CheckoutPage({
  cart,
  subtotal,
  discount,
  finalAmount,
  onCheckout,
  orderSuccess,
}) {
  // Show success after placing an order
  if (orderSuccess) {
    return (
      <div className="success-message">
        <h3>Order Successful!</h3>
        <p>{orderSuccess}</p>

        <Link to="/" className="btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  // Prevent checkout with an empty cart
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className="checkout-section">
      <Checkout
        cart={cart}
        subtotal={subtotal}
        discount={discount}
        finalAmount={finalAmount}
        onCheckout={onCheckout}
      />
    </div>
  );
}

export default CheckoutPage;
