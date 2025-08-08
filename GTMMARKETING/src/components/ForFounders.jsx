import React from 'react';
import { Target, BarChart2, MessageSquare, Zap, CheckCircle, ArrowBigRightDash } from 'lucide-react';
import ClientCarousel from './ClientCarousel';
import TestimonialsCarousel from './TestimonialsCarousel';
import './forFounders.css';

const ForFounders = () => {
  return (
    <section id="about" className="for-founders">
      <div className="container">
        
        {/* Success Stories */}
       
        {/* Services */}
        <div id="services" className="what-we-deliver">
          <h3>AI-Powered Ads Systems, Built to Attract Patients on Autopilot</h3>
          <p className="subtitle">
            Forget the hit-or-miss marketing tactics. Our intelligent systems analyze patient behavior, demographics, and trends to keep your appointment calendar full.
          </p>
          <p>
            We understand what keeps you up at night—empty appointment slots, unpredictable patient flow, and wasted budgets on marketing that doesn't deliver.
            Our system pinpoints high-value patients in your area, engages them with tailored messaging, and turns them into booked consultations without requiring your constant input.
            Think of us as the scalpel to your blunt instrument—precise, effective, and designed to deliver results faster.
          </p>
        </div>
        <ClientCarousel />
        {/* Results Table */}
        <div className="results-section">
          <h3>Doctors Growth Engine in Action</h3>
          <div className="results-table">
            <div className="table-row header">
              <div className="table-cell">Metric</div>
              <div className="table-cell">Before SocialSect</div>
              <div className="table-cell">After SocialSect</div>
              <div className="table-cell">% Increase</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Monthly Patient Leads</div>
              <div className="table-cell">12-15</div>
              <div className="table-cell">85-120</div>
              <div className="table-cell">+650%</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Cost Per Lead</div>
              <div className="table-cell">$40-50</div>
              <div className="table-cell">$5-10</div>
              <div className="table-cell">-70%</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Conversion Rate</div>
              <div className="table-cell">8-12%</div>
              <div className="table-cell">35-45%</div>
              <div className="table-cell">+280%</div>
            </div>
            <div className="table-row">
              <div className="table-cell">Monthly Revenue</div>
              <div className="table-cell">$45K-65K</div>
              <div className="table-cell">$180K-250K</div>
              <div className="table-cell">+300%</div>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="our-process">
          <h3>Our simple 4-step process to scale your practice</h3>
          <p className="subtitle">Launching is just the beginning. We monitor, adjust, and optimize your campaigns for maximum ROI so you can focus on patient care.</p>
          <div className="timeline-container">
            <div className="timeline-item">
              <div className="">
                <span className="step-number">01</span>
              </div>
              <div className="timeline-content">
                <div className="delivery-item">
                  <h4>Onboarding Call</h4>
                  <p>We dive deep into your practice to understand your challenges, goals, and patient demographics.</p>
                </div>
              </div>
              <div className="timeline-connector"></div>
            </div>
            <div className="timeline-item">
              <div className="">
                <span className="step-number">02</span>
              </div>
              <div className="timeline-content">
                <div className="delivery-item">
                  <h4>Strategy and Setup</h4>
                  <p>Within 12–14 days, we build and customize your lead-gen system for high engagement.</p>
                </div>
              </div>
              <div className="timeline-connector"></div>
            </div>
            <div className="timeline-item">
              <div className="">
                <span className="step-number">03</span>
              </div>
              <div className="timeline-content">
                <div className="delivery-item">
                  <h4>Campaign Goes Live</h4>
                  <p>Results begin flowing within days as qualified leads fill your calendar.</p>
                </div>
              </div>
              <div className="timeline-connector"></div>
            </div>
            <div className="timeline-item">
              <div className="">
                <span className="step-number">04</span>
              </div>
              <div className="timeline-content">
                <div className="delivery-item">
                  <h4>Improve and Scale</h4>
                  <p>Continuous analysis and optimization to maximize results month over month.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <TestimonialsCarousel />

        {/* Media Section */}
        <div className="media-section">
          <div className="section-header">
            <h3>Proof of Results</h3>
          </div>
          <div className="delivery-grid">
            <div className="delivery-item">
              <h4>Campaign Results</h4>
              <img src="/image.png" alt="Results Screenshot" style={{width: '100%', borderRadius: '8px'}} />
            </div>
            <div className="delivery-item">
              <h4>Client Testimonial</h4>
              <video 
                controls 
                width="100%" 
                height="auto" 
                style={{borderRadius: '8px'}}
                preload="metadata"
                playsInline
              >
                <source src="https://buildsocialsect.com/wp-content/uploads/2025/07/WhatsApp-Video-2025-07-17-at-14.57.28_84a175eb.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>

        {/* Client Carousel */}
     

        {/* CTA */}
        <div className="section-header">
          <h2>Get your first patient lead this week</h2>
          <p className="lead">24 hours to launch. Just 24 hours to start seeing leads on average.</p>
          <a href="https://calendly.com/vinayaksocialsect/thanks-for-booking" target="_blank" rel="noopener noreferrer" className="cta-primary" style={{border: '1px solid rgba(255, 255, 255, 0.2)'}}>Book a Founders-First Consultation</a>
          <p style={{marginTop: '2rem', color: 'rgba(255,255,255,0.7)'}}>
            <strong>SocialSect</strong><br />
          
          </p>
        </div>

      </div>
    </section>
  );
};

export default ForFounders;
