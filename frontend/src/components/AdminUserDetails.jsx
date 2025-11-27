import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../comp_css/AdminUserDetails.css'; 
import api from '../Router/api';
import { Users, MapPin, Mail, Phone, Calendar, Hash, UserCircle } from 'lucide-react';

function AdminUserDetails() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/ecom/customers/get-all-customer')
      .then((response) => {
        // Sort addresses for each user by timestamp in descending order
        const sortedUsers = response.data.map((user) => ({
          ...user,
          address: user.address.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
        }));
        setUsers(sortedUsers);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  // Function to get the latest address for a user
  const getLatestAddress = (user) => {
    const addresses = user.address;
    if (addresses && addresses.length > 0) {
      const latestAddress = addresses[0];
      return (
        <div>
          <h3>Latest Address</h3>
          <p>Flat No: {latestAddress.flatNo}</p>
          <p>Street: {latestAddress.street}</p>
          <p>City: {latestAddress.city}</p>
          <p>State: {latestAddress.state}</p>
          <p>Zip Code: {latestAddress.zipCode}</p>
        </div>
      );
    } else {
      return <p>No address available</p>;
    }
  };

  return (
    <div className="all-users-wrapper">
      <div className="users-header">
        <Users size={24} />
        <h2>All Customers</h2>
      </div>
      <div className="users-grid">
        {loading ? (
          <p className="loading-text">Loading customers...</p>
        ) : (
          users.map((user) => (
            <div className="user-card-admin" key={user.userId}>
              <div className="user-section">
                <div className="section-header">
                  <Users size={20} />
                  <h3>User Information</h3>
                </div>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label"><Hash size={14} /> User ID</span>
                    <span className="value">#{user.userId}</span>
                  </div>
                  <div className="info-item">
                    <span className="label"><Mail size={14} /> Email</span>
                    <span className="value">{user.email}</span>
                  </div>
                  <div className="info-item">
                    <span className="label"><UserCircle size={14} /> Name</span>
                    <span className="value">{user.firstName} {user.lastName}</span>
                  </div>
                  <div className="info-item">
                    <span className="label"><Phone size={14} /> Phone</span>
                    <span className="value">{user.phoneNumber}</span>
                  </div>
                  <div className="info-item">
                    <span className="label"><Calendar size={14} /> Registered</span>
                    <span className="value">{new Date(user.registerTime).toLocaleDateString()}</span>
                  </div>
                  <div className="info-item">
                    <span className="label"><Users size={14} /> Status</span>
                    <span className="status-badge">{user.userAccountStatus}</span>
                  </div>
                </div>
              </div>
              
              <div className="user-section">
                <div className="section-header">
                  <MapPin size={20} />
                  <h3>Latest Address</h3>
                </div>
                {user.address && user.address.length > 0 ? (
                  <div className="address-details">
                    <p>{user.address[0].flatNo}, {user.address[0].street}</p>
                    <p>{user.address[0].city}, {user.address[0].state}</p>
                    <p>Zip: {user.address[0].zipCode}</p>
                  </div>
                ) : (
                  <p className="no-data">No address available</p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminUserDetails;
