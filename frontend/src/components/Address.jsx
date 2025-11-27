import React, { useState } from "react";
import { X, MapPin } from "lucide-react";
import { toast } from 'react-toastify';
import api from "../Router/api";
import { useNavigate } from "react-router-dom";

const Address = ({ onclose }) => {
  const navigate=useNavigate();
  const userid = localStorage.getItem("userid");
  const addressobj = {
    flatNo: "",
    city: "",
    state: "",
    zipCode: "",
    street: "",
  };
  const [address, setAddress] = useState(addressobj);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prevAddress) => ({
      ...prevAddress,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(address);
    api
      .post(`/ecom/customer-addresses/${userid}`, address)
      .then((response) => {
        toast.success("Address added successfully");
        navigate(`/user/profile/${userid}`);
        onclose(); 
        window.location.reload(); 
      })
      .catch((error) => {
        toast.error(error.response.data.message || "Failed to add address");
        console.error("Error fetching data from the API: ", error);
      });
      
  };

  return (
    <>
      <div className="modal-backdrop" onClick={onclose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="modal-title">
              <MapPin size={20} />
              <h2>Add Address</h2>
            </div>
            <button className="modal-close-btn" onClick={onclose}>
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="modal-form">
            <div className="form-group">
              <label htmlFor="flatNo">Building / Flat No</label>
              <input
                type="text"
                name="flatNo"
                value={address.flatNo}
                onChange={handleChange}
                placeholder="Enter building/flat number"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="street">Street Address</label>
              <input
                type="text"
                name="street"
                value={address.street}
                onChange={handleChange}
                placeholder="Enter street address"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  name="city"
                  value={address.city}
                  onChange={handleChange}
                  placeholder="City"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="zipCode">Zip Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={address.zipCode}
                  onChange={handleChange}
                  placeholder="Zip code"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="state">State / Province</label>
              <input
                type="text"
                name="state"
                value={address.state}
                onChange={handleChange}
                placeholder="Enter state or province"
                required
              />
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-modal-cancel" onClick={onclose}>Cancel</button>
              <button type="submit" className="btn-modal-submit">Save Address</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Address;
