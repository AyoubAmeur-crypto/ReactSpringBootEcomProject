import React, { useState, useEffect } from "react";
import { Mail, Lock, LogIn as LogInIcon } from "lucide-react";
import { toast } from 'react-toastify';
import "../comp_css/Login.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const formData = {
  username: "",
  password: "",
};

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(formData);
  
  useEffect(() => {
    document.title = 'Ecommerse | LogIn';
    return () => { 
      document.title = 'Ecommerse App';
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
      //console.log(response.data);
      if (response.headers.authorization != undefined) {
        localStorage.setItem("jwtToken", response.headers.authorization);
        localStorage.setItem("name", response.data.firstNAme || "LogIn");
        localStorage.setItem("userid", response.data.id);
        toast.success("Login successful!");
        navigate("/");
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
            <LogInIcon size={40} />
          </div>
          <h1>Welcome Back</h1>
          <p>Sign in to your account to continue</p>
        </div>

        <form className="login-form" onSubmit={submitHandler}>
          <div className="form-group">
            <label htmlFor="username">
              <Mail size={18} />
              Email Address
            </label>
            <input
              id="username"
              type="text"
              name="username"
              value={username}
              onChange={setHandlerChange}
              placeholder="Enter your email"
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
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            <LogInIcon size={20} />
            Sign In
          </button>

          <div className="login-footer">
            <p>
              Don't have an account?{" "}
              <Link to="/register-user">Create one here</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
