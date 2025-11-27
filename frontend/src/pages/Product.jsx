import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../comp_css/Product.css";
import api from "../Router/api";
import { toast } from 'react-toastify';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceOrder, setPriceOrder] = useState("All");
  const [nameSearch, setNameSearch] = useState("");
  let userid = localStorage.getItem("userid");

  const filterProducts = (category, priceOrder, nameSearch, data) => {
    let filteredProducts = data;

    if (category !== "All") {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === category
      );
    }
    
    if (priceOrder === "LowToHigh") {
      filteredProducts = filteredProducts.sort((a, b) => a.price - b.price);
    } else if (priceOrder === "HighToLow") {
      filteredProducts = filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (nameSearch !== "") {
      const searchQuery = nameSearch.toLowerCase();
      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(searchQuery)
      );
    }

    setFilteredProducts(filteredProducts);
  };

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8080/ecom/products/all")
      .then((response) => {
        setProducts(response.data);
        filterProducts(selectedCategory, priceOrder, nameSearch, response.data);
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
      });
  }, [selectedCategory, priceOrder, nameSearch]);

  const addProductToCart = (productid) => {
    api
      .post(`/ecom/cart/add-product?userId=${userid}&productId=${productid}`)
      .then((response) => {
        localStorage.setItem("cartid", response.data.cartId);
        toast.success("Product added to cart!");
      })
      .catch((error) => {
        if (error.response && error.response.data) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Error adding product. Please try again later.");
          console.error("Error registering:", error);
        }
      });
  };

  return (
    <div className="product-page">
      <div className="filter-section">
        <h3 className="filter-title">Filters</h3>
        
        <div className="filter-group">
          <label>Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="vegetables">Vegetables</option>
            <option value="fruits">Fruits</option>
            <option value="electronic">Electronics</option>
            <option value="gadgets">Gadgets</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Price</label>
          <select
            value={priceOrder}
            onChange={(e) => setPriceOrder(e.target.value)}
          >
            <option value="All">All Prices</option>
            <option value="LowToHigh">Low to High</option>
            <option value="HighToLow">High to Low</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search by name..."
            value={nameSearch}
            onChange={(e) => setNameSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="product-list">
        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <h2>No Products Found</h2>
            <p>Try adjusting your filters</p>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <Link 
              to={`/product/${product.productId}`} 
              className="product-card" 
              key={product.productId}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="product-image">
                <img src={product.imageUrl} alt={product.name} />
              </div>
              <div className="product-details">
                <h3 className="product-name" title={product.name}>
                  {product.name.length > 40
                    ? product.name.substring(0, 40) + "..."
                    : product.name}
                </h3>
                <p className="product-category">{product.category}</p>
                <p className="product-description" title={product.description}>
                  {product.description.length > 50
                    ? product.description.substring(0, 50) + "..."
                    : product.description}
                </p>
                <div className="product-footer">
                  <div className="product-price">{product.price} MAD</div>
                  <div className="product-rating">
                    ⭐{" "}
                    {!product.reviews || product.reviews.length === 0
                      ? "N/A"
                      : product.reviews[0].rating}
                  </div>
                </div>
                <div className="product-actions">
                  <button
                    className="btn-add-cart"
                    onClick={(e) => {
                      e.preventDefault();
                      addProductToCart(product.productId);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Product;
