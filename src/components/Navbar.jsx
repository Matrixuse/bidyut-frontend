import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass-navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-logo">
          JWT Authentication App
        </Link>
      </div>
      <div className="navbar-menu">
        {user ? (
          <>
             <div className="nav-user">
               <span className="welcome-text">Hi, {user.username}</span>
             </div>
             <button onClick={handleLogout} className="btn btn-outline">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
