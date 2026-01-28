import React from 'react';
import Header from './components/Header';
import WhatsAppButton from './components/WhatsAppButton';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Videos from './sections/Videos';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <WhatsAppButton phoneNumber="5215512345678" />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Videos />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
