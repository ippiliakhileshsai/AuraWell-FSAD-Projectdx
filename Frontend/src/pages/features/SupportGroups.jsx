import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SUPPORT_GROUPS } from '../../data/mockData';
import Navbar from '../../components/Navbar';
import './SupportGroups.css';

export default function SupportGroups() {
  const navigate = useNavigate();
  const [joinedGroups, setJoinedGroups] = useState([]);

  const toggleJoin = (id) => {
    setJoinedGroups(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="groups-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="groups-header">
          <h1>🤝 Support Groups</h1>
          <p>Join peer-led support groups focused on topics that matter to you. Share experiences and heal together.</p>
        </div>

        <div className="groups-grid">
          {SUPPORT_GROUPS.map((group, i) => (
            <div key={group.id} className="group-card glass-card" style={{ animationDelay: `${i * 0.08}s`, '--group-color': group.color }}>
              <div className="group-icon" style={{ background: `${group.color}20`, borderColor: `${group.color}40` }}>
                {group.icon}
              </div>
              <h3>{group.name}</h3>
              <span className="group-topic" style={{ color: group.color }}>{group.topic}</span>
              <p className="group-desc">{group.description}</p>

              <div className="group-meta">
                <span className="meta-item">👥 {group.members}/{group.maxMembers}</span>
                <span className="meta-item">📅 {group.schedule}</span>
              </div>

              <div className="group-facilitator">
                <span>Facilitated by</span>
                <strong>{group.facilitator}</strong>
              </div>

              <div className="group-capacity-bar">
                <div className="capacity-fill" style={{
                  width: `${(group.members / group.maxMembers) * 100}%`,
                  background: group.color,
                }} />
              </div>

              <button
                className={`group-join-btn ${joinedGroups.includes(group.id) ? 'joined' : ''}`}
                onClick={() => toggleJoin(group.id)}
                style={joinedGroups.includes(group.id) ? { background: group.color } : { borderColor: group.color, color: group.color }}
              >
                {joinedGroups.includes(group.id) ? '✓ Joined' : 'Join Group'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
