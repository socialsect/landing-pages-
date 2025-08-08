import React from 'react';
import '../styles/Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "I've worked with many marketing agencies before with no results. Since working with Socialsect, we're getting customers and sales every week. Can't wait to grow more. Highly recommended!",
      author: "Victoria Shiverskikh",
      position: "Undressed Boutique NYC, USA"
    },
    {
      id: 2,
      quote: "Socialsect has helped me grow my business through their ad support and expertise. They have answered all my questions and kept me up to date every step of the way of the process.",
      author: "Rachael Sirigotis",
      position: "Meraeke FL, USA"
    },
    {
      id: 3,
      quote: "The team at Socialsect transformed our online presence. Their data-driven approach and attention to detail resulted in a 75% increase in qualified leads for our practice.",
      author: "Dr. Sarah Chen",
      position: "Premier Medical Group, CA"
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p className="section-subtitle">
            Real results from medical professionals who trusted SocialSect
          </p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-content">
                <div className="testimonial-quote">"</div>
                <blockquote>{testimonial.quote}</blockquote>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <div className="author-name">{testimonial.author}</div>
                  <div className="author-position">{testimonial.position}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
