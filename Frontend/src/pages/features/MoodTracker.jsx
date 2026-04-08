import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOOD_OPTIONS } from '../../data/mockData';
import Navbar from '../../components/Navbar';
import './MoodTracker.css';

export default function MoodTracker() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('mindhaven_moods');
    if (stored) setMoodHistory(JSON.parse(stored));
  }, []);

  const saveMood = () => {
    if (!selectedMood) return;
    const entry = {
      ...selectedMood,
      note,
      date: new Date().toISOString(),
      id: Date.now(),
    };
    const updated = [entry, ...moodHistory].slice(0, 30);
    setMoodHistory(updated);
    localStorage.setItem('mindhaven_moods', JSON.stringify(updated));
    setSaved(true);
    setNote('');
    setSelectedMood(null);
    setTimeout(() => setSaved(false), 3000);
  };

  const last7 = moodHistory.slice(0, 7).reverse();
  const avgMood = last7.length > 0 ? (last7.reduce((a, b) => a + b.value, 0) / last7.length).toFixed(1) : '—';

  return (
    <div className="page-container">
      <Navbar />
      <div className="mood-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="mood-header">
          <h1>📊 Mood Tracker</h1>
          <p>Check in with yourself. How are you feeling today?</p>
        </div>

        {saved && (
          <div className="mood-toast">✅ Mood logged! Keep it up 🌟</div>
        )}

        <div className="mood-layout">
          <div className="mood-checkin glass">
            <h2>Today's Check-In</h2>
            <div className="mood-selector">
              {MOOD_OPTIONS.map(m => (
                <button
                  key={m.value}
                  className={`mood-option ${selectedMood?.value === m.value ? 'selected' : ''}`}
                  onClick={() => setSelectedMood(m)}
                  style={selectedMood?.value === m.value ? { borderColor: m.color, background: `${m.color}15` } : {}}
                >
                  <span className="mood-emoji">{m.emoji}</span>
                  <span className="mood-label">{m.label}</span>
                </button>
              ))}
            </div>

            <textarea
              className="mood-note"
              placeholder="Add a note about your day (optional)..."
              value={note}
              onChange={e => setNote(e.target.value)}
              rows={3}
            />

            <button className="btn-primary mood-save" onClick={saveMood} disabled={!selectedMood}>
              Log Mood
            </button>
          </div>

          <div className="mood-insights glass">
            <h2>Your Insights</h2>

            <div className="insight-stat">
              <span className="insight-num">{avgMood}</span>
              <span className="insight-label">7-Day Average</span>
            </div>

            <div className="insight-stat">
              <span className="insight-num">{moodHistory.length}</span>
              <span className="insight-label">Total Check-ins</span>
            </div>

            {last7.length > 0 && (
              <div className="mood-chart">
                <h3>Last 7 Days</h3>
                <div className="chart-bars">
                  {last7.map((entry, i) => (
                    <div key={i} className="chart-bar-wrap">
                      <div
                        className="chart-bar"
                        style={{
                          height: `${(entry.value / 5) * 100}%`,
                          background: entry.color
                        }}
                        title={`${entry.label} - ${new Date(entry.date).toLocaleDateString()}`}
                      />
                      <span className="chart-day">
                        {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'short' }).charAt(0)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mood-history-list">
              <h3>Recent Entries</h3>
              {moodHistory.slice(0, 5).map(entry => (
                <div key={entry.id} className="history-item">
                  <span className="history-emoji">{entry.emoji}</span>
                  <div className="history-info">
                    <span className="history-label">{entry.label}</span>
                    <span className="history-date">{new Date(entry.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  </div>
                  {entry.note && <p className="history-note">{entry.note}</p>}
                </div>
              ))}
              {moodHistory.length === 0 && (
                <p className="empty-text">No entries yet. Start checking in!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
