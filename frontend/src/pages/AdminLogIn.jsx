import React, { useState, useEffect } from "react";
import "../comp_css/Login.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Shield, Mail, Lock } from "lucide-react";
import { toast } from 'react-toastify';

const formData = {
  username: "",
  password: "",
};
const AdminLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(formData);

  useEffect(() => {
    document.title = "Ecommerse | Admin LogIn";
    return () => {
      document.title = "Ecommerse App";
    };
  }, []);
  const setHandlerChange = (e) => {
    const val = e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const authHeader = `Basic ${btoa(`${form.username}:${form.password}`)}`;
      const response = await axios.get("http://localhost:8080/ecom/signIn", {
        headers: {
          Authorization: authHeader,
        },
      });

      if (response.headers.authorization != undefined) {
        localStorage.setItem("jwtToken", response.headers.authorization);
        localStorage.setItem("adminid", response.data.id);
        toast.success("Admin login successful!");
        navigate("/admin/admin");
      } else {
        toast.error("Invalid credentials");
        console.error("JWT retrieval failed");
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        toast.error("Invalid credentials. Please try again.");
      } else {
        toast.error("Error during login. Please try again later.");
        console.error("Error during login:", error);
      }
    }
  };

  const { username, password } = form;

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-header">
          <div className="login-icon">
            <Shield size={40} />
          </div>
          <h1>Admin Access</h1>
          <p>Secure login for administrators</p>
        </div>

        <form className="login-form" onSubmit={submitHandler}>
          <div className="form-group">
            <label htmlFor="username">
              <Mail size={18} />
              Username
            </label>
            <input
              id="username"
              type="text"
              name="username"
              value={username}
              onChange={setHandlerChange}
              placeholder="Enter admin username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <Lock size={18} />
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={password}
              onChange={setHandlerChange}
              placeholder="Enter admin password"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            <Shield size={20} />
            Admin Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
