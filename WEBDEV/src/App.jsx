import { useState, useEffect } from 'react';
import HERO from "./components/HERO";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import CardCarousel from "./components/CardCarousel/CardCarousel";
import ContactForm from "./components/ContactForm/ContactForm";
import Footer from "./components/Footer/Footer";
import './App.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'work', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const sectionTop = element.offsetTop;
          const sectionHeight = element.offsetHeight;
          
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <Navbar activeSection={activeSection} />
      <HERO id="home" />
      
      {/* Placeholder sections for navigation */}
      <About />
      
      <section id="work" className="section">
        <div className="container">
          <CardCarousel 
            projects={[
              { 
                title: "Ferz AI",
                image: '/ferz.png',
                description: 'AI-powered brand revolutionizing digital experiences with cutting-edge technology and innovative solutions.',
                category: 'AI Technology'
              },
              { 
                title: "The Big Love Retreat",
                image: '/tblr.png',
                description: 'Luxury yoga retreat brand offering transformative wellness experiences in breathtaking locations.',
                category: 'Wellness & Retreats'
              },
              { 
                title: "The Besson Group",
                image: '/tbg.png',
                description: 'Premier real estate firm specializing in luxury properties and exceptional client service.',
                category: 'Real Estate'
              },
              { 
                title: "Essmey",
                image: '/essmey.png',
                description: 'Luxury perfume brand crafting exquisite fragrances that tell a story of elegance and sophistication.',
                category: 'Luxury Fragrances'
              },
              { 
                title: "Runner",
                image: '/runer.png',
                description: 'High-performance golf putter brand engineered for precision and consistency on the green.',
                category: 'Sports Equipment'
              }
            ]} 
          />
        </div>
      </section>
      
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;