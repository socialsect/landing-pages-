import React from 'react';
import '../styles/CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to transform your practice?</h2>
          <p>Get your first patient lead this week. Just 24 hours to launch. Just 24 hours to start seeing leads on average.</p>
          <div className="cta-buttons">
            <button className="primary-button">Schedule Your Free Consultation</button>
            <button className="secondary-button">View Our Case Studies</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
