import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Twitter, Linkedin, Instagram, Github, ExternalLink } from 'lucide-react';
import './Footer.css';
// import GridMotion from './GridMotion';

const Footer = () => {

      
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) {
        observer.unobserve(footerRef.current);
      }
    };
  }, []);

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/company/socialsect', label: 'LinkedIn' },
    { icon: <Instagram size={20} />, url: 'https://www.instagram.com/gosocialsect/', label: 'Instagram' },
    { icon: <Github size={20} />, url: 'https://github.com/socialsect', label: 'GitHub' },
    { icon: <Mail size={20} />, url: 'mailto:info@gosocialsect.com', label: 'Email' }
  ];

  const footerLinks = [
    {
      title: 'Visit Our Website',
      links: [
        { name: 'gosocialsect.com', url: 'https://gosocialsect.com' }
      ]
    }
  ];

  return (
    <footer 
      ref={footerRef} 
      className={`footer ${isVisible ? 'visible' : ''}`}
      aria-label="Footer"
    >
      <div className="grid-motion-bg">
        <div className="intro">
          <div className="gridMotion-container">

          </div>
        </div>
      </div>
      
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="https://gosocialsect.com" className="logo" aria-label="Go to SocialSect Homepage">
              SocialSect
            </a>
         
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={`Follow us on ${social.label}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links-grid">
            {footerLinks.map((section, index) => (
              <div key={index} className="footer-links-section">
                <h3 className="footer-section-title">{section.title}</h3>
                <ul className="footer-links-list">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex} className="footer-link-item">
                      <a 
                        href={link.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="footer-link"
                      >
                        {link.name}
                        <ExternalLink size={14} className="external-icon" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © {currentYear} SocialSect. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
