import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, User, Mail, Phone, CreditCard, Calendar, DollarSign } from "lucide-react";
import { toast } from 'react-toastify';
import api from '../Router/api'
import "../comp_css/Payment.css";

const Payment = () => {
  const [paymentData, setPaymentData] = useState({});
  const userid = localStorage.getItem("userid");
  const orderid = localStorage.getItem("orderid");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Ecommerse | Payment';
    api
      .post(
        `/ecom/order-payments/makePayment?orderId=${orderid}&userId=${userid}`
      )
      .then((response) => {
        setPaymentData(response.data);
        toast.success('Payment processed successfully!');
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
        toast.error('Payment processing failed');
      });
  }, [userid, orderid]);

  return (
    <div className="payment-wrapper">
      <div className="payment-container">
        <div className="payment-success-header">
          <div className="success-icon">
            <CheckCircle size={64} strokeWidth={2} />
          </div>
          <h1>Payment Successful!</h1>
          <p>Thank you for your purchase</p>
        </div>

        <div className="payment-details-grid">
          <div className="payment-section">
            <h2>
              <User size={20} />
              Customer Information
            </h2>
            <div className="payment-info-list">
              <div className="payment-info-item">
                <span className="info-label">
                  <User size={16} />
                  Name
                </span>
                <span className="info-value">
                  {paymentData.user?.firstName} {paymentData.user?.lastName}
                </span>
              </div>
              <div className="payment-info-item">
                <span className="info-label">
                  <Mail size={16} />
                  Email
                </span>
                <span className="info-value">{paymentData.user?.email}</span>
              </div>
              <div className="payment-info-item">
                <span className="info-label">
                  <Phone size={16} />
                  Phone
                </span>
                <span className="info-value">{paymentData.user?.phoneNumber}</span>
              </div>
            </div>
          </div>

          <div className="payment-section">
            <h2>
              <CreditCard size={20} />
              Payment Information
            </h2>
            <div className="payment-info-list">
              <div className="payment-info-item">
                <span className="info-label">Payment ID</span>
                <span className="info-value">{paymentData.paymentId}</span>
              </div>
              <div className="payment-info-item">
                <span className="info-label">
                  <Calendar size={16} />
                  Date
                </span>
                <span className="info-value">
                  {paymentData.paymentDate &&
                    new Date(paymentData.paymentDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                </span>
              </div>
              <div className="payment-info-item">
                <span className="info-label">
                  <DollarSign size={16} />
                  Amount
                </span>
                <span className="info-value payment-amount">
                  {paymentData.paymentAmount?.toFixed(2)} MAD
                </span>
              </div>
              <div className="payment-info-item">
                <span className="info-label">Method</span>
                <span className="info-value">{paymentData.paymentMethod}</span>
              </div>
              <div className="payment-info-item">
                <span className="info-label">Status</span>
                <span className="payment-status">{paymentData.paymentStatus}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="payment-footer">
          <button className="btn-home" onClick={() => navigate("/")}>
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
