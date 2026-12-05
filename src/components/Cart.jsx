
import CartItem from "./CartItem";

function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeProduct,
  totalQuantity,
  subtotal,
  discount,
  finalAmount
}) {

  return (
    <div>

      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (

        <p> cart is empty.</p>

      ) : (

        cart.map((item) => (

          <CartItem
            key={item.id}
            item={item}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            removeProduct={removeProduct}
          />

        ))

      )}

      <hr />

      <h3>Total Quantity: {totalQuantity}</h3>

      <h3>Subtotal: ₹{subtotal}</h3>
      <h3>Discount: ₹{discount}</h3>
      <h3>Final Amount: ₹{finalAmount}</h3>

    </div>
  );
}

export default Cart;


