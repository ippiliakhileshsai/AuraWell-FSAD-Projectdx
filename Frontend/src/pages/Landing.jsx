import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/pagination';
import { FEATURE_CARDS } from '../data/mockData';
import './Landing.css';

export default function Landing() {
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCard = FEATURE_CARDS[activeIdx];

  return (
    <div className="landing-container" style={{ background: activeCard.bgColor }}>
      {/* Ambient orbs */}
      <div className="landing-orb orb-a" style={{ background: activeCard.gradient, opacity: 0.15 }} />
      <div className="landing-orb orb-b" style={{ background: activeCard.gradient, opacity: 0.1 }} />

      <header className="landing-top-bar">
        <span className="landing-brand">🏛️ MindHaven</span>
        <button className="btn-secondary landing-dash-btn" onClick={() => navigate('/dashboard')}>
          Go to Dashboard →
        </button>
      </header>

      <div className="landing-hero">
        <h1 className="landing-title">
          Your Mental Health,{' '}
          <span className="gradient-text">Reimagined</span>
        </h1>
        <p className="landing-subtitle">
          Swipe through our features — therapy, support, resources, and more.
        </p>
      </div>

      <div className="swiper-wrapper-outer">
        <Swiper
          modules={[EffectCreative, Pagination]}
          effect="creative"
          creativeEffect={{
            prev: { translate: ['-120%', 0, -500], rotate: [0, 0, -15], opacity: 0 },
            next: { translate: ['120%', 0, -500], rotate: [0, 0, 15], opacity: 0 },
          }}
          pagination={{ clickable: true }}
          onSlideChange={(swiper) => setActiveIdx(swiper.activeIndex)}
          className="feature-swiper"
          grabCursor
        >
          {FEATURE_CARDS.map((card) => (
            <SwiperSlide key={card.id}>
              <div className="feature-slide" onClick={() => navigate(card.route)}>
                <div className="slide-glow" style={{ background: card.gradient }} />
                <div className="slide-icon">{card.icon}</div>
                <h2 className="slide-title">{card.title}</h2>
                <p className="slide-subtitle">{card.subtitle}</p>
                <p className="slide-desc">{card.description}</p>
                <div className="slide-stats">
                  <span className="stat-badge" style={{ background: card.gradient }}>{card.stats}</span>
                </div>
                <div className="slide-action">
                  <span>Explore →</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="landing-scroll-hint">
        <span>← Swipe to explore features →</span>
      </div>
    </div>
  );
}
