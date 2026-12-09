
// import { useState } from "react";

// import ProductList from "../components/ProductList";
// import products from "../data/products.json";
// import useDebounce from "../hooks/useDebounce";

// function HomePage({ addToCart }) {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");

//   const debouncedSearch = useDebounce(search, 500);

//   const filteredProducts = products.filter((product) => {
//     const searchMatch = product.name
//       .toLowerCase()
//       .includes(debouncedSearch.toLowerCase());

//     const categoryMatch =
//       category === "All" || product.category === category;

//     return searchMatch && categoryMatch;
//   });

//   return (
//     <div className="product-section">
//       <ProductList
//         products={filteredProducts}
//         allProducts={products}
//         search={search}
//         setSearch={setSearch}
//         category={category}
//         setCategory={setCategory}
//         addToCart={addToCart}
//       />
//     </div>
//   );
// }

// export default HomePage;
import ProductList from "../components/ProductList";

function HomePage({ products, addToCart }) {
  return (
    <div className="product-section">
      <ProductList
        products={products}
        addToCart={addToCart}
      />
    </div>
  );
}

export default HomePage;