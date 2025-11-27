import React, { useState } from "react";
import { CreditCard, User, Calendar, Lock } from "lucide-react";
import { toast } from 'react-toastify';
import "../comp_css/paymentForm.css";
import { useNavigate } from "react-router-dom";

const PaymentForm = () => {
  const navigate = useNavigate();
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    cardHolder: "",
    expirationDate: "",
    cvv: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentData({ ...paymentData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(paymentData);
    toast.success("Processing payment...");
    navigate("/user/payment-success");
  };

  return (
    <div className="payment-form-wrapper">
      <div className="payment-form-container">
        <div className="payment-form-header">
          <div className="payment-icon">
            <CreditCard size={48} />
          </div>
          <h1>Payment Details</h1>
          <p>Enter your card information to complete the purchase</p>
        </div>

        <form className="payment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cardNumber">
              <CreditCard size={18} />
              Card Number
            </label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              value={paymentData.cardNumber}
              onChange={handleInputChange}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cardHolder">
              <User size={18} />
              Card Holder Name
            </label>
            <input
              type="text"
              id="cardHolder"
              name="cardHolder"
              value={paymentData.cardHolder}
              onChange={handleInputChange}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="expirationDate">
                <Calendar size={18} />
                Expiry Date
              </label>
              <input
                type="text"
                id="expirationDate"
                name="expirationDate"
                value={paymentData.expirationDate}
                onChange={handleInputChange}
                placeholder="MM/YY"
                maxLength="5"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="cvv">
                <Lock size={18} />
                CVV
              </label>
              <input
                type="text"
                id="cvv"
                name="cvv"
                value={paymentData.cvv}
                onChange={handleInputChange}
                placeholder="123"
                maxLength="3"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-submit-payment">
            <CreditCard size={20} />
            Complete Payment
          </button>
        </form>

        <div className="payment-form-footer">
          <Lock size={16} />
          <p>Your payment information is secure and encrypted</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
