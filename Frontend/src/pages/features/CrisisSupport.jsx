import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './CrisisSupport.css';

const HOTLINES = [
  { name: 'National Suicide Prevention Lifeline', number: '988', available: '24/7' },
  { name: 'Crisis Text Line', number: 'Text HOME to 741741', available: '24/7' },
  { name: 'NAMI Helpline', number: '1-800-950-6264', available: 'Mon-Fri 10-10 ET' },
  { name: 'SAMHSA National Helpline', number: '1-800-662-4357', available: '24/7' },
];

const COPING_TECHNIQUES = [
  { title: 'Box Breathing', desc: 'Breathe in for 4 seconds, hold for 4, exhale for 4, hold for 4. Repeat.', icon: '🌬️' },
  { title: 'Grounding: 5-4-3-2-1', desc: 'Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.', icon: '🌿' },
  { title: 'Progressive Muscle Relaxation', desc: 'Tense each muscle group for 5 seconds, then release. Start from your toes.', icon: '🧘' },
  { title: 'Safe Place Visualization', desc: 'Close your eyes and imagine a place where you feel completely safe and calm.', icon: '🏖️' },
];

export default function CrisisSupport() {
  const navigate = useNavigate();
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState('');
  const [breathCount, setBreathCount] = useState(0);

  useEffect(() => {
    if (!breathingActive) return;
    const phases = ['Breathe In...', 'Hold...', 'Breathe Out...', 'Hold...'];
    let i = 0;
    const iv = setInterval(() => {
      setBreathPhase(phases[i % 4]);
      if (i % 4 === 0) setBreathCount(c => c + 1);
      i++;
      if (i >= 16) { setBreathingActive(false); setBreathPhase(''); }
    }, 4000);
    setBreathPhase(phases[0]);
    return () => clearInterval(iv);
  }, [breathingActive]);

  return (
    <div className="page-container">
      <Navbar />
      <div className="crisis-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="crisis-header">
          <div className="crisis-alert-badge">🆘 Immediate Support Available</div>
          <h1>Crisis Support</h1>
          <p>If you're in immediate danger, please call 911 or go to your nearest emergency room.</p>
        </div>

        <div className="crisis-layout">
          <div className="crisis-main">
            <section className="hotlines-section glass">
              <h2>📞 Emergency Hotlines</h2>
              <div className="hotlines-list">
                {HOTLINES.map((h, i) => (
                  <div key={i} className="hotline-card">
                    <div className="hotline-info">
                      <h3>{h.name}</h3>
                      <span className="hotline-avail">{h.available}</span>
                    </div>
                    <a href={`tel:${h.number.replace(/\D/g, '')}`} className="hotline-number">
                      {h.number}
                    </a>
                  </div>
                ))}
              </div>
            </section>

            <section className="coping-section">
              <h2>💡 Immediate Coping Techniques</h2>
              <div className="coping-grid">
                {COPING_TECHNIQUES.map((t, i) => (
                  <div key={i} className="coping-card glass-card">
                    <span className="coping-icon">{t.icon}</span>
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="crisis-sidebar">
            <div className="breathing-widget glass">
              <h2>🌬️ Breathing Exercise</h2>
              <p className="breathing-desc">A guided 4-4-4-4 box breathing exercise to calm your nervous system.</p>

              {breathingActive ? (
                <div className="breathing-active">
                  <div className="breath-circle">
                    <span className="breath-phase">{breathPhase}</span>
                  </div>
                  <span className="breath-counter">Cycle {breathCount}/4</span>
                  <button className="btn-secondary" onClick={() => setBreathingActive(false)}>Stop</button>
                </div>
              ) : (
                <button className="btn-primary breathing-start" onClick={() => { setBreathingActive(true); setBreathCount(0); }}>
                  Start Breathing Exercise
                </button>
              )}
            </div>

            <div className="reminder-card glass">
              <h3>💜 Remember</h3>
              <p>You are not alone. It's okay to ask for help. Your feelings are valid. This moment will pass.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
