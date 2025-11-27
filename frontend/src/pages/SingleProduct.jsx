import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from '../Router/api'
import "../comp_css/SingleProduct.css";
import axios from "axios";
import { toast } from 'react-toastify';

const SingleProduct = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const userid = localStorage.getItem("userid");

  // Fake reviews data
  const reviews = [
    {
      id: 1,
      name: "Ahmed K.",
      rating: 5,
      date: "November 15, 2025",
      comment: "Excellent product! Quality is outstanding and arrived on time. Highly recommend!"
    },
    {
      id: 2,
      name: "Fatima M.",
      rating: 4,
      date: "November 10, 2025",
      comment: "Very good purchase. The product matches the description perfectly. Good value for money."
    },
    {
      id: 3,
      name: "Youssef B.",
      rating: 5,
      date: "November 5, 2025",
      comment: "Amazing quality! Fast delivery and excellent customer service. Will buy again."
    },
    {
      id: 4,
      name: "Salma A.",
      rating: 4,
      date: "October 28, 2025",
      comment: "Great product overall. Exactly what I was looking for. Happy with my purchase."
    }
  ];

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8080/ecom/products/${productId}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
      });
  }, [productId]);

  const addProductToCart = (productid) => {
    api
      .post(
        `/ecom/cart/add-product?userId=${userid}&productId=${productid}`
      )
      .then((response) => {
        localStorage.setItem("cartid", response.data.cartId);
        toast.success("Product added to cart!");
      })
      .catch((error) => {
        toast.info("Product already in cart");
      });
  };
  return (
    <div className="single-product-wrapper">
      <div className="single-product-container">
        <div className="product-image-section">
          <img src={product.imageUrl} alt={product.name} className="main-product-image" />
        </div>

        <div className="product-info-section">
          <div className="product-category-badge">{product.category}</div>
          <h1 className="product-title">{product.name}</h1>
          <div className="product-price-tag">{product.price} MAD</div>
          
          <div className="product-description-box">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="action-buttons">
            <button
              className="btn-add-to-cart"
              onClick={() => {
                addProductToCart(product.productId);
              }}
            >
              Add to Cart
            </button>
            <button
              className="btn-go-to-cart"
              onClick={() => {
                navigate("/user/cart");
              }}
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <div className="reviews-header">
          <h2>Customer Reviews</h2>
          <div className="reviews-summary">
            <div className="average-rating">
              <span className="rating-number">4.5</span>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={star <= 4.5 ? "star filled" : "star"}>
                    ★
                  </span>
                ))}
              </div>
              <span className="total-reviews">Based on {reviews.length} reviews</span>
            </div>
          </div>
        </div>

        <div className="reviews-list">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="reviewer-name">{review.name}</div>
                    <div className="review-date">{review.date}</div>
                  </div>
                </div>
                <div className="review-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={star <= review.rating ? "star filled" : "star"}>
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <p className="review-comment">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
