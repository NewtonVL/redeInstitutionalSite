import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Values from './components/Values';
import Ecosystem from './components/Ecosystem';
import Audience from './components/Audience';
import HowItWorks from './components/HowItWorks';
import Governance from './components/Governance';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Values />
        <Ecosystem />
        <Audience />
        <HowItWorks />
        <Governance />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;