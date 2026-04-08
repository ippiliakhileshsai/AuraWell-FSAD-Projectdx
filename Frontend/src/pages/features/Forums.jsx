import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FORUM_POSTS } from '../../data/mockData';
import Navbar from '../../components/Navbar';
import './Forums.css';

export default function Forums() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState(FORUM_POSTS);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('General');
  const [showForm, setShowForm] = useState(false);
  const [expandedPost, setExpandedPost] = useState(null);
  const [replyText, setReplyText] = useState('');

  const categories = ['General', 'Anxiety', 'Depression', 'Mindfulness', 'Social', 'Academic'];

  const handlePost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const post = {
      id: `f${Date.now()}`,
      title: newTitle,
      author: 'You',
      content: newContent,
      category: newCategory,
      timestamp: new Date().toISOString(),
      upvotes: 0,
      replies: [],
    };
    setPosts([post, ...posts]);
    setNewTitle('');
    setNewContent('');
    setShowForm(false);
  };

  const handleUpvote = (postId) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p));
  };

  const handleReply = (postId) => {
    if (!replyText.trim()) return;
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          replies: [...p.replies, {
            id: `fr${Date.now()}`,
            author: 'You',
            content: replyText,
            timestamp: new Date().toISOString(),
            upvotes: 0,
          }],
        };
      }
      return p;
    }));
    setReplyText('');
  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="forums-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="forums-header">
          <div className="forums-title-row">
            <div>
              <h1>💬 Community Forums</h1>
              <p>Share, support, and connect with fellow students.</p>
            </div>
            <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Cancel' : '+ New Post'}
            </button>
          </div>
        </div>

        {showForm && (
          <div className="new-post-form glass">
            <h3>Create a Post</h3>
            <input
              className="forum-input"
              placeholder="Post title..."
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
            />
            <textarea
              className="forum-textarea"
              placeholder="What's on your mind?"
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              rows={4}
            />
            <div className="form-bottom">
              <select className="forum-select" value={newCategory} onChange={e => setNewCategory(e.target.value)}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button className="btn-primary" onClick={handlePost}>Post</button>
            </div>
          </div>
        )}

        <div className="forum-posts">
          {posts.map(post => (
            <div key={post.id} className="forum-post glass-card">
              <div className="post-vote">
                <button className="vote-btn" onClick={() => handleUpvote(post.id)}>▲</button>
                <span className="vote-count">{post.upvotes}</span>
              </div>

              <div className="post-main" onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}>
                <div className="post-meta">
                  <span className="post-category">{post.category}</span>
                  <span className="post-author">by {post.author}</span>
                  <span className="post-time">{new Date(post.timestamp).toLocaleDateString()}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-content">{post.content}</p>
                <div className="post-actions">
                  <span className="post-replies-count">💬 {post.replies.length} replies</span>
                </div>
              </div>

              {expandedPost === post.id && (
                <div className="post-expanded">
                  <div className="replies-section">
                    {post.replies.map(reply => (
                      <div key={reply.id} className="reply-item">
                        <strong>{reply.author}</strong>
                        <p>{reply.content}</p>
                        <span className="reply-time">{new Date(reply.timestamp).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="reply-form">
                    <input
                      className="forum-input reply-input"
                      placeholder="Write a reply..."
                      value={replyText}
                      onChange={e => setReplyText(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleReply(post.id)}
                    />
                    <button className="btn-primary reply-btn" onClick={() => handleReply(post.id)}>Reply</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
