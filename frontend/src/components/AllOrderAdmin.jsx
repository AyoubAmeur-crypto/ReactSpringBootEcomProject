import React, { useEffect, useState } from "react";
import axios from "axios";
import "../comp_css/AllOrderAdmin.css";
import api from "../Router/api";
import { ShoppingBag, User, CreditCard, Package } from "lucide-react";
import { toast } from "react-toastify";

const AddOrderAdmin = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("ecom/orders/all")
      .then((response) => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        toast.error("Failed to load orders");
        setLoading(false);
      });
  }, []);

  return (
    <div className="all-orders-wrapper">
      <div className="orders-header">
        <ShoppingBag size={24} />
        <h2>All Orders</h2>
      </div>
      <div className="orders-grid">
        {loading ? (
          <p className="loading-text">Loading orders...</p>
        ) : (
          orders.map((order) => (
            <div className="order-card-admin" key={order.orderId}>
              <div className="order-section">
                <div className="section-header">
                  <Package size={20} />
                  <h3>Order Details</h3>
                </div>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Order ID</span>
                    <span className="value">#{order.orderId}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Status</span>
                    <span className="status-badge">{order.status}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Order Date</span>
                    <span className="value">{new Date(order.orderDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="order-items-list">
                  {order.orderItem.map((item) => (
                    <div className="order-item-row" key={item.orderItemId}>
                      <span>{item.product.name}</span>
                      <span>Qty: {item.quantity}</span>
                      <span className="item-price">{item.product.price.toFixed(2)} MAD</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="order-section">
                <div className="section-header">
                  <User size={20} />
                  <h3>Customer Details</h3>
                </div>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">User ID</span>
                    <span className="value">#{order.user.userId}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Name</span>
                    <span className="value">{order.user.firstName} {order.user.lastName}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Phone</span>
                    <span className="value">{order.user.phoneNumber}</span>
                  </div>
                </div>
              </div>

              <div className="order-section">
                <div className="section-header">
                  <CreditCard size={20} />
                  <h3>Payment Details</h3>
                </div>
                {order.payment ? (
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="label">Payment ID</span>
                      <span className="value">#{order.payment.paymentId}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Amount</span>
                      <span className="value payment-amount">{order.payment.paymentAmount.toFixed(2)} MAD</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Method</span>
                      <span className="value">{order.payment.paymentMethod}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Status</span>
                      <span className="status-badge">{order.payment.paymentStatus}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Payment Date</span>
                      <span className="value">{new Date(order.payment.paymentDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                ) : (
                  <p className="no-data">No payment information available</p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AddOrderAdmin;