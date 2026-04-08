import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './IntroVideo.css';

const scenes = [
  { text: 'Every student has a story...', subtext: '', emoji: '📖' },
  { text: 'Some carry invisible weight', subtext: 'Anxiety • Stress • Loneliness', emoji: '😔' },
  { text: 'Struggling in silence', subtext: '1 in 4 students face mental health challenges', emoji: '🤫' },
  { text: 'But you don\'t have to face it alone', subtext: '', emoji: '🤝' },
  { text: 'Welcome to MindHaven', subtext: 'Your sanctuary for healing & growth', emoji: '🏛️' },
];

export default function IntroVideo() {
  const [currentScene, setCurrentScene] = useState(0);
  const [fadeState, setFadeState] = useState('in');
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();
  const { markIntroSeen } = useAuth();

  useEffect(() => {
    const sceneDuration = 5000;
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const next = prev + (100 / (sceneDuration * scenes.length / 50));
        return Math.min(next, 100);
      });
    }, 50);

    const sceneInterval = setInterval(() => {
      setFadeState('out');
      setTimeout(() => {
        setCurrentScene(prev => {
          if (prev >= scenes.length - 1) {
            clearInterval(sceneInterval);
            clearInterval(progressInterval);
            handleSkip();
            return prev;
          }
          setFadeState('in');
          return prev + 1;
        });
      }, 600);
    }, sceneDuration);

    return () => {
      clearInterval(sceneInterval);
      clearInterval(progressInterval);
    };
  }, []);

  const handleSkip = () => {
    markIntroSeen();
    navigate('/auth');
  };

  const scene = scenes[currentScene];

  return (
    <div className="intro-container">
      <div className="intro-particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
          }} />
        ))}
      </div>

      <div className={`intro-scene ${fadeState}`}>
        <div className="scene-emoji">{scene.emoji}</div>
        <h1 className="scene-title">{scene.text}</h1>
        {scene.subtext && <p className="scene-subtext">{scene.subtext}</p>}
      </div>

      <div className="intro-controls">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <button className="skip-btn" onClick={handleSkip}>
          Skip →
        </button>
      </div>

      <div className="scene-dots">
        {scenes.map((_, i) => (
          <div key={i} className={`dot ${i === currentScene ? 'active' : ''} ${i < currentScene ? 'done' : ''}`} />
        ))}
      </div>
    </div>
  );
}
