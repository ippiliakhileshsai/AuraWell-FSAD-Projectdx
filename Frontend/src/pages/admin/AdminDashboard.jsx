import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './Admin.css';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: 'Total Users', value: '1,247', icon: '👥', change: '+12%' },
    { label: 'Active Sessions', value: '38', icon: '🛋️', change: '+5%' },
    { label: 'Resources', value: '156', icon: '📚', change: '+8' },
    { label: 'Support Groups', value: '6', icon: '🤝', change: 'Active' },
  ];

  const recentActivity = [
    { action: 'New user registered', user: 'Emma S.', time: '2 min ago', icon: '🆕' },
    { action: 'Therapy session booked', user: 'Jake T.', time: '15 min ago', icon: '📅' },
    { action: 'New forum post', user: 'Anonymous', time: '32 min ago', icon: '💬' },
    { action: 'Joined "Anxiety Warriors"', user: 'Sarah M.', time: '1 hour ago', icon: '🤝' },
    { action: 'Resource added', user: 'Admin', time: '2 hours ago', icon: '📖' },
    { action: 'Crisis support accessed', user: 'Anonymous', time: '3 hours ago', icon: '🆘' },
  ];

  return (
    <div className="page-container">
      <Navbar />
      <div className="admin-content page-content">
        <div className="admin-header">
          <h1>⚡ Admin Dashboard</h1>
          <p>Platform overview and management tools.</p>
        </div>

        <div className="admin-stats">
          {stats.map((s, i) => (
            <div key={i} className="admin-stat-card glass-card">
              <div className="stat-icon-lg">{s.icon}</div>
              <div className="stat-body">
                <span className="stat-value">{s.value}</span>
                <span className="stat-name">{s.label}</span>
              </div>
              <span className="stat-change">{s.change}</span>
            </div>
          ))}
        </div>

        <div className="admin-grid">
          <div className="admin-panel glass">
            <h2>Quick Actions</h2>
            <div className="admin-actions">
              <button className="admin-action-btn" onClick={() => navigate('/admin/resources')}>
                📚 Manage Resources
              </button>
              <button className="admin-action-btn" onClick={() => navigate('/admin/sessions')}>
                📅 Manage Sessions
              </button>
              <button className="admin-action-btn" onClick={() => navigate('/admin/users')}>
                👥 View Users
              </button>
            </div>
          </div>

          <div className="admin-panel glass">
            <h2>Recent Activity</h2>
            <div className="activity-feed">
              {recentActivity.map((item, i) => (
                <div key={i} className="activity-item">
                  <span className="activity-icon">{item.icon}</span>
                  <div className="activity-info">
                    <span className="activity-action">{item.action}</span>
                    <span className="activity-meta">{item.user} • {item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
