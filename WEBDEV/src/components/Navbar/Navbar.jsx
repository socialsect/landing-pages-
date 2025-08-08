import React from 'react';
import { Home, User, Briefcase, Mail, Code } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ activeSection }) => {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'home', icon: <Home size={20} />, label: 'Home' },
    { id: 'about', icon: <User size={20} />, label: 'About' },
    { id: 'work', icon: <Briefcase size={20} />, label: 'Work' },
  
    { id: 'contact', icon: <Mail size={20} />, label: 'Contact' }
  ];

  return (
    <nav className="floating-navbar">
      <div className="nav-container">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            aria-label={item.label}
            onClick={(e) => scrollToSection(e, item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
