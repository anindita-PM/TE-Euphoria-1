
import { useState, useEffect } from "react";

import {
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";

import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderHistoryPage from "./pages/OrderHistoryPage";

import products from "./data/products.json";
import useDebounce from "./hooks/useDebounce";


function App() {

  const navigate = useNavigate();
  const location = useLocation();


  

  const [cart, setCart] = useState(() => {

    try {

      const savedCart = localStorage.getItem("cart");

      if (!savedCart) return [];

      const parsedCart = JSON.parse(savedCart);

      return Array.isArray(parsedCart) ? parsedCart : [];

    } catch (error) {

      console.error("Error loading cart:", error);

      return [];

    }

  });


  const [orders, setOrders] = useState(() => {

    try {

      const savedOrders = localStorage.getItem("orders");

      if (!savedOrders) return [];

      const parsedOrders = JSON.parse(savedOrders);

      return Array.isArray(parsedOrders) ? parsedOrders : [];

    } catch (error) {

      console.error("Error loading orders:", error);

      return [];

    }

  });


  const [orderSuccess, setOrderSuccess] = useState("");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");



  const [showCartPreview, setShowCartPreview] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
  ];


  const filteredProducts = products.filter((product) => {

    const searchMatch = product.name
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const categoryMatch =
      category === "All" || product.category === category;

    return searchMatch && categoryMatch;

  });

  useEffect(() => {

    try {

      localStorage.setItem("cart", JSON.stringify(cart));

    } catch (error) {

      console.error("Error saving cart:", error);

    }

  }, [cart]);


  useEffect(() => {

    try {

      localStorage.setItem("orders", JSON.stringify(orders));

    } catch (error) {

      console.error("Error saving orders:", error);

    }

  }, [orders]);


  useEffect(() => {

    setShowCartPreview(false);

  }, [location.pathname]);


  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    const currentQuantity = existingProduct
      ? existingProduct.quantity
      : 0;

    if (currentQuantity >= Number(product.stock)) {

      toast.error("Stock limit reached");

      return;

    }


    setCart((prevCart) => {

      const existing = prevCart.find(
        (item) => item.id === product.id
      );


      if (existing) {

        return prevCart.map((item) =>

          item.id === product.id

            ? {
                ...item,
                quantity: item.quantity + 1
              }

            : item

        );

      }


      return [
        ...prevCart,
        {
          ...product,
          quantity: 1
        }
      ];

    });


    setOrderSuccess("");

    toast.success("Product added to cart");

  };

  const increaseQuantity = (id) => {

    const product = cart.find(
      (item) => item.id === id
    );

    if (!product) return;


    if (product.quantity >= Number(product.stock)) {

      toast.error("Stock limit reached");

      return;

    }


    setCart((prevCart) =>

      prevCart.map((item) =>

        item.id === id

          ? {
              ...item,
              quantity: item.quantity + 1
            }

          : item

      )

    );

  };

  const decreaseQuantity = (id) => {

    setCart((prevCart) =>

      prevCart

        .map((item) =>

          item.id === id

            ? {
                ...item,
                quantity: item.quantity - 1
              }

            : item

        )

        .filter((item) => item.quantity > 0)

    );

  };


  const removeProduct = (id) => {

    setCart((prevCart) =>

      prevCart.filter((item) => item.id !== id)

    );

    toast.info("Product removed from cart");

  };

  const totalQuantity = cart.reduce(

    (total, item) => total + Number(item.quantity || 0),

    0

  );


  const subtotal = cart.reduce(

    (total, item) =>

      total + Number(item.price) * Number(item.quantity),

    0

  );


  const discount = subtotal > 2000

    ? subtotal * 0.10

    : 0;


  const finalAmount = subtotal - discount;

  const toggleCartPreview = () => {

    setShowCartPreview((prev) => !prev);

  };

  const goHome = () => {

    setShowCartPreview(false);

    setOrderSuccess("");

    navigate("/");

  };


  const goToCart = () => {

    setShowCartPreview(false);

    setOrderSuccess("");

    navigate("/cart");

  };


  const goToCheckout = () => {

    setShowCartPreview(false);

    navigate("/checkout");

  };

  const currentPage =

    location.pathname === "/cart"

      ? "cart"

      : location.pathname === "/checkout"

        ? "checkout"

        : location.pathname === "/orders"

          ? "orders"

          : "home";

  const handleCheckout = (name) => {

    if (cart.length === 0) {

      toast.error("Your cart is empty");

      return;

    }


    const newOrder = {

      id: Date.now(),

      customerName: name,

      date: new Date().toISOString(),


      items: cart.map((item) => ({

        id: item.id,

        name: item.name,

        price: Number(item.price),

        quantity: Number(item.quantity),

        image: item.image

      })),


      subtotal: Number(subtotal),

      discount: Number(discount),

      finalAmount: Number(finalAmount)

    };


    // Save order history
    setOrders((prevOrders) => [

      newOrder,

      ...prevOrders

    ]);

    setOrderSuccess(

      `Congratulations ${name}! Your order has been placed successfully.`

    );



    setCart([]);

    setShowCartPreview(false);


    toast.success("Order placed successfully!");

  };



  return (

    <div className="app">

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      <Navbar

        totalQuantity={totalQuantity}

        currentPage={currentPage}

        goHome={goHome}

        goToCart={goToCart}

        search={search}

        setSearch={setSearch}

        category={category}

        setCategory={setCategory}

        categories={categories}

        cart={cart}

        subtotal={subtotal}

        discount={discount}

        finalAmount={finalAmount}

        showCartPreview={showCartPreview}

        toggleCartPreview={toggleCartPreview}

      />

      <div className="app-layout">

        <Sidebar />


        <main className="main-container">

          <Routes>


            <Route

              path="/"

              element={

                <HomePage

                  products={filteredProducts}

                  addToCart={addToCart}

                />

              }

            />


            <Route

              path="/cart"

              element={

                <CartPage

                  cart={cart}

                  increaseQuantity={increaseQuantity}

                  decreaseQuantity={decreaseQuantity}

                  removeProduct={removeProduct}

                  totalQuantity={totalQuantity}

                  subtotal={subtotal}

                  discount={discount}

                  finalAmount={finalAmount}

                />

              }

            />


            <Route

              path="/checkout"

              element={

                <CheckoutPage

                  cart={cart}

                  subtotal={subtotal}

                  discount={discount}

                  finalAmount={finalAmount}

                  onCheckout={handleCheckout}

                  orderSuccess={orderSuccess}

                />

              }

            />


            <Route

              path="/orders"

              element={

                <OrderHistoryPage

                  orders={orders}

                />

              }

            />


          </Routes>

        </main>

      </div>

    </div>

  );

}


export default App;
