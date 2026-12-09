
function ProductCard({ product, addToCart }) {

  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="product-info">

        <h3>{product.name}</h3>

        <p className="product-category">
          Category: {product.category}
        </p>

        <p>₹{Number(product.price).toFixed(2)}</p>

        <p>Available Stock: {product.stock}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
