import React from 'react';
import { FiMenu, FiSearch, FiBell, FiUser, FiGrid } from 'react-icons/fi';
import './Header.css';

function Header({ onMenuClick }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <FiMenu size={24} />
        </button>
        <div className="logo">
          <div className="logo-icon">▶</div>
          <span className="logo-text">YouTube</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-container">
          <input type="text" placeholder="Buscar" className="search-input" />
          <button className="search-btn">
            <FiSearch size={20} />
          </button>
        </div>
      </div>

      <div className="header-right">
        <button className="header-icon-btn">
          <FiGrid size={20} />
        </button>
        <button className="header-icon-btn">
          <FiBell size={20} />
        </button>
        <button className="user-profile">
          <FiUser size={20} />
        </button>
      </div>
    </header>
  );
}

export default Header;
