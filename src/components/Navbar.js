import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onCreateClick }) => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/" className="logo">
          <div className="logo-container">
            <span className="logo-icon">📷</span>
            <span className="logo-text">SocialApp</span>
          </div>
        </Link>
        
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <div className="nav-icons">
          <Link to="/" className={`nav-icon ${location.pathname === '/' ? 'active' : ''}`}>
            <span>🏠</span>
          </Link>
          <Link to="/messages" className={`nav-icon ${location.pathname === '/messages' ? 'active' : ''}`}>
            <span>📤</span>
          </Link>
          <button className="nav-icon" onClick={onCreateClick}>
            <span>➕</span>
          </button>
          <Link to="/explore" className={`nav-icon ${location.pathname === '/explore' ? 'active' : ''}`}>
            <span>🧭</span>
          </Link>
          <Link to="/notifications" className={`nav-icon ${location.pathname === '/notifications' ? 'active' : ''}`}>
            <span>❤️</span>
          </Link>
          <Link to="/profile" className={`nav-icon ${location.pathname === '/profile' ? 'active' : ''}`}>
            <img 
              src={user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'} 
              alt="Profile" 
              className="nav-profile-pic"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;