import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import LeadMagnet from './components/LeadMagnet';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-brand-orange selection:text-white">
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Portfolio />
        <LeadMagnet />
      </main>

      <Footer />
    </div>
  );
}

export default App;
