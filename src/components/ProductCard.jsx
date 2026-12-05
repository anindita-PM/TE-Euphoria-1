import mouse from "./images/mouse.jpeg";
import keyboard from "./images/keyboard.jpeg";
import tshirt from "./images/tshirt.jpeg";
import jeans from "./images/jeans.jpeg";
import headphones from "./images/headphones.jpeg";
import javascript from "./images/javascript.jpeg"
import shoes from "./images/shoes.jpeg"
import notebook from "./images/notebook.jpeg"


const productImages = {
  "Wireless Mouse": mouse,
  "Keyboard": keyboard,
  "T-Shirt": tshirt,
  "Jeans": jeans,
  "Headphones": headphones,
  "javascript": javascript,
  "shoes":shoes,
  "notebook":notebook
  
};

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img 
        src={productImages[product.name]}
        alt={product.name}
      />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;