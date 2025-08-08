import React from 'react';
import { motion } from 'framer-motion';
import DarkVeil from '../DarkVeil/DarkVeil';
import { Instagram, Twitter, Linkedin, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer-section">
      <div className="darkveil-container">
        <DarkVeil 
          hueShift={200}
          noiseIntensity={0.02}
          scanlineIntensity={0.01}
          speed={1.6}
          scanlineFrequency={1.5}
          warpAmount={0.2}
          width='100%' 
          height='100%' 
          position='absolute'
        />
      </div>
      
      <div className="footer-content">
        <motion.div 
          className="footer-logo"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>SOCIALSECT</h3>
          <p>Creating digital experiences that inspire and transform.</p>
        </motion.div>
        
        <div className="footer-links">
          <motion.div 
            className="footer-column"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="footer-column"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4>Connect</h4>
            <ul>
              <li className="contact-item">
                <Mail size={16} className="contact-icon" />
                <a href="mailto:hello@socialsect.agency">hello@socialsect.agency</a>
              </li>
              <li className="contact-item">
                <Phone size={16} className="contact-icon" />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </li>
              <li className="contact-item">
                <MapPin size={16} className="contact-icon" />
                <span>123 Brand Street<br />New York, NY 10001</span>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="footer-column"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="social-link" aria-label="Dribbble">
                <ExternalLink size={18} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} SocialSect. All rights reserved.</p>
        <div className="legal-links">
          <a href="#privacy">Privacy Policy</a>
          <span>•</span>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
