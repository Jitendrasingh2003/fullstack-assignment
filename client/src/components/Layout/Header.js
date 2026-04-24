import React from 'react';
import { useLocation } from 'react-router-dom';
import { FiSearch, FiBell, FiMenu } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const Header = ({ onToggleSidebar, searchQuery, onSearchChange }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const getPageName = () => {
    switch (location.pathname) {
      case '/': return 'Home';
      case '/products': return 'Products';
      default: return 'Dashboard';
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="sidebar-toggle" onClick={onToggleSidebar}>
          <FiMenu />
        </button>
        <div className="header-breadcrumb">
          <span className="active">{getPageName()}</span>
        </div>
      </div>

      <div className="header-search">
        <FiSearch className="search-icon" />
        <input
          type="text"
          className="header-search-input"
          placeholder="Search Services, Products"
          value={searchQuery || ''}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

      <div className="header-right">
        <button className="header-notification">
          <FiBell size={20} />
        </button>
        <div className="header-avatar" onClick={logout} title="Logout">
          {user?.email?.charAt(0)?.toUpperCase() || 'A'}
        </div>
      </div>
    </header>
  );
};

export default Header;
