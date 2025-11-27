import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useNavigation } from "react-router-dom";
import { Package, Calendar, CreditCard, Trash2 } from "lucide-react";
import { toast } from 'react-toastify';
import Profile from "../components/Profile";
import api from "../Router/api";

import "../comp_css/order.css";

const OrderDetails = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userid");
  const [deleted, setDeleted] = useState(false);
  const [allOrder, setAllOrder] = useState([]);

  const handeldemakePayment = (orderid) => {
    localStorage.setItem("orderid", orderid);
    navigate("/user/make-payment");
  };

  const handleProfileSection = (userid) => {
    navigate(`/user/profile/${userid}`);
  };
 
  const handeldeleteOrder = (orderId) => {
    axios
      .delete(`http://127.0.0.1:8080/ecom/orders/users/${userId}/${orderId}`)
      .then((response) => {
        toast.success("Order cancelled successfully");

        const updatedAllOrder = allOrder.filter(
          (order) => order.orderId !== orderId
        );
        setAllOrder(updatedAllOrder);
        setDeleted(true);
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
        toast.error("Failed to cancel order");
      });
  };

  useEffect(() => {
    document.title = "Ecommerse | Order details";
    api
      .get(`/ecom/orders/orders/${userId}`)
      .then((response) => {
        const sortedOrders = response.data.sort((a, b) => {
          return new Date(b.orderDate) - new Date(a.orderDate);
        });
        setAllOrder(sortedOrders);
        setDeleted(false);
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
      });
  }, [deleted, userId]);

 
  return (
    <div className="order-details-wrapper">
      <div className="order-details-container">
        <div className="orders-main">
          <div className="orders-header">
            <h1>My Orders</h1>
            {allOrder.length > 0 && (
              <span className="orders-count">{allOrder.length} {allOrder.length === 1 ? 'order' : 'orders'}</span>
            )}
          </div>

          {allOrder.length > 0 ? (
            <div className="orders-list">
              {allOrder.map((order, index) => (
                <div key={index} className="order-card">
                  <div className="order-header">
                    <div className="order-number">
                      <Package size={20} />
                      <span>Order #{index + 1}</span>
                    </div>
                    <span className={`order-status status-${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="order-content">
                    <div className="order-meta">
                      <div className="meta-item">
                        <span className="meta-label">Order ID</span>
                        <span className="meta-value">{order.orderId}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Order Date</span>
                        <span className="meta-value">
                          <Calendar size={14} />
                          {new Date(order.orderDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="order-items">
                      <h4>Order Items</h4>
                      <ul>
                        {order.orderItem.map((item) => (
                          <li key={item.orderItemId}>
                            <span className="item-name">{item.product.name}</span>
                            <span className="item-quantity">Qty: {item.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="order-footer">
                      <div className="order-total">
                        <span>Total Amount</span>
                        <span className="total-price">{order.totalAmount.toFixed(2)} MAD</span>
                      </div>

                      <div className="order-actions">
                        {order.status === "SHIPPED" ? (
                          <button className="btn-shipped" disabled>
                            Shipped
                          </button>
                        ) : (
                          <>
                            <button
                              className="btn-payment"
                              onClick={() => handeldemakePayment(order.orderId)}
                            >
                              <CreditCard size={16} />
                              Make Payment
                            </button>
                            <button
                              className="btn-cancel"
                              onClick={() => handeldeleteOrder(order.orderId)}
                            >
                              <Trash2 size={16} />
                              Cancel Order
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-orders">
              <Package size={80} strokeWidth={1.5} color="#1e3a8a" />
              <h2>No orders yet</h2>
              <p>Start shopping to see your orders here</p>
            </div>
          )}
        </div>

        <div className="orders-sidebar">
          <h3>Order Management</h3>
          <button className="btn-view-profile" onClick={() => handleProfileSection(userId)}>
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
