import ProductCard from "./ProductCard";

function ProductList({
  products,
  search,
  setSearch,
  category,
  setCategory,
  addToCart
}) {

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Books"
  ];

  return (
    <div className="shop-container">

      {/* Search Section */}
      <div className="search-section">
        <h2>Search Products</h2>

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="shop-layout">

        <aside className="category-sidebar">

          <h3>All Categories</h3>

          <div className="category-list">

            {categories.map((item) => (

              <button
                key={item}
                className={
                  category === item
                    ? "category-btn active-category"
                    : "category-btn"
                }
                onClick={() => setCategory(item)}
              >
                {item === "All" ? "All Categories" : item}
              </button>

            ))}

          </div>

        </aside>

     
        <div className="products-section">

          <h2>
            {category === "All" ? "All Products" : category}
          </h2>

          <div className="product-list">

            {products.length > 0 ? (

              products.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                  addToCart={addToCart}
                />

              ))

            ) : (

              <p>No products found.</p>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductList;