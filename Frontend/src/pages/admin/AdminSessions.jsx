import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './Admin.css';

const MOCK_SESSIONS = [
  { id: 1, student: 'Alex Johnson', therapist: 'Dr. Emily Watson', date: '2026-04-08', time: '10:00 AM', status: 'Scheduled' },
  { id: 2, student: 'Emma S.', therapist: 'Priya Sharma', date: '2026-04-08', time: '2:00 PM', status: 'Scheduled' },
  { id: 3, student: 'Jake T.', therapist: 'Dr. Michael Rivera', date: '2026-04-07', time: '11:00 AM', status: 'Completed' },
  { id: 4, student: 'Sarah M.', therapist: 'Sarah Kim', date: '2026-04-07', time: '3:00 PM', status: 'Completed' },
  { id: 5, student: 'Chris P.', therapist: 'Dr. James Okafor', date: '2026-04-09', time: '9:00 AM', status: 'Scheduled' },
];

export default function AdminSessions() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Navbar />
      <div className="admin-content page-content">
        <button className="back-link" onClick={() => navigate('/admin')}>← Back to Admin</button>

        <div className="admin-header">
          <h1>📅 Manage Sessions</h1>
          <p>View and manage counseling session schedules.</p>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Student</th><th>Therapist</th><th>Date</th><th>Time</th><th>Status</th></tr>
            </thead>
            <tbody>
              {MOCK_SESSIONS.map(s => (
                <tr key={s.id}>
                  <td>{s.student}</td>
                  <td>{s.therapist}</td>
                  <td>{s.date}</td>
                  <td>{s.time}</td>
                  <td>
                    <span className={`status-badge ${s.status.toLowerCase()}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
