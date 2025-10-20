import React from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = ApiService.getUser();

  const handleLogout = () => {
    ApiService.logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Dashboard</h1>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="welcome-card">
          <h2>Welcome, {user?.email}!</h2>
          <p>You have successfully logged in to your account.</p>
        </div>

        <div className="info-card">
          <h3>Account Information</h3>
          <div className="info-row">
            <span className="label">Email:</span>
            <span className="value">{user?.email}</span>
          </div>
          <div className="info-row">
            <span className="label">User ID:</span>
            <span className="value">{user?.id}</span>
          </div>
          {user?.created_at && (
            <div className="info-row">
              <span className="label">Member since:</span>
              <span className="value">
                {new Date(user.created_at).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
