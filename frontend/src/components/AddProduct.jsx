import React, { useState } from "react";
import axios from "axios";
import api from "../Router/api";
import "../comp_css/AddProduct.css";
import { Link, useNavigate } from "react-router-dom";
import { Package, Image, FileText, DollarSign, Tag, Plus } from "lucide-react";
import { toast } from 'react-toastify';

function AddProduct() {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    imageUrl: "",
    description: "",
    price: 0,
    category: "",
    available: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/ecom/products/add", product);
      console.log("Product added successfully:", response.data);
      setProduct({
        name: "",
        imageUrl: "",
        description: "",
        price: 0,
        category: "",
        available: true,
      });
      toast.success("Product added successfully!");
      // Stay on the page after adding product
    } catch (error) {
      toast.error(error.response?.data?.message || "Error adding product");
      console.error("Error adding product:", error.response?.data);
    }
  };

  console.log(product);

  return (
    <div className="add-product-wrapper">
      <div className="add-product-header">
        <Package size={24} />
        <h2>Add New Product</h2>
      </div>
      <form onSubmit={handleSubmit} className="add-product-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">
              <Package size={16} />
              Product Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={product.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="price">
              <DollarSign size={16} />
              Price
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="Enter price"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">
            <Image size={16} />
            Image URL
          </label>
          <input
            type="text"
            id="imageUrl"
            name="imageUrl"
            value={product.imageUrl}
            onChange={handleChange}
            placeholder="Enter image URL"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">
            <FileText size={16} />
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows="3"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">
            <Tag size={16} />
            Category
          </label>
          <select
            id="category"
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="fruits">Fruits</option>
            <option value="vegetables">Vegetables</option>
            <option value="electronics">Electronics</option>
            <option value="gadgets">Gadgets</option>
          </select>
        </div>

        <button type="submit" className="btn-add-product">
          <Plus size={20} />
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
