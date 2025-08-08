import { useRef, forwardRef } from 'react';
import DarkVeil from './DarkVeil/DarkVeil';
import './HERO.css';

const HERO = forwardRef(({ id }, ref) => {
  const heroRef = useRef(null);
  
  return (
    <section id={id} className="hero" ref={heroRef}>
      <div className="darkveil-container">
        <DarkVeil 
          hueShift={200}
          noiseIntensity={0.02}
          scanlineIntensity={0.01}
          speed={1.6}
          scanlineFrequency={1.5}
          warpAmount={0.2}
          width='100%' height='600px' position='relative'        
        />
      </div>
      <div className="hero-content">
        <h1 style={{fontFamily: 'Satoshi'}}>Welcome to Our <span className="emphasized">Creative Space</span></h1>
        <p className="subtitle" style={{fontFamily: 'Satoshi'}}>
          Crafting digital experiences that inspire and engage. 
          Let's build something <span className="emphasized">amazing together.</span> 
        </p>
        <div className="cta-buttons">
          <button className="btn primary">Get Started</button>
          <button className="btn secondary">Learn More</button>
        </div>
      </div>
    </section>
  );
});

export default HERO;