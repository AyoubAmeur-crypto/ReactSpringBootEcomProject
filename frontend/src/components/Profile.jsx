import React, { useState, useEffect } from "react";
import { User, MapPin, Lock, Mail, Phone, Calendar } from "lucide-react";
import { toast } from 'react-toastify';
import api from "../Router/api";
import "../comp_css/Profile.css";
import Address from "../components/Address";
import UpdateAddress from "../components/UpdateAddress";

const userid = localStorage.getItem("userid");
const passData={
  newpass:""
}



const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [add, setAdd] = useState(null);
  const [addressModal, setAddressModal] = useState(false);
  const [updateaddressModal, setUpdateAddressModal] = useState(false);
  const [showPassSection, setShowPassSection] = useState(false);
  const [passform, setNewPassword1] = useState("");
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const val = e.target.value;
    setNewPassword1({ ...passform, [e.target.name]: val });
  };

  const handleSubmit = (e) => {
    
    e.preventDefault();

    api
      .put(`/ecom/customers/update-password/${userid}`, passform)
      .then((response) => {
        toast.success("Password updated successfully");
        setShowPassSection(false);
      })
      .catch((error) => {
        toast.error("Error occurred. Please try again");
      });
  };
  const changePassword = () => {
    setShowPassSection(true);
  };

  const handlerUpdateAddress = (latestAddress) => {
    setAdd(latestAddress);
    setUpdateAddressModal(true);
  };

  const showUpdateAddAddressModal = () => {
    setUpdateAddressModal(false);
  };
  const showAddAddressModal = () => {
    setAddressModal(false);
  };
  const handlerAddAddress = (userid) => {
    setAddressModal(true);
    console.log("called...... show");
  };

  useEffect(() => {
    api
      .get(`/ecom/customers/${userid}`)
      .then((response) => {
        setProfileData(response.data);
        setAddressModal(false);
      })
      .catch((error) => {
        console.error("Error fetching data from the API: ", error);
      });
  }, [userid]);


  const {newpass}=passform;
  const latestAddress = profileData?.address?.length
    ? profileData.address[profileData.address.length - 1]
    : null;

  return (
    <div className="profile-wrapper">
      <div className="profile-page-container">
        <div className="profile-main">
          {addressModal && <Address onclose={showAddAddressModal} />}
          {updateaddressModal && (
            <UpdateAddress address={add} onclose={showUpdateAddAddressModal} />
          )}

          <div className="profile-header-section">
            <div className="profile-avatar">
              <User size={48} />
            </div>
            <div>
              <h1>My Profile</h1>
              {profileData && (
                <p className="profile-status">
                  {profileData.userAccountStatus === 'ACTIVE' ? '✓ Active Account' : profileData.userAccountStatus}
                </p>
              )}
            </div>
          </div>

          <div className="profile-grid">
            <div className="profile-info-card">
              <h2>
                <User size={20} />
                Personal Information
              </h2>
              {profileData ? (
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Full Name</span>
                    <span className="info-value">{profileData.firstName} {profileData.lastName}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      <Mail size={14} />
                      Email
                    </span>
                    <span className="info-value">{profileData.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      <Phone size={14} />
                      Phone Number
                    </span>
                    <span className="info-value">{profileData.phoneNumber}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      <Calendar size={14} />
                      Member Since
                    </span>
                    <span className="info-value">
                      {new Date(profileData.registerTime).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="loading-text">Loading profile data...</p>
              )}
            </div>

            <div className="address-card">
              <h2>
                <MapPin size={20} />
                {latestAddress ? 'Shipping Address' : 'Add Address'}
              </h2>
              {latestAddress ? (
                <>
                  <div className="address-details">
                    <p><strong>Building:</strong> {latestAddress.flatNo}</p>
                    <p><strong>Street:</strong> {latestAddress.street}</p>
                    <p><strong>City:</strong> {latestAddress.city}</p>
                    <p><strong>State:</strong> {latestAddress.state}</p>
                    <p><strong>Zip Code:</strong> {latestAddress.zipCode}</p>
                  </div>
                  <button
                    className="btn-update-address"
                    onClick={() => handlerUpdateAddress(latestAddress)}
                  >
                    Update Address
                  </button>
                </>
              ) : (
                <>
                  <p className="no-address-text">No address on file</p>
                  <button
                    className="btn-add-address"
                    onClick={() => handlerAddAddress()}
                  >
                    Add Address
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="profile-sidebar">
          <div className="password-card">
            <h3>
              <Lock size={20} />
              Security
            </h3>
            {showPassSection ? (
              <form onSubmit={handleSubmit} className="password-form">
                <div className="form-group">
                  <label htmlFor="newPassword">New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={newpass}
                    onChange={handleChange}
                    placeholder="Enter new password"
                  />
                </div>
                {error && <p className="error-text">{error}</p>}
                <div className="button-group">
                  <button type="submit" className="btn-submit">Update Password</button>
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => setShowPassSection(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                className="btn-change-password"
                onClick={() => changePassword()}
              >
                Change Password
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
