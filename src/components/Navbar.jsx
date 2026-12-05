

import React from "react";

function Navbar({
  totalQuantity,
  currentPage,
  goHome,
  goToCart
}) {

  return (
    <nav className="navbar">

      
      <div
        className="navbar-logo"
        onClick={goHome}
      >
        <h2>ShopZone</h2>
      </div>

    
      <div className="navbar-links">

        <button
          type="button"
          onClick={goHome}
          className={currentPage === "home" ? "active" : ""}
        >
          Home
        </button>

      </div>

    
     {/* <button
  type="button"
  className="cart-icon"
  onClick={() => {
    console.log("Cart icon clicked!");
    goToCart();
  }}
>
  <span className="cart-symbol">🛒</span>
  <span className="cart-count">{totalQuantity}</span>
</button> */}
<button
  type="button"
  onClick={goToCart}
  className="cart-icon"
>
  🛒
  <span>{totalQuantity}</span>
</button>

    </nav>
  );
}

export default Navbar;
