import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RESOURCES, PERSPECTIVES } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import './Resources.css';

export default function Resources() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const filters = [
    { id: 'all', label: 'All', icon: '📋' },
    ...PERSPECTIVES,
  ];

  const filtered = activeFilter === 'all'
    ? RESOURCES
    : RESOURCES.filter(r => r.perspective === activeFilter);

  return (
    <div className="page-container">
      <Navbar />
      <div className="resources-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="resources-header">
          <h1>📚 Self-Help Resources</h1>
          <p>Curated articles, exercises, and guides from leading experts to support your mental health journey.</p>
        </div>

        <div className="resource-filters">
          {filters.map(f => (
            <button
              key={f.id}
              className={`filter-btn ${activeFilter === f.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
              style={activeFilter === f.id && f.color ? { background: `${f.color}20`, borderColor: `${f.color}50`, color: f.color } : {}}
            >
              {f.icon} {f.label}
            </button>
          ))}
        </div>

        <div className="resources-list">
          {filtered.map((r, i) => (
            <div key={r.id} className="resource-card glass-card" style={{ animationDelay: `${i * 0.06}s` }} onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}>
              <div className="resource-icon-lg">{r.icon}</div>
              <div className="resource-main">
                <div className="resource-top">
                  <span className="resource-category">{r.category}</span>
                  <span className="resource-time">⏱️ {r.readTime}</span>
                </div>
                <h3>{r.title}</h3>
                <p className="resource-author">By {r.author}</p>
                {expandedId === r.id && (
                  <div className="resource-expanded">
                    <p>{r.description}</p>
                    <button className="btn-primary resource-cta">Start Reading →</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-filter">
            <p>No resources found for this perspective. Try another filter!</p>
          </div>
        )}
      </div>
    </div>
  );
}
