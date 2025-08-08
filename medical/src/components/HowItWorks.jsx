import React from 'react';
import '../styles/HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Onboarding Call',
      description: 'We dive deep into your practice to understand your challenges, goals, and patient demographics.'
    },
    {
      number: '02',
      title: 'Strategy and Setup',
      description: 'Within 12–14 days, we build and customize your lead-gen system for high engagement.'
    },
    {
      number: '03',
      title: 'Improve and Scale',
      description: 'Continuous analysis and optimization to maximize results month over month.'
    },
    {
      number: '04',
      title: 'Campaign Goes Live',
      description: 'Results begin flowing within days as qualified leads fill your calendar.'
    }
  ];

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2>Doctors Growth Engine in Action</h2>
          <p className="section-subtitle">
            Our simple 4-step process to scale your practice
          </p>
          <p className="section-description">
            Launching is just the beginning. We monitor, adjust, and optimize your campaigns for maximum ROI so you can focus on patient care.
          </p>
        </div>
        
        <div className="timeline-container">
          {steps.map((step, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <div className="step-number">{step.number}</div>
              </div>
              <div className="timeline-content">
                <div className="step-card">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && <div className="timeline-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
