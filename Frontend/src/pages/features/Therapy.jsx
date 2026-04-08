import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { THERAPISTS } from '../../data/mockData';
import Navbar from '../../components/Navbar';
import './Therapy.css';

export default function Therapy() {
  const navigate = useNavigate();
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleBook = () => {
    if (bookingDate && bookingTime && selectedTherapist) {
      setBookingConfirmed(true);
      setTimeout(() => setBookingConfirmed(false), 4000);
    }
  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="therapy-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="therapy-header">
          <h1>🛋️ Virtual Therapy Sessions</h1>
          <p>Connect with licensed therapists for personalized one-on-one or group therapy sessions.</p>
        </div>

        {bookingConfirmed && (
          <div className="booking-toast">
            ✅ Session booked with {selectedTherapist.name} on {bookingDate} at {bookingTime}
          </div>
        )}

        <div className="therapy-layout">
          <div className="therapist-list">
            <h2>Our Therapists</h2>
            <div className="therapist-grid">
              {THERAPISTS.map(t => (
                <div
                  key={t.id}
                  className={`therapist-card glass-card ${selectedTherapist?.id === t.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTherapist(t)}
                >
                  <div className="therapist-avatar">{t.image}</div>
                  <div className="therapist-info">
                    <h3>{t.name}</h3>
                    <span className="therapist-title">{t.title}</span>
                    <span className="therapist-specialty">{t.specialty}</span>
                    <div className="therapist-meta">
                      <span>⭐ {t.rating}</span>
                      <span>📋 {t.sessions} sessions</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedTherapist && (
            <div className="booking-panel glass">
              <h2>Book a Session</h2>
              <div className="selected-therapist-preview">
                <span className="preview-avatar">{selectedTherapist.image}</span>
                <div>
                  <h3>{selectedTherapist.name}</h3>
                  <p>{selectedTherapist.specialty}</p>
                </div>
              </div>
              <p className="therapist-bio">{selectedTherapist.bio}</p>

              <div className="availability">
                <h4>Availability</h4>
                <div className="avail-tags">
                  {selectedTherapist.availability.map((slot, i) => (
                    <span key={i} className="avail-tag">{slot}</span>
                  ))}
                </div>
              </div>

              <div className="booking-form">
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" value={bookingDate} onChange={e => setBookingDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Time</label>
                  <select value={bookingTime} onChange={e => setBookingTime(e.target.value)}>
                    <option value="">Select time</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="16:00">4:00 PM</option>
                  </select>
                </div>
                <button className="btn-primary book-btn" onClick={handleBook} disabled={!bookingDate || !bookingTime}>
                  Book Session
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
