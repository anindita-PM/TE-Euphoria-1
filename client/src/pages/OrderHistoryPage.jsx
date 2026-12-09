
function OrderHistoryPage({ orders }) {
  return (
    <div className="order-history">

      <h2>My Order History</h2>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h3>No Previous Orders</h3>
          <p>
            Your successfully placed orders will appear here.
          </p>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>

            <div className="order-header">
              <h3>Order #{order.id}</h3>
              <span className="order-status">
                Successful
              </span>
            </div>

            <p>
              <strong>Customer:</strong>{" "}
              {order.customerName}
            </p>

            <p>
              <strong>Order Date:</strong>{" "}
              {new Date(order.date).toLocaleString()}
            </p>

            <hr />

            <h4>Ordered Products</h4>

            {order.items.map((item) => (
              <div className="order-product" key={item.id}>

                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>

              </div>
            ))}

            <hr />

            <p>
              Subtotal: ₹{order.subtotal.toFixed(2)}
            </p>

            <p>
              Discount: -₹{order.discount.toFixed(2)}
            </p>

            <h3>
              Total Amount: ₹{order.finalAmount.toFixed(2)}
            </h3>

          </div>
        ))
      )}

    </div>
  );
}

export default OrderHistoryPage;
