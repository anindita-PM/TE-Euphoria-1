// import React from "react";

// import './app.css';
// import { useState, useEffect } from "react";
// import Navbar from "./Components/Navbar";
// import products from "./data/products.json";
// import ProductList from "./Components/ProductList";
// import Cart from "./components/Cart";
// import Checkout from "./components/Checkout";

// import useDebounce from "./Components/Hooks/useDebounce"



// function App() {

  
//   const [cart, setCart] = useState(() => {
//     const savedCart = localStorage.getItem("cart");

//     return savedCart ? JSON.parse(savedCart) : [];
//   });
//   const [currentPage, setcurrentPage] = useState("home")
//   const [showCheckout, setshowCheckout] = useState(false)

 
//   const [search, setSearch] = useState("");
//   const debouncedSearch = useDebounce(search,500);


//   const [category, setCategory] = useState("All");
//   const [orderSucces, setorderSucces] = useState("")

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const filteredProducts = products.filter((product) => {

//     const searchMatch = product.name
//       .toLowerCase()
//       .includes(debouncedSearch.toLowerCase());

//     const categoryMatch =
//       category === "All" ||
//       product.category === category;

//     return searchMatch && categoryMatch;
      
//   });
//   const addToCart = (product) => {

//     const existingProduct = cart.find(
//       (item) => item.id === product.id
//     );
//     const currentQuantity = existingProduct?existingProduct.quantity:0;
//     if (currentQuantity>=Number(product.stock)) {
//       alert("stock limit reached");
//       return;
      
//     }
  

//     if (existingProduct) {

//       setCart(cart.map((item) =>
//         item.id === product.id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       ));

//     } else {

//       setCart([
//         ...cart,
//         { ...product, quantity: 1 }
//       ]);

//     }
//   };

// const increaseQuantity = (id) => {

//   setCart(cart.map((item) => {

//     if (item.id === id) {

//       if (item.quantity >= Number(item.stock)) {
//         alert("Stock Limit Reached");
//         return item;
//       }

//       return {
//         ...item,
//         quantity: item.quantity + 1
//       };
//     }

//     return item;
//   }));
// };

 

  
//   const decreaseQuantity = (id) => {

//     setCart(cart.map((item) =>
//       item.id === id
//         ? { ...item, quantity: item.quantity - 1 }
//         : item
//     ).filter((item) => item.quantity > 0));

//   };

  
//   const removeProduct = (id) => {

//     setCart(cart.filter((item) => item.id !== id));

//   };

//   const totalQuantity = cart.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );
//   const subtotal = cart.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );
//    const discount = subtotal > 2000 ? subtotal *0.10:0

//    const finalAmount = subtotal - discount;


//    const handleCheckout =(name,email)=>{
//     if(cart.length===0){
//       return
//     }
//     setorderSucces(`Congratulation ${name} Order placed successfully!`);
//     setCart([]);
//     setshowCheckout(false);

//    };
   
 

//   return (
//     <div className="app">

//       <Navbar
//       totalQuantity={totalQuantity}
//      currentPage={currentPage}
//     goHome={()=>{
//       setcurrentPage("home");
//       setshowCheckout(false)
//     }}
//     goToCart={()=>{
//       setcurrentPage("cart");
//       setshowCheckout(false)
//     }}
//     />

      

//       <div className="main-container">

//       {currentPage === "home" && (
//         <div className="product-section">
//             <ProductList
//             products={filteredProducts}
//             search={search}
//             setSearch={setSearch}
//             category={category}
//             setCategory={setCategory}
//             addToCart={addToCart}
//             />
//         </div>
//       )}
//   {currentPage === "cart" && (
//   <div className="cart-section">

//     <Cart
//       cart={cart}
//       increaseQuantity={increaseQuantity}
//       decreaseQuantity={decreaseQuantity}
//       removeProduct={removeProduct}
//       totalQuantity={totalQuantity}
//       subtotal={subtotal}
//       discount={discount}
//       finalAmount={finalAmount}
//     />
    
//     {cart.length > 0 && !showCheckout && (
//       <button onClick={() => setshowCheckout(true)}>
//         Proceed to Checkout
//       </button>
//     )}

//     {showCheckout && (
//       <Checkout
//         cart={cart}
//         subtotal={subtotal}
//         discount={discount}
//         finalAmount={finalAmount}
//         onCheckout={handleCheckout}
//       />
//     )}

//     {orderSucces && (
//       <div className="success-message">
//         <h3>Order Successful!</h3>
//         <p>{orderSucces}</p>
//       </div>
//     )}


//   </div>
  
// )}

        
//       </div>

//     </div>
//   );
// }

// export default App;
import React from "react";

import './app.css';
import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import products from "./data/products.json";
import ProductList from "./Components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

import useDebounce from "./Components/Hooks/useDebounce"



function App() {

  
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [currentPage, setcurrentPage] = useState("home")
  const [showCheckout, setshowCheckout] = useState(false)

 
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search,500);


  const [category, setCategory] = useState("All");
  const [orderSucces, setorderSucces] = useState("")

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = products.filter((product) => {

    const searchMatch = product.name
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const categoryMatch =
      category === "All" ||
      product.category === category;

    return searchMatch && categoryMatch;
      
  });
  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );
    const currentQuantity = existingProduct?existingProduct.quantity:0;
    if (currentQuantity>=Number(product.stock)) {
      alert("stock limit reached");
      return;
      
    }
  

    if (existingProduct) {

      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));

    } else {

      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);

    }
  };

const increaseQuantity = (id) => {

  setCart(cart.map((item) => {

    if (item.id === id) {

      if (item.quantity >= Number(item.stock)) {
        alert("Stock Limit Reached");
        return item;
      }

      return {
        ...item,
        quantity: item.quantity + 1
      };
    }

    return item;
  }));
};

 

  
  const decreaseQuantity = (id) => {

    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter((item) => item.quantity > 0));

  };

  
  const removeProduct = (id) => {

    setCart(cart.filter((item) => item.id !== id));

  };

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
   const discount = subtotal > 2000 ? subtotal *0.10:0

   const finalAmount = subtotal - discount;


   const handleCheckout =(name,email)=>{
    if(cart.length===0){
      return
    }
    setorderSucces(`Congratulation ${name} Order placed successfully!`);
    setCart([]);
    setshowCheckout(false);

   };
   
 

  return (
    <div className="app">

      <Navbar
      totalQuantity={totalQuantity}
     currentPage={currentPage}
    goHome={()=>{
      setcurrentPage("home");
      setshowCheckout(false)
    }}
    goToCart={()=>{
      setcurrentPage("cart");
      setshowCheckout(false)
    }}
    />

      

      <div className="main-container">

      {currentPage === "home" && (
        <div className="product-section">
            <ProductList
            products={filteredProducts}
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            addToCart={addToCart}
            />
        </div>
      )}
  {currentPage === "cart" && (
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
    
    {cart.length > 0 && !showCheckout && (
      <button onClick={() => setshowCheckout(true)} className="btn">
        Proceed to Checkout
      </button>
    )}

    {showCheckout && (
      <Checkout
        cart={cart}
        subtotal={subtotal}
        discount={discount}
        finalAmount={finalAmount}
        onCheckout={handleCheckout}
      />
    )}

    {orderSucces && (
      <div className="success-message">
        <h3>Order Successful!</h3>
        <p>{orderSucces}</p>
      </div>
    )}


  </div>
  
)}

        
      </div>

    </div>
  );
}

export default App;
