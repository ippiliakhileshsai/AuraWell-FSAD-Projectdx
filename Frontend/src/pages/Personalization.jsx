import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PERSPECTIVES } from '../data/mockData';
import './Personalization.css';

export default function Personalization() {
  const [selected, setSelected] = useState([]);
  const { updatePreferences } = useAuth();
  const navigate = useNavigate();

  const toggle = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    updatePreferences(selected.length > 0 ? selected : ['clinical']);
    navigate('/dashboard');
  };

  return (
    <div className="personalize-container">
      <div className="personalize-orb" />

      <div className="personalize-content">
        <div className="personalize-header">
          <span className="personalize-step">Step 1 of 1</span>
          <h1>How would you like to explore?</h1>
          <p>Choose the perspectives that resonate with you. You can always change this later.</p>
        </div>

        <div className="perspective-grid">
          {PERSPECTIVES.map((p) => (
            <div
              key={p.id}
              className={`perspective-card ${selected.includes(p.id) ? 'selected' : ''}`}
              onClick={() => toggle(p.id)}
              style={{
                '--card-color': p.color,
                borderColor: selected.includes(p.id) ? p.color : undefined,
              }}
            >
              <div className="perspective-check">
                {selected.includes(p.id) ? '✓' : ''}
              </div>
              <div className="perspective-icon">{p.icon}</div>
              <h3>{p.label}</h3>
              <p>{p.description}</p>
            </div>
          ))}
        </div>

        <div className="personalize-actions">
          <button className="btn-primary" onClick={handleContinue}>
            Continue to Dashboard →
          </button>
          <button className="btn-skip" onClick={handleContinue}>
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
