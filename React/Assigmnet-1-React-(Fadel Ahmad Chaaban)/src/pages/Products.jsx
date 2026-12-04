import React, { useEffect, useReducer, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "./Products.css";
const initialData = {
  loading: true,
  error: "",
  products: [],
};
const reducer = (state, action) => {
  switch (action.type) {
    case "Success":
      return {
        loading: false,
        error: "",
        products: action.payload,
      };
    case "Error":
      return {
        loading: false,
        error: "Error",
        products: [],
      };
    default:
      return state;
  }
};
function Products() {
  const [state, dispatch] = useReducer(reducer, initialData);
  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products`)
      .then((result) => {
        console.log(result.data);
        dispatch({ type: "Success", payload: result.data });
      })
      .catch((Error) => {
        dispatch({ type: "Error", payload: Error.message });
      });
  }, []);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filterProduts = state.products.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLocaleLowerCase()) &&
      (category === "All" || item.category === category)
    );
  });
  return (
    <div className="product-page">
      <div className="products-filter">
        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>
      </div>
      <h1>Our Products</h1>
      {state.loading ? (
        <p>Loadding Products</p>
      ) : state.error ? (
        <p>{state.error}</p>
      ) : (
        <p>Available Product: {state.products.length}</p>
      )}

      {filterProduts.length === 0 ? (
        <p>No product Found</p>
      ) : (
        <div className="products-grid">
          {filterProduts.map((item) => {
            return <ProductCard key={item.id} product={item} />;
          })}
        </div>
      )}
    </div>
  );
}

export default Products;
