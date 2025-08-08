import './App.css';
import Hero from './components/Hero';
import SuccessStories from './components/SuccessStories';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="logo">SocialSect</div>
          <nav>
            <a href="#how-it-works">How It Works</a>
            <a href="#success-stories">Success Stories</a>
            <a href="#testimonials">Testimonials</a>
            <button className="cta-button">Get Started</button>
          </nav>
        </div>
      </header>
      
      <main>
        <Hero />
        <HowItWorks />
        <SuccessStories />
        <Testimonials />
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
