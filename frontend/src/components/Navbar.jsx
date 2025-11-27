import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../comp_css/Navbar.css";
import { toast } from 'react-toastify';
import { 
  ShoppingCart, 
  Search, 
  User, 
  LogOut, 
  Menu, 
  X,
  Package
} from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  let userId = localStorage.getItem("userid");
  let name = localStorage.getItem("name");

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handleLogoutClick = () => {
    localStorage.removeItem("userid");
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("cartid");
    localStorage.removeItem("name");

    alert("Logout Successfully.....");
    navigate("/");
  };

  return (
    <nav className="modern-navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate("/")}>
          <Package size={28} className="logo-icon" />
          <h1>ShopHub</h1>
        </div>

        {/* Search Bar */}
      

        {/* Desktop Navigation */}
        <div className="navbar-actions">
          <button 
            className="nav-btn cart-btn"
            onClick={() => navigate("/user/cart")}
          >
            <ShoppingCart size={20} />
            <span>Cart</span>
          </button>

          {userId ? (
            <>
              <button 
                className="nav-btn user-btn"
                onClick={() => navigate("/user/order-details")}
              >
                <User size={20} />
                <span>{name}</span>
              </button>
              <button 
                className="nav-btn logout-btn"
                onClick={handleLogoutClick}
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <button 
                className="nav-btn login-btn"
                onClick={handleLoginClick}
              >
                <User size={20} />
                <span>Login</span>
              </button>
              <button 
                className="nav-btn signup-btn"
                onClick={() => navigate("/register-user")}
              >
                <span>Sign Up</span>
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <button 
            className="mobile-nav-btn"
            onClick={() => {
              navigate("/user/cart");
              setIsMenuOpen(false);
            }}
          >
            <ShoppingCart size={20} />
            <span>Cart</span>
          </button>

          {userId ? (
            <>
              <button 
                className="mobile-nav-btn"
                onClick={() => {
                  navigate("/user/order-details");
                  setIsMenuOpen(false);
                }}
              >
                <User size={20} />
                <span>{name}</span>
              </button>
              <button 
                className="mobile-nav-btn"
                onClick={() => {
                  handleLogoutClick();
                  setIsMenuOpen(false);
                }}
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <button 
                className="mobile-nav-btn"
                onClick={() => {
                  handleLoginClick();
                  setIsMenuOpen(false);
                }}
              >
                <User size={20} />
                <span>Login</span>
              </button>
              <button 
                className="mobile-nav-btn signup"
                onClick={() => {
                  navigate("/register-user");
                  setIsMenuOpen(false);
                }}
              >
                <span>Sign Up</span>
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;