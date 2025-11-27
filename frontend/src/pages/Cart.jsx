import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { toast } from 'react-toastify';
import api from "../Router/api";
import "../comp_css/Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const [cartData, setCartData] = useState({});
  const [totalAmount, setTotalAmount] = useState(0);
  let cartId = localStorage.getItem("cartid");
  let userId = localStorage.getItem("userid");

  const apiCallOrderPlaced = () => {
    api
      .post(`/ecom/orders/placed/${userId}`)
      .then((response) => {
        toast.success("Order placed successfully!");
        navigate("/user/order-details");
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
        toast.error("Failed to place order");
      });
  };

  const orderPlaced = () => {
    apiCallOrderPlaced();
    
  };
  const fetchCartData = () => {
    api
      .get(`/ecom/cart/products/${cartId}`)
      .then((response) => {
        setCartData(response.data);
        setTotalAmount(response.data.totalAmount);
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
      });
  };

  useEffect(() => {
    document.title = "Ecommerse | Cart";
    fetchCartData();
  }, [cartId, totalAmount]);
  const emptyCart = () => {
    api
      .delete(`/ecom/cart/empty-Cart/${cartId}`)
      .then((response) => {
        setCartData({});
        setTotalAmount(0);
        toast.success("All cart items removed");
      })
      .catch((error) => {
        toast.info("Cart is already empty");
      });
  };

  const removeProductfromCart = (productid) => {
    api
      .delete(`/ecom/cart/remove-product/${cartId}/${productid}`)
      .then((response) => {
        toast.success("Product removed from cart");
        fetchCartData();
      })
      .catch((error) => {
        toast.error("Failed to remove product");
      });
  };

  const increaseCount = (productid) => {
    api
      .put(`/ecom/cart/increase-productQty/${cartId}/${productid}`)
      .then((response) => {
        setTotalAmount(response.data.totalAmount);
        fetchCartData();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const decreaseCount = (productid) => {
    api
      .put(`ecom/cart/decrease-productQty/${cartId}/${productid}`)
      .then((response) => {
        setTotalAmount(response.data.totalAmount);
        fetchCartData();
      })
      .catch((error) => {
        console.log(error);
        toast.warning("Cannot decrease quantity further");
      });
  };

  return (
    <div className="cart-wrapper">
      <div className="cart-container">
        <div className="cart-main">
          <div className="cart-header">
            <h1>Shopping Cart</h1>
            {cartData.cartItems?.length > 0 && (
              <span className="cart-count">{cartData.cartItems.length} {cartData.cartItems.length === 1 ? 'item' : 'items'}</span>
            )}
          </div>

          {cartData.cartItems?.length > 0 ? (
            <div className="cart-items-list">
              {cartData.cartItems.map((item) => (
                <div className="cart-item-card" key={item.cartItemId}>
                  <div className="cart-item-image">
                    <img src={item.product.imageUrl} alt={item.product.name} />
                  </div>
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.product.name}</h3>
                    <div className="cart-item-category">{item.product.category}</div>
                    <p className="cart-item-description">{item.product.description.substring(0, 80)}...</p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button 
                        className="qty-btn" 
                        onClick={() => decreaseCount(item.product.productId)}
                      >
                        -
                      </button>
                      <span className="quantity-display">{item.quantity}</span>
                      <button 
                        className="qty-btn" 
                        onClick={() => increaseCount(item.product.productId)}
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-item-price">{item.product.price} MAD</div>
                    <button
                      className="btn-remove-item"
                      onClick={() => removeProductfromCart(item.product.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <ShoppingCart size={80} strokeWidth={1.5} />
              </div>
              <h2>Your cart is empty</h2>
              <p>Add items to get started</p>
              <Link to="/" className="btn-shop-now">Continue Shopping</Link>
            </div>
          )}
        </div>

        {cartData.cartItems?.length > 0 && (
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{totalAmount.toFixed(2)} MAD</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total</span>
              <span>{totalAmount.toFixed(2)} MAD</span>
            </div>
            <button className="btn-checkout" onClick={orderPlaced}>
              Proceed to Checkout
            </button>
            <button className="btn-view-orders" onClick={() => navigate("/user/order-details")}>
              View Orders
            </button>
            <button className="btn-empty-cart" onClick={() => emptyCart(cartId)}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
