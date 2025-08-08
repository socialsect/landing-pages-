import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Users, Briefcase, MessageSquare, User } from 'lucide-react';
import './navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const navItems = [
    { name: 'Home', icon: <Home size={20} />, href: '#hero' },
    { name: 'About', icon: <Users size={20} />, href: '#about' },
    { name: 'Services', icon: <Briefcase size={20} />, href: '#services' },
    { name: 'Contact', icon: <MessageSquare size={20} />, href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="logo">
          <a href="#hero">
            <span>SocialSect</span>
          </a>
        </div>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="nav-item"
              onClick={() => setIsOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.name}</span>
            </a>
          ))}
          <a href="https://calendly.com/vinayaksocialsect/thanks-for-booking" target="_blank" rel="noopener noreferrer" className="cta-button">
            <User size={16} className="mr-1" />
            Get Started
          </a>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
