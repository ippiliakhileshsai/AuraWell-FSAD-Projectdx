import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactPlayer from 'react-player';
import { VIDEOS, PERSPECTIVES } from '../../data/mockData';
import Navbar from '../../components/Navbar';
import './VideoLibrary.css';

export default function VideoLibrary() {
  const navigate = useNavigate();
  const [activeDomain, setActiveDomain] = useState('all');
  const [playingVideo, setPlayingVideo] = useState(null);

  const filters = [
    { id: 'all', label: 'All Videos', icon: '🎬' },
    ...PERSPECTIVES,
  ];

  const filtered = activeDomain === 'all'
    ? VIDEOS
    : VIDEOS.filter(v => v.domain === activeDomain);

  return (
    <div className="page-container">
      <Navbar />
      <div className="videos-content page-content">
        <button className="back-link" onClick={() => navigate('/dashboard')}>← Back to Dashboard</button>

        <div className="videos-header">
          <h1>🎬 Video Library</h1>
          <p>Curated video content from experts across multiple domains. Watch, learn, and grow.</p>
        </div>

        <div className="video-filters">
          {filters.map(f => (
            <button
              key={f.id}
              className={`filter-btn ${activeDomain === f.id ? 'active' : ''}`}
              onClick={() => { setActiveDomain(f.id); setPlayingVideo(null); }}
              style={activeDomain === f.id && f.color ? { background: `${f.color}20`, borderColor: `${f.color}50`, color: f.color } : {}}
            >
              {f.icon} {f.label}
            </button>
          ))}
        </div>

        {playingVideo && (
          <div className="video-player-section glass">
            <div className="player-wrapper">
              <ReactPlayer
                url={playingVideo.url}
                width="100%"
                height="100%"
                controls
                playing
                className="react-player"
              />
            </div>
            <div className="player-info">
              <h2>{playingVideo.title}</h2>
              <p className="player-expert">By {playingVideo.expert} • {playingVideo.duration}</p>
              <p className="player-desc">{playingVideo.description}</p>
              <button className="btn-secondary" onClick={() => setPlayingVideo(null)}>Close Player</button>
            </div>
          </div>
        )}

        <div className="video-grid">
          {filtered.map((video, i) => (
            <div
              key={video.id}
              className={`video-card glass-card ${playingVideo?.id === video.id ? 'active-video' : ''}`}
              onClick={() => setPlayingVideo(video)}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="video-thumbnail">
                <div className="play-overlay">▶</div>
                <span className="video-duration">{video.duration}</span>
              </div>
              <div className="video-info">
                <h3>{video.title}</h3>
                <p className="video-expert">{video.expert}</p>
                <span className="video-domain">{video.domain}</span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-filter">
            <p>No videos found for this domain.</p>
          </div>
        )}
      </div>
    </div>
  );
}
