import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './Admin.css';

const MOCK_USERS = [
  { id: 1, name: 'Alex Johnson', email: 'student@mindhaven.com', role: 'Student', joined: '2026-03-15', sessions: 12, lastActive: '2 min ago' },
  { id: 2, name: 'Emma S.', email: 'emma@university.edu', role: 'Student', joined: '2026-03-20', sessions: 5, lastActive: '1 hour ago' },
  { id: 3, name: 'Jake T.', email: 'jake@university.edu', role: 'Student', joined: '2026-03-22', sessions: 8, lastActive: '3 hours ago' },
  { id: 4, name: 'Sarah M.', email: 'sarah@university.edu', role: 'Student', joined: '2026-04-01', sessions: 3, lastActive: '1 day ago' },
  { id: 5, name: 'Chris P.', email: 'chris@university.edu', role: 'Student', joined: '2026-04-03', sessions: 1, lastActive: '5 hours ago' },
];

export default function AdminUsers() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Navbar />
      <div className="admin-content page-content">
        <button className="back-link" onClick={() => navigate('/admin')}>← Back to Admin</button>

        <div className="admin-header">
          <h1>👥 User Management</h1>
          <p>View registered users and their activity.</p>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Sessions</th><th>Last Active</th></tr>
            </thead>
            <tbody>
              {MOCK_USERS.map(u => (
                <tr key={u.id}>
                  <td><strong>{u.name}</strong></td>
                  <td>{u.email}</td>
                  <td><span className="table-badge">{u.role}</span></td>
                  <td>{u.joined}</td>
                  <td>{u.sessions}</td>
                  <td className="text-muted">{u.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
