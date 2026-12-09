
// import { useState, useEffect } from "react";
// import {
//   Routes,
//   Route,
//   useNavigate,
//   useLocation
// } from "react-router-dom";

// import { ToastContainer, toast } from "react-toastify";
// import "./App.css";

// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";

// import HomePage from "./pages/HomePage";
// import CartPage from "./pages/CartPage";
// import CheckoutPage from "./pages/CheckoutPage";
// import OrderHistoryPage from "./pages/OrderHistoryPage";

// import products from "./data/products.json";
// import useDebounce from "./hooks/useDebounce";

// function App() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Cart Preview State
//   const [showCartPreview, setShowCartPreview] = useState(false);

//   // Cart State
//   const [cart, setCart] = useState(() => {
//     try {
//       const savedCart = localStorage.getItem("cart");

//       if (!savedCart) return [];

//       const parsedCart = JSON.parse(savedCart);

//       return Array.isArray(parsedCart) ? parsedCart : [];
//     } catch (error) {
//       console.error("Error loading cart:", error);
//       return [];
//     }
//   });

//   // Order History State
//   const [orders, setOrders] = useState(() => {
//     try {
//       const savedOrders = localStorage.getItem("orders");

//       if (!savedOrders) return [];

//       const parsedOrders = JSON.parse(savedOrders);

//       return Array.isArray(parsedOrders) ? parsedOrders : [];
//     } catch (error) {
//       console.error("Error loading orders:", error);
//       return [];
//     }
//   });

//   const [orderSuccess, setOrderSuccess] = useState("");

//   // Search and Category States
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");

//   const debouncedSearch = useDebounce(search, 500);

//   // Dynamic Categories
//   const categories = [
//     "All",
//     ...new Set(products.map((product) => product.category))
//   ];

//   // Filter Products
//   const filteredProducts = products.filter((product) => {
//     const searchMatch = product.name
//       .toLowerCase()
//       .includes(debouncedSearch.toLowerCase());

//     const categoryMatch =
//       category === "All" || product.category === category;

//     return searchMatch && categoryMatch;
//   });

//   // Save Cart to LocalStorage
//   useEffect(() => {
//     try {
//       localStorage.setItem("cart", JSON.stringify(cart));
//     } catch (error) {
//       console.error("Error saving cart:", error);
//     }
//   }, [cart]);

//   // Save Orders to LocalStorage
//   useEffect(() => {
//     try {
//       localStorage.setItem("orders", JSON.stringify(orders));
//     } catch (error) {
//       console.error("Error saving orders:", error);
//     }
//   }, [orders]);

//   // Add Product to Cart
//   const addToCart = (product) => {
//     const existingProduct = cart.find(
//       (item) => item.id === product.id
//     );

//     const currentQuantity = existingProduct
//       ? existingProduct.quantity
//       : 0;

//     if (currentQuantity >= Number(product.stock)) {
//       toast.error("Stock limit reached");
//       return;
//     }

//     setCart((prevCart) => {
//       const existing = prevCart.find(
//         (item) => item.id === product.id
//       );

//       if (existing) {
//         return prevCart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...prevCart, { ...product, quantity: 1 }];
//     });

//     setOrderSuccess("");
//     toast.success("Product added to cart");
//   };

//   // Increase Quantity
//   const increaseQuantity = (id) => {
//     const product = cart.find((item) => item.id === id);

//     if (!product) return;

//     if (product.quantity >= Number(product.stock)) {
//       toast.error("Stock limit reached");
//       return;
//     }

//     setCart((prevCart) =>
//       prevCart.map((item) =>
//         item.id === id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   };

//   // Decrease Quantity
//   const decreaseQuantity = (id) => {
//     setCart((prevCart) =>
//       prevCart
//         .map((item) =>
//           item.id === id
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   // Remove Product
//   const removeProduct = (id) => {
//     setCart((prevCart) =>
//       prevCart.filter((item) => item.id !== id)
//     );

//     toast.info("Product removed from cart");
//   };

//   // Cart Calculations
//   const totalQuantity = cart.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   const subtotal = cart.reduce(
//     (total, item) =>
//       total + Number(item.price) * item.quantity,
//     0
//   );

//   const discount = subtotal > 2000
//     ? subtotal * 0.10
//     : 0;

//   const finalAmount = subtotal - discount;

//   // Toggle Cart Preview
//   const toggleCartPreview = () => {
//     setShowCartPreview((prev) => !prev);
//   };

//   // Place Order and Save Order History
//   const handleCheckout = (name) => {
//     if (cart.length === 0) return;

//     const newOrder = {
//       id: Date.now(),
//       customerName: name,
//       date: new Date().toISOString(),

//       items: cart.map((item) => ({
//         id: item.id,
//         name: item.name,
//         price: Number(item.price),
//         quantity: item.quantity,
//         image: item.image
//       })),

//       subtotal: Number(subtotal),
//       discount: Number(discount),
//       finalAmount: Number(finalAmount)
//     };

//     setOrders((prevOrders) => [
//       newOrder,
//       ...prevOrders
//     ]);

//     setOrderSuccess(
//       `Congratulations ${name}! Your order has been placed successfully.`
//     );

//     setCart([]);
//     setShowCartPreview(false);

//     toast.success("Order placed successfully!");
//   };

//   // Navigation
//   const goHome = () => {
//     setOrderSuccess("");
//     setShowCartPreview(false);
//     navigate("/");
//   };

//   const goToCart = () => {
//     setOrderSuccess("");
//     setShowCartPreview(false);
//     navigate("/cart");
//   };

//   // Close Preview When Route Changes
//   useEffect(() => {
//     setShowCartPreview(false);
//   }, [location.pathname]);

//   // Current Page for Navbar
//   const currentPage =
//     location.pathname === "/cart"
//       ? "cart"
//       : location.pathname === "/checkout"
//         ? "checkout"
//         : location.pathname === "/orders"
//           ? "orders"
//           : "home";

//   return (
//     <div className="app">

//       <ToastContainer
//         position="top-right"
//         autoClose={2000}
//       />

//       {/* Navbar */}
//       <Navbar
//         totalQuantity={totalQuantity}
//         currentPage={currentPage}
//         goHome={goHome}
//         goToCart={goToCart}
//         search={search}
//         setSearch={setSearch}
//         category={category}
//         setCategory={setCategory}
//         categories={categories}
//         cart={cart}
//         subtotal={subtotal}
//         discount={discount}
//         finalAmount={finalAmount}
//         showCartPreview={showCartPreview}
//         toggleCartPreview={toggleCartPreview}
//       />

//       {/* Sidebar and Main Content */}
//       <div className="app-layout">

//         <Sidebar />

//         <main className="main-container">

//           <Routes>

//             {/* Home Page */}
//             <Route
//               path="/"
//               element={
//                 <HomePage
//                   products={filteredProducts}
//                   addToCart={addToCart}
//                 />
//               }
//             />

//             {/* Full Cart Page */}
//             <Route
//               path="/cart"
//               element={
//                 <CartPage
//                   cart={cart}
//                   increaseQuantity={increaseQuantity}
//                   decreaseQuantity={decreaseQuantity}
//                   removeProduct={removeProduct}
//                   totalQuantity={totalQuantity}
//                   subtotal={subtotal}
//                   discount={discount}
//                   finalAmount={finalAmount}
//                 />
//               }
//             />

//             {/* Checkout Page */}
//             <Route
//               path="/checkout"
//               element={
//                 <CheckoutPage
//                   cart={cart}
//                   subtotal={subtotal}
//                   discount={discount}
//                   finalAmount={finalAmount}
//                   onCheckout={handleCheckout}
//                   orderSuccess={orderSuccess}
//                 />
//               }
//             />

//             {/* Order History Page */}
//             <Route
//               path="/orders"
//               element={
//                 <OrderHistoryPage
//                   orders={orders}
//                 />
//               }
//             />

//           </Routes>

//         </main>
//       </div>

//     </div>
//   );
// }

// export default App;
import CartPreview from "./CartPreview";

function Navbar({
  totalQuantity,
  currentPage,
  goHome,
  goToCart,
  search,
  setSearch,
  category,
  setCategory,
  categories,
  cart,
  subtotal,
  discount,
  finalAmount,
  showCartPreview,
  toggleCartPreview
}) {
  return (
    <nav className="navbar">

      <div className="navbar-logo" onClick={goHome}>
        <h2>ShopZone</h2>
      </div>

      {currentPage === "home" && (
        <>
          <div className="navbar-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="navbar-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>
        </>
      )}

      <div className="cart-wrapper">

        <button
  type="button"
  onClick={toggleCartPreview}
  className="cart-icon"
  aria-label="Open shopping cart"
>
  🛒
  <span>{totalQuantity}</span>
</button>

        {currentPage === "home" && showCartPreview && (
          <CartPreview
            cart={cart}
            subtotal={subtotal}
            discount={discount}
            finalAmount={finalAmount}
            goToCart={goToCart}
          />
        )}

      </div>

    </nav>
  );
}

export default Navbar;