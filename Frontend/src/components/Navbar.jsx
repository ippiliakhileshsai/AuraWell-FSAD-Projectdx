import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Features', path: '/landing' },
    { label: 'Journal', path: '/journal' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ label: '⚡ Admin', path: '/admin' });
  }

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="nav-brand" onClick={() => navigate('/dashboard')}>
          🏛️ <span>MindHaven</span>
        </div>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <button
              key={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => { navigate(item.path); setMenuOpen(false); }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <div className="nav-user" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="nav-avatar">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <span className="nav-username">{user?.name || 'User'}</span>
          </div>
          <button className="nav-logout" onClick={handleLogout}>
            Sign Out
          </button>
        </div>

        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
