import React, { useState } from "react";
import "../comp_css/Login.css";
import { useNavigate, Link } from "react-router-dom";
import axios from 'axios';
import { UserPlus, Mail, Lock, User, Phone } from 'lucide-react';
import { toast } from 'react-toastify';

const initialFormData = {
  email: "",
  password: "",
  firstName: "",
  lastName: "",
  phoneNumber: "",
};

const Registration = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialFormData);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await axios.post("http://localhost:8080/ecom/customers", form);
      
      if (response.status === 200) {
        toast.success("Registration successful! Please login.");
        navigate("/login");
      } else {
        console.error("Registration failed");
      }
    } catch (error) {
      if (error.response && error.response.data) {
        toast.error(error.response.data.message); 
      } else {
        toast.error("Error registering. Please try again later.");
        console.error("Error registering:", error);
      }
    }
  };
  
  const { email, password, firstName, lastName, phoneNumber } = form;

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-header">
          <UserPlus size={40} className="login-icon" />
          <h1>Create Account</h1>
          <p>Join us and start shopping today</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              <User size={18} />
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={firstName}
              onChange={handleInputChange}
              placeholder="Enter your first name"
              required
            />
          </div>
          <div className="form-group">
            <label>
              <User size={18} />
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={lastName}
              onChange={handleInputChange}
              placeholder="Enter your last name"
              required
            />
          </div>
          <div className="form-group">
            <label>
              <Mail size={18} />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label>
              <Phone size={18} />
              Phone Number
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={phoneNumber}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              required
            />
          </div>
          <div className="form-group">
            <label>
              <Lock size={18} />
              Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleInputChange}
              placeholder="Create a password"
              required
            />
          </div>
          <button type="submit" className="btn-login">
            <UserPlus size={20} />
            Create Account
          </button>
          <Link to="/login">Already have an account? Login here</Link>
        </form>
      </div>
    </div>
  );
};

export default Registration;
