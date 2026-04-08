import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DASHBOARD_FEATURES } from '../data/mockData';
import Navbar from '../components/Navbar';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const hours = new Date().getHours();
  const greeting = hours < 12 ? 'Good Morning' : hours < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="page-container">
      <Navbar />
      <div className="dash-bg-gradient" />

      <div className="dash-content">
        <div className="dash-hero">
          <div className="dash-greeting">
            <span className="greeting-label">{greeting}</span>
            <h1>{user?.name || 'Student'} 👋</h1>
            <p className="dash-tagline">Your mental wellness journey continues today.</p>
          </div>

          <div className="dash-stats-row">
            <div className="dash-stat glass-card">
              <span className="stat-num">7</span>
              <span className="stat-label">Day Streak</span>
              <span className="stat-icon">🔥</span>
            </div>
            <div className="dash-stat glass-card">
              <span className="stat-num">12</span>
              <span className="stat-label">Sessions</span>
              <span className="stat-icon">🛋️</span>
            </div>
            <div className="dash-stat glass-card">
              <span className="stat-num">4.2</span>
              <span className="stat-label">Avg Mood</span>
              <span className="stat-icon">😊</span>
            </div>
          </div>
        </div>

        <section className="dash-features-section">
          <h2 className="section-title">Explore Features</h2>
          <div className="dash-features-grid">
            {DASHBOARD_FEATURES.map((feature, i) => (
              <div
                key={feature.id}
                className="dash-feature-card glass-card"
                onClick={() => navigate(feature.route)}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="feature-card-icon" style={{ background: feature.gradient }}>
                  {feature.icon}
                </div>
                <div className="feature-card-info">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
                <span className="feature-card-arrow">→</span>
              </div>
            ))}
          </div>
        </section>

        <section className="dash-quick-section">
          <h2 className="section-title">Quick Actions</h2>
          <div className="quick-actions">
            <button className="quick-action-btn" onClick={() => navigate('/mood')}>
              <span>📊</span> Log Today's Mood
            </button>
            <button className="quick-action-btn" onClick={() => navigate('/journal')}>
              <span>✍️</span> Write in Journal
            </button>
            <button className="quick-action-btn" onClick={() => navigate('/crisis')}>
              <span>🆘</span> Crisis Support
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
