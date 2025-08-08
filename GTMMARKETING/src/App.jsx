import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ForFounders from './components/ForFounders';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <ForFounders />
        </main>
        <section id="contact">
          <ContactForm />
          <Footer />
        </section>
      </div>
    </Router>
  );
}

export default App;
