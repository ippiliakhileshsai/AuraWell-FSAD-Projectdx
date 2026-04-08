import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RESOURCES } from '../../data/mockData';
import Navbar from '../../components/Navbar';
import './Admin.css';

export default function AdminResources() {
  const navigate = useNavigate();
  const [resources, setResources] = useState([...RESOURCES]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'Article', perspective: 'clinical', author: '', readTime: '5 min', description: '', icon: '📖' });

  const handleAdd = () => {
    if (!form.title || !form.author) return;
    setResources([{ ...form, id: `r${Date.now()}` }, ...resources]);
    setForm({ title: '', category: 'Article', perspective: 'clinical', author: '', readTime: '5 min', description: '', icon: '📖' });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setResources(resources.filter(r => r.id !== id));
  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="admin-content page-content">
        <button className="back-link" onClick={() => navigate('/admin')}>← Back to Admin</button>

        <div className="admin-header">
          <div className="admin-title-row">
            <h1>📚 Manage Resources</h1>
            <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Cancel' : '+ Add Resource'}
            </button>
          </div>
        </div>

        {showForm && (
          <div className="admin-form glass">
            <div className="form-row">
              <div className="form-group"><label>Title</label><input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Resource title" /></div>
              <div className="form-group"><label>Author</label><input value={form.author} onChange={e => setForm({...form, author: e.target.value})} placeholder="Author name" /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Category</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  <option>Article</option><option>Guide</option><option>Exercise</option>
                </select>
              </div>
              <div className="form-group"><label>Perspective</label>
                <select value={form.perspective} onChange={e => setForm({...form, perspective: e.target.value})}>
                  <option value="clinical">Clinical</option><option value="spiritual">Spiritual</option><option value="inspirational">Inspirational</option><option value="researcher">Research</option><option value="leaders">Leaders</option>
                </select>
              </div>
              <div className="form-group"><label>Read Time</label><input value={form.readTime} onChange={e => setForm({...form, readTime: e.target.value})} /></div>
            </div>
            <div className="form-group"><label>Description</label><textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={2} placeholder="Resource description" /></div>
            <button className="btn-primary" onClick={handleAdd}>Add Resource</button>
          </div>
        )}

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Title</th><th>Category</th><th>Perspective</th><th>Author</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {resources.map(r => (
                <tr key={r.id}>
                  <td><div className="table-title">{r.icon} {r.title}</div></td>
                  <td><span className="table-badge">{r.category}</span></td>
                  <td>{r.perspective}</td>
                  <td>{r.author}</td>
                  <td><button className="table-delete" onClick={() => handleDelete(r.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
