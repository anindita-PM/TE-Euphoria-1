import React from 'react';
function CartItem({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeProduct
}) {

  return (
    <div className="cart-item">

      <h3>{item.name}</h3>

      <p>Price: ₹{item.price}</p>

      <button onClick={() => decreaseQuantity(item.id)}>
        -
      </button>

      <span> {item.quantity} </span>

      <button onClick={() => increaseQuantity(item.id)}>
        +
      </button>

      <button onClick={() => removeProduct(item.id)}>
        Remove
      </button>

      <p>
        Total: ₹{item.price * item.quantity}
      </p>

    </div>
  );
}

export default CartItem;
