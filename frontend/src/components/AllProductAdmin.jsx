import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../comp_css/AllProductAdmin.css";
import axios from "axios";
import api from "../Router/api";
import UpdateProductForm from "./UpdateProductForm";
import { Package, Edit, Trash2 } from "lucide-react";
import { toast } from 'react-toastify';

const AllProductAdmin = () => {
  const { productId } = useParams();
  const [products, setProducts] = useState([]);
  const [deleted, setDeleted] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false); 
  const [selectedProduct, setSelectedProduct] = useState(null);

  const updateProduct = (productIdToUpdate) => {
    const productToUpdate = products.find(
      (product) => product.productId === productIdToUpdate
    );
    setSelectedProduct(productToUpdate);
    setShowUpdateModal(true);
  };

  const closeUpdateModal = () => {//sending function as a props to the updateproduct form
    setSelectedProduct(null);
    setShowUpdateModal(false);
  };
  
  const handleUpdate = (updatedProduct) => {//sending function as a props to the updateproduct form
    api
      .put(`/ecom/products/update/${updatedProduct.productId}`, updatedProduct)
      .then((response) => {
        console.log(response.data);
        console.log("working.....");
        toast.success("Product updated successfully!");
        // Refresh the products list after update
        const updatedProducts = products.map((product) =>
          product.productId === updatedProduct.productId ? updatedProduct : product
        );
        setProducts(updatedProducts);
        closeUpdateModal();
      })
      .catch((error) => {
        console.log(error.response.data.message);
        toast.error(error.response?.data?.message || "Error updating product");
      });
  };

  const deleteProduct = (productIdToDelete) => {
    api
      .delete(`/ecom/products/${productIdToDelete}`)
      .then((response) => {
        toast.success("Product deleted successfully!");

        const updatedProducts = products.filter(
          (product) => product.productId !== productIdToDelete
        );
        setProducts(updatedProducts);
        setDeleted(true);
      })
      .catch((error) => {
        console.error("Error deleting product: ", error);
        toast.error(error.response?.data?.message || "Error deleting product");
      });
  };

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8080/ecom/products/all?sort=desc")
      .then((response) => {
        const sortedProducts = response.data.sort(
          (a, b) => b.productId - a.productId
        );
        setProducts(sortedProducts);

        setDeleted(false);
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
      });
  }, [productId, deleted]);

  return (
    <div className="all-products-wrapper">
      <div className="products-header">
        <Package size={24} />
        <h2>All Live Products</h2>
      </div>

      {showUpdateModal && (
        <div className="update-modal">
          <UpdateProductForm product={selectedProduct} onUpdate={handleUpdate} onClose={closeUpdateModal}
          />
        </div>
      )}

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card-admin" key={product.productId}>
            <div className="product-image-admin">
              <img src={product.imageUrl} alt={product.name} />
            </div>
            <div className="product-details-admin">
              <h3>{product.name}</h3>
              <p className="product-id">ID: {product.productId}</p>
              <span className="product-category">{product.category}</span>
              <p className="product-desc">
                {product.description.length > 80
                  ? product.description.substring(0, 80) + "..."
                  : product.description}
              </p>
              <div className="product-price-admin">{product.price} MAD</div>
              <div className="product-actions">
                <button className="btn-edit" onClick={() => updateProduct(product.productId)}>
                  <Edit size={16} />
                  Edit
                </button>
                <button className="btn-delete" onClick={() => deleteProduct(product.productId)}>
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProductAdmin;
