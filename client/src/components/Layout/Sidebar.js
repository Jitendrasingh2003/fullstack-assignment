import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FiHome, FiPackage, FiSearch } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <h1>Productr</h1>
          <div className="logo-icon">🔥</div>
        </div>

        <div className="sidebar-search">
          <div className="sidebar-search-wrapper">
            <FiSearch className="search-icon" />
            <input
              type="text"
              className="sidebar-search-input"
              placeholder="Search"
            />
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            className={({ isActive }) => `sidebar-nav-item ${isActive && location.pathname === '/' ? 'active' : ''}`}
            onClick={onClose}
          >
            <FiHome className="nav-icon" />
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <FiPackage className="nav-icon" />
            Products
          </NavLink>
        </nav>

        <div className="sidebar-profile">
          <div className="sidebar-avatar">
            {user?.email?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <div className="sidebar-profile-info">
            <div className="sidebar-profile-name">{user?.email || 'User'}</div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
