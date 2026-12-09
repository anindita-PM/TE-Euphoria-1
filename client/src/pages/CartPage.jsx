
import { Link } from "react-router-dom";
import Cart from "../components/Cart";

function CartPage({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeProduct,
  totalQuantity,
  subtotal,
  discount,
  finalAmount,
}) {
  return (
    <div className="cart-section">
      <Cart
        cart={cart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeProduct={removeProduct}
        totalQuantity={totalQuantity}
        subtotal={subtotal}
        discount={discount}
        finalAmount={finalAmount}
      />

      {cart.length > 0 && (
        <Link to="/checkout" className="btn">
          Proceed to Checkout
        </Link>
      )}
    </div>
  );
}

export default CartPage;
