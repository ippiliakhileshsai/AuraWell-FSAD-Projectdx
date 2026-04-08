import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Journal.css';

export default function Journal() {
  const [entries, setEntries] = useState([]);
  const [newContent, setNewContent] = useState('');
  const [mood, setMood] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('mindhaven_journal');
    if (stored) setEntries(JSON.parse(stored));
  }, []);

  const saveEntries = (updated) => {
    setEntries(updated);
    localStorage.setItem('mindhaven_journal', JSON.stringify(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    const entry = {
      id: Date.now().toString(),
      content: newContent,
      mood: mood || null,
      created_at: new Date().toISOString(),
    };
    saveEntries([entry, ...entries]);
    setNewContent('');
    setMood('');
  };

  const deleteEntry = (id) => {
    saveEntries(entries.filter(e => e.id !== id));
  };

  const moods = ['🌟', '😊', '😐', '😔', '😢'];

  return (
    <div className="page-container">
      <Navbar />
      <div className="journal-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="journal-header">
          <h1>✍️ My Journal</h1>
          <p>A private space for your thoughts, feelings, and reflections.</p>
        </div>

        <div className="journal-layout">
          <div className="compose-section glass">
            <h2>New Entry</h2>
            <form onSubmit={handleSubmit}>
              <textarea
                value={newContent}
                onChange={e => setNewContent(e.target.value)}
                placeholder="What's on your mind right now?"
                className="journal-textarea"
                rows={5}
              />
              <div className="compose-footer">
                <div className="mood-tags">
                  <span className="mood-label-text">Mood:</span>
                  {moods.map(m => (
                    <button
                      key={m}
                      type="button"
                      className={`mood-tag ${mood === m ? 'active' : ''}`}
                      onClick={() => setMood(mood === m ? '' : m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <button type="submit" className="btn-primary" disabled={!newContent.trim()}>
                  Save Entry
                </button>
              </div>
            </form>
          </div>

          <div className="entries-section">
            <h2>Past Entries ({entries.length})</h2>
            {entries.length === 0 ? (
              <div className="empty-journal">
                <p>Your journal is empty. Start writing above to create your first entry.</p>
              </div>
            ) : (
              <div className="entries-list">
                {entries.map(entry => (
                  <div key={entry.id} className="entry-card glass-card">
                    <div className="entry-header">
                      <div className="entry-meta">
                        {entry.mood && <span className="entry-mood">{entry.mood}</span>}
                        <span className="entry-date">
                          {new Date(entry.created_at).toLocaleString(undefined, {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </span>
                      </div>
                      <button className="entry-delete" onClick={() => deleteEntry(entry.id)}>✕</button>
                    </div>
                    <p className="entry-text">{entry.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
