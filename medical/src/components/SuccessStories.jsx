import React from 'react';
import '../styles/SuccessStories.css';

const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      quote: "I'm very satisfied with socialsect managing my ad campaigns. In just our first month, my swimwear sales grew by 60%. Their professionalism and support have been amazing.",
      author: "Andreia Cardoso",
      position: "Corpo Bonito Swimwear FL & CA, USA"
    },
    {
      id: 2,
      quote: "We've worked with Socialsect for 20+ months. Their Meta campaigns and ad copy consistently generated quality leads for our healthcare business. Highly recommend their skills and expertise!",
      author: "Dr. Adam Y. Goldman, MD",
      position: "Owner, New York Metro Vein"
    },
    {
      id: 3,
      quote: "Working with socialsect was exceptional. His sharp business sense, marketing expertise, and communication optimized our funnel and delivered results. Highly recommend their innovative approach!",
      author: "Edward Meyman",
      position: "FERZ CONSULTING"
    }
  ];

  return (
    <section id="success-stories" className="success-stories">
      <div className="container">
        <div className="section-header">
          <h2>Success Stories</h2>
          <p className="section-subtitle">
            See how medical professionals scaled their practices — in their own words
          </p>
        </div>
        
        <div className="stories-grid">
          {stories.map((story) => (
            <div key={story.id} className="story-card">
              <div className="quote-icon">"</div>
              <blockquote className="story-quote">{story.quote}</blockquote>
              <div className="story-author">
                <div className="author-name">{story.author}</div>
                <div className="author-position">{story.position}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
