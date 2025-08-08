import React from 'react';
import { User, Code, Crown, Lightbulb, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import './About.css';

const teamMembers = [
  {
    id: 1,
    name: 'Rayansh',
    role: 'Founder',
    bio: 'Visionary leader and tech enthusiast with a passion for innovation. Loves to solve complex problems and build impactful solutions.',
    icon: <Crown size={48} className="team-icon" />,
    social: {
      github: '#',
      twitter: '#',
      linkedin: '#',
      email: 'mailto:rayansh@example.com'
    }
  },
  {
    id: 2,
    name: 'Aakash',
    role: 'CEO',
    bio: 'Strategic thinker and business leader. Focused on driving growth and creating value through technology and innovation.',
    icon: <User size={48} className="team-icon" />,
    social: {
      github: '#',
      twitter: '#',
      linkedin: '#',
      email: 'mailto:aakash@example.com'
    }
  },
  {
    id: 3,
    name: 'Faraz',
    role: 'Lead Developer',
    bio: 'Full-stack developer with expertise in modern web technologies. Passionate about clean code and scalable architecture.',
    icon: <Code size={48} className="team-icon" />,
    social: {
      github: '#',
      twitter: '#',
      linkedin: '#',
      email: 'mailto:faraz@example.com'
    }
  },
  {
    id: 4,
    name: 'Vinayak',
    role: 'Developer',
    bio: 'Creative problem solver with a keen eye for design. Enjoys building intuitive user experiences and efficient systems.',
    icon: <Lightbulb size={48} className="team-icon" />,
    social: {
      github: '#',
      twitter: '#',
      linkedin: '#',
      email: 'mailto:vinayak@example.com'
    }
  }
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2>Our Team</h2>
        <p className="section-subtitle">Meet the brilliant minds behind our success</p>
        
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="card-inner">
                <div className="card-front">
                  <div className="icon-wrapper">
                    {member.icon}
                  </div>
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                </div>
                <div className="card-back">
                  <p className="bio">{member.bio}</p>
                  <div className="social-links">
                    <a href={member.social.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                      <Github size={20} />
                    </a>
                    <a href={member.social.twitter} aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                      <Twitter size={20} />
                    </a>
                    <a href={member.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                      <Linkedin size={20} />
                    </a>
                    <a href={member.social.email} aria-label="Email">
                      <Mail size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
