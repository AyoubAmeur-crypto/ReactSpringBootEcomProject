import React, { useState } from "react";
import "../comp_css/Admin.css";
import AddProduct from "../components/AddProduct";
import AddCustomerAdmin from "../components/AdminUserDetails";
import AddOrderAdmin from "../components/AllOrderAdmin";
import AllProductAdmin from "../components/AllProductAdmin";
import { useNavigate } from "react-router-dom";
import { Shield, Package, ShoppingBag, Users, LogOut } from "lucide-react";

const Admin = () => {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const navigate = useNavigate();

  const renderSelectedComponent = () => {
    switch (selectedComponent) {
      case "add-product":
        return <AddProduct />;
      case "all-orders":
        return <AddOrderAdmin />;
      case "add-customer":
        return <AddCustomerAdmin />;
      default:
        return <AllProductAdmin />;
    }
  };

  return (
    <div className="admin-wrapper">
      <div className="admin-navbar">
        <div className="admin-logo" onClick={() => setSelectedComponent(null)}>
          <Shield size={24} />
          <h2>Admin Panel</h2>
        </div>
        <button
          className="admin-logout-btn"
          onClick={() => {
            localStorage.removeItem("adminid");
            localStorage.removeItem("jwtToken");
            navigate("/admin-login");
          }}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="admin-container">
        <div className="admin-sidebar">
          <div className="sidebar-header">
            <h3>Management</h3>
          </div>
          <ul className="sidebar-menu">
            <li
              className={selectedComponent === null ? "active" : ""}
              onClick={() => setSelectedComponent(null)}
            >
              <Package size={20} />
              All Products
            </li>
            <li
              className={selectedComponent === "add-product" ? "active" : ""}
              onClick={() => setSelectedComponent("add-product")}
            >
              <Package size={20} />
              Add New Product
            </li>
            <li
              className={selectedComponent === "all-orders" ? "active" : ""}
              onClick={() => setSelectedComponent("all-orders")}
            >
              <ShoppingBag size={20} />
              View All Orders
            </li>
            <li
              className={selectedComponent === "add-customer" ? "active" : ""}
              onClick={() => setSelectedComponent("add-customer")}
            >
              <Users size={20} />
              View All Customers
            </li>
          </ul>
        </div>

        <div className="admin-content">
          {renderSelectedComponent()}
        </div>
      </div>
    </div>
  );
};
export default Admin;
