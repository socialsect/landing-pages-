import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>AI-Powered Ads Systems, Built For Medical Professionals</h1>
          <p className="subtitle">We promise 50–100 high-intent patient leads within 90 days. If we don't deliver, you pay $0.</p>
          <div className="cta-buttons">
            <button className="primary-button">Get Started</button>
            <button className="secondary-button">See Success Stories</button>
          </div>
        </div>
        <div className="hero-image">
          {/* Placeholder for hero image */}
          <div className="image-placeholder">
            <span>Medical Practice Growth</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
