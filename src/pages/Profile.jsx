import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const { user, token } = useContext(AuthContext);
  const [profileData, setProfileData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      const fetchProfile = async () => {
        try {
          const res = await axios.get('http://localhost:3000/api/profile');
          setProfileData(res.data.user);
        } catch (err) {
          setError('Failed to load profile data');
        }
      };
      fetchProfile();
    }
  }, [token]);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="page-container">
      <div className="profile-card glass-panel">
        <div className="profile-header">
          <div className="avatar">{user.username.charAt(0).toUpperCase()}</div>
          <h2>{user.username}'s Profile</h2>
        </div>
        
        <div className="profile-content">
          <h3>Account Information</h3>
          {error ? (
            <div className="alert alert-error">{error}</div>
          ) : profileData ? (
            <div className="info-grid">
              <div className="info-item">
                <span className="label">User ID:</span>
                <span className="value">{profileData.id}</span>
              </div>
              <div className="info-item">
                <span className="label">Username:</span>
                <span className="value">{profileData.username}</span>
              </div>
              <div className="info-item">
                <span className="label">Token Data:</span>
                <span className="value status-active">Active</span>
              </div>
            </div>
          ) : (
            <div className="loading-spinner">Loading profile...</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
