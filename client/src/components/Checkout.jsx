
import { useState } from "react";

function Checkout({
  cart,
  subtotal,
  discount,
  finalAmount,
  onCheckout
}) {

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    const trimmedName = customerName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setError("Please enter your name and email.");
      return;
    }

    onCheckout(trimmedName);

    setCustomerName("");
    setEmail("");
    setError("");
  };

  return (
    <div className="checkout">

      <h2>Checkout</h2>

      <h3>Order Summary</h3>

      {cart.map((item) => (

        <div key={item.id}>

          <p>
            {item.name} × {item.quantity}
          </p>

          <p>
            ₹{(item.price * item.quantity).toFixed(2)}
          </p>

        </div>

      ))}

      <hr />

      <p>Subtotal: ₹{subtotal.toFixed(2)}</p>

      <p>Discount: -₹{discount.toFixed(2)}</p>

      <h3>Final Amount: ₹{finalAmount.toFixed(2)}</h3>

      <hr />

      <h3>Customer Details</h3>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter your name"
          value={customerName}
          onChange={(e) => {
            setCustomerName(e.target.value);
            setError("");
          }}
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
        />

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={cart.length === 0}
        >
          Place Order
        </button>

      </form>

    </div>
  );
}

export default Checkout;
