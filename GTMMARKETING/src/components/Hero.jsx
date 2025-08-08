import React from 'react';
import { useRef, useEffect } from 'react';

import './hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>AI-Powered Ads Systems, Built For Medical Professionals</h1>
        <p className="hero-subtitle">
          We promise 50–100 high-intent patient leads within 90 days.<br/>
          If we don't deliver, you pay $0.
        </p>
        <div className="hero-cta">
          <a href="https://calendly.com/vinayaksocialsect/thanks-for-booking" target="_blank" rel="noopener noreferrer" className="cta-primary" style={{border: '1px solid rgba(255, 255, 255, 0.2)'}}>Schedule a Call</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
